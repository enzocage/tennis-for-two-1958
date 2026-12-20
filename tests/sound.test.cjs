'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const src=file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8');

// Inspect the Web Audio calls without needing a running audio device on CI.
function audio(padded=false){
  const starts=[], decoded=[];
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
      return {...node(),gain:{setTargetAtTime(){},setValueAtTime(){},linearRampToValueAtTime(){}}};
    }
    createBufferSource(){
      return {...node(),stop(){},start(t,offset,duration){starts.push({t,offset,duration,buffer:this.buffer});}};
    }
  }
  const window={AudioContext:WebAudio,OfflineAudioContext:Offline};
  vm.runInNewContext(src('dist/sound.js'),{window,atob});
  window.Sound.unlock();
  return {sound:window.Sound,starts,decoded,context};
}
const settle=()=>new Promise(resolve=>setImmediate(resolve));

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
