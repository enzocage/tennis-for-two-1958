'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const src=file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8');

// Inspect the Web Audio calls without needing a running audio device on CI.
function audio(padded=false){
  const starts=[], decoded=[], notes=[], gains=[];
  let context;
  const buffer=n=>{
    const data=new Float32Array(n);
    return {duration:n/44100, length:n, sampleRate:44100, getChannelData:()=>data};
  };
  class Offline {
    createBuffer(channels,length){return buffer(length);}
    decodeAudioData(bytes,resolve){
      assert.equal(new Uint8Array(bytes)[0],255);
      const b=buffer(44100);
      b.id=decoded.length;
      b.getChannelData(0)[padded?1105:1]=.5;
      decoded.push(b);
      resolve(b);
    }
  }
  const node=()=>({connect(next){return next;}});
  class WebAudio {
    constructor(){this.currentTime=1; this.state='running';context=this;}
    createGain(){
      const gain={setTargetAtTime(value){this.value=value;},setValueAtTime(){},
        linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}};
      gains.push(gain);
      return {...node(),gain};
    }
    createOscillator(){
      const frequency={setValueAtTime(hz){this.value=hz;}};
      return {...node(),frequency,start(){notes.push([this.type,frequency.value]);},stop(){}};
    }
    createBufferSource(){
      return {...node(),stop(){},start(t,offset,duration){starts.push({t,offset,duration,buffer:this.buffer});}};
    }
  }
  const window={AudioContext:WebAudio,OfflineAudioContext:Offline};
  vm.runInNewContext(src('dist/sound.js'),{window,atob});
  window.Sound.unlock();
  return {sound:window.Sound,starts,decoded,context,notes,gains};
}
const settle=()=>new Promise(resolve=>setImmediate(resolve));

test('Retro Sound mischt 5 % Originalton mit Sinustönen und respektiert die Stummschaltung',async()=>{
  const {sound,gains,starts,notes}=audio();
  const [,recordings,tones]=gains;
  assert.deepEqual([recordings.value,tones.value],[1,0]);
  sound.setRetro(true);
  assert.deepEqual([recordings.value,tones.value],[.05,1]);
  notes.length=0;
  sound.play('hit',0);sound.play('hit',1);
  assert.deepEqual(notes,[['sine',220],['sine',440]]);
  for(const cue of ['bounce','cross','net','out','reset'])sound.play(cue);
  await settle();
  assert.equal(starts.length,6);
  assert.ok(notes.length===7&&notes.every(([type,hz])=>type==='sine'&&[220,440].includes(hz)));
  notes.length=0;
  sound.mute(true);sound.play('bounce');
  sound.mute(false);sound.setRetro(false);sound.play('hit',0);
  assert.deepEqual([recordings.value,tones.value],[1,0]);
  assert.equal(notes.length,0);
});

test('FTP-Paket enthält alle Tonproben und spielt sechs Hörproben lokal ab',async()=>{
  assert.equal(src('dist/sound.js'),src('sound.js'));
  const {sound,starts,decoded}=audio();
  assert.equal(decoded.length,13);
  const keys=Array.from(src('dist/archive.html').matchAll(/data-clip="(\w+)"/g),m=>m[1]);
  assert.equal(keys.length,6);
  keys.forEach(key=>sound.preview(key));
  await settle();
  assert.equal(new Set(starts.map(s=>s.buffer)).size,6);
  assert.ok(starts.every(s=>s.offset===0));
});

test('Taster und Relais gehören zur gleichen Aufnahme, bei Stummschaltung bleibt es still',async()=>{
  const {sound,starts}=audio(true);
  sound.play('press');sound.play('hit');sound.play('release');
  await settle();
  assert.equal(starts.length,3);
  assert.equal(starts[0].buffer,starts[1].buffer);
  assert.equal(starts[0].offset,1105/44100);
  assert.equal(starts[0].duration,.016);
  assert.equal(starts[1].offset,starts[0].offset+.013);
  assert.ok(starts[2].t>=starts[0].t+.06);
  sound.mute(true);sound.play('bounce');
  await settle();
  assert.equal(starts.length,3);
  sound.mute(false);sound.play('bounce');sound.play('bounce');
  await settle();
  assert.equal(starts.length,5);
  assert.notEqual(starts[3].buffer,starts[4].buffer);
});
