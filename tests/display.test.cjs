'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const TennisMachine=require('../physics.js');
global.window={};
require('../display.js');
const {CRT}=global.window;
const mean=a=>a.reduce((s,n)=>s+n,0)/a.length;

test('36 Hz – über einen ganzen Zyklus erhält jedes Objekt dieselbe Lichtmenge',()=>{
  for(const time of [0,.001,.012,49.57])
    for(let i=0;i<3;i++)assert.ok(Math.abs(CRT.exposure(time,1/36,i)-1)<1e-10);
  const slots=[0,1,2].map(channel=>CRT.exposure(1/108,1/600,channel));
  assert.ok(slots[0]>slots[2]&&slots[2]>slots[1]);
  assert.ok(Math.abs(slots.reduce((a,b)=>a+b)-3)<1e-11);
});

test('Belichtungsintegral bleibt bei 60, 75, 120 und 144 Hz erhalten',()=>{
  for(const fps of [60,75,120,144])for(const slot of [0,1,2]){
    const energy=Array.from({length:fps},(_,i)=>CRT.exposure((i+1)/fps,1/fps,slot));
    assert.ok(Math.abs(mean(energy)-1)<1e-10);
    assert.ok(Math.max(...energy)>1.1 && Math.min(...energy)>0);
  }
});

test('Brumm und Drift sind reproduzierbar, abschaltbar und kleiner als die Linienbreite',()=>{
  for(const hz of [50,60])for(let i=0;i<1000;i++) {
    const t=i/120;
    const a=CRT.disturbance(t,.008,hz,true);
    assert.deepEqual(a,CRT.disturbance(t,.008,hz,true));
    assert.ok(Math.abs(a.dx)<.8 && Math.abs(a.dy)<1 && Math.abs(a.gain-1)<.003);
    assert.deepEqual(CRT.disturbance(t,.008,hz,false),{dx:0,dy:0,gain:1});
  }
});

test('HM 207 – alle sieben Zeitbereiche, beide Anschläge und externer Betrieb',()=>{
  const limits=[10,50,200,1000,5000,25000,100000,500000];
  for(let range=0;range<7;range++){
    assert.equal(CRT.frequency({range,vernier:0}),limits[range]);
    assert.equal(CRT.frequency({range,vernier:100}),limits[range+1]);
    assert.ok(CRT.frequency({range,vernier:50})>limits[range]);
  }
  assert.equal(CRT.frequency({range:7,vernier:50}),0);
});

test('X-Y-Multiplexer – Feld, Netz und Ball sind drei aufeinanderfolgende Zeitfenster',()=>{
  const m=new TennisMachine();
  m.hit(0); m.step(.83);
  const a=CRT.multiplex(m,false,false);
  assert.equal(a.x[0],-1); assert.equal(a.x[63],1);
  assert.ok(a.y.slice(0,64).every(y=>y===0));
  assert.ok(a.x.slice(64,128).every(x=>x===0));
  assert.equal(a.y[64],0); assert.equal(a.y[127],m.net);
  assert.ok(a.x.slice(128).every(x=>x===m.x));
  assert.ok(a.y.slice(128).every(y=>y===m.y));
});

test('AC entfernt den Gleichanteil pro Achse, auch bei asymmetrischer Ballposition',()=>{
  const m=new TennisMachine();
  const dc=CRT.multiplex(m,false,false);
  const xOnly=CRT.multiplex(m,true,false),yOnly=CRT.multiplex(m,false,true);
  assert.deepEqual(dc.y,xOnly.y);
  assert.deepEqual(dc.x,yOnly.x);
  assert.ok(Math.abs(mean(xOnly.x))<1e-12);
  assert.ok(Math.abs(mean(yOnly.y)-.17)<1e-12);
  assert.ok(Math.abs(mean(dc.x))>.2);
  assert.ok(Math.abs(mean(dc.y)-.17)>.05);
});
