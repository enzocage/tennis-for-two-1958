'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const TennisMachine=require('../physics.js');
const TennisScore=require('../scoring.js');
const MatchOfficial=require('../referee.js');
const TennisAI=require('../ai.js');

function court(){
  const score=new TennisScore(), calls=[];
  const judge=new MatchOfficial(score,c=>calls.push(c));
  const m=new TennisMachine((event,side)=>judge.event(m,event,side));
  m.manualReset=true;
  const serve=angle=>{
    judge.ready();
    m.reset(score.server);
    m.setAngle(score.server,angle);
    m.hit(score.server);
  };
  const play=(bot=null, until=()=>false)=>{
    for(let i=0;i<1000&&!judge.pending&&!until();i++){
      m.step(.008);
      judge.sample(m);
      if(bot&&!judge.pending&&!judge.waitBounce)bot.step(m,.008);
    }
  };
  return {score,calls,judge,m,play,serve};
}

test('Kurzer Aufschlag, zweiter Versuch und Doppelfehler am Netz zählen genau einmal',()=>{
  const {score,judge,serve,play,calls,m}=court();
  serve(0);play();
  assert.equal(calls[0].reason,'short');
  assert.equal(score.attempt,2);
  assert.equal(judge.tick(.5),false);
  assert.equal(judge.tick(3),true);
  serve(20);play();m.step(5);
  assert.equal(calls.length,2);
  assert.equal(calls[1].reason,'net');
  assert.equal(calls[1].title,'Doppelfehler');
  assert.deepEqual(score.labels,['0','15']);
  assert.equal(score.server,0);
  assert.equal(score.attempt,1);
});

test('Direkter Rückschlag auf den Aufschlag verliert den Punkt',()=>{
  const {score,judge,serve,play,calls,m}=court();
  serve(37);play(null,()=>m.turn===1);
  assert.equal(judge.intercept(m,1),true);
  assert.equal(calls[0].reason,'early');
  assert.deepEqual(score.labels,['15','0']);
});

test('Gültiger Ball endet am Rand oder nach dem zweiten Aufprall',()=>{
  const {score,serve,play,calls}=court();
  serve(37);play();
  assert.equal(calls[0].reason,'late');
  assert.equal(calls[0].marks.length,1);
  serve(70);play();
  assert.equal(calls[1].reason,'twice');
  assert.equal(calls[1].marks.length,2);
  assert.ok(calls[1].path.length>60);
  assert.deepEqual(score.labels,['30','0']);
});

test('KI lässt den Aufschlag aufspringen und retourniert anschließend',()=>{
  const {judge,serve,play,calls}=court();
  const bot=new TennisAI('normal',()=>.5);
  serve(37);play(bot,()=>judge.strokes===2);
  assert.equal(judge.strokes,2);
  assert.equal(calls.length,0);
  play();
  assert.equal(calls.length,1);
  assert.equal(calls[0].service,false);
});

test('Aufschlagfeld, Aus und Linienkontakt werden unterschieden',()=>{
  const {judge,calls,serve,m,score}=court();
  serve(37);
  const ball={lastHit:0,x:21/39,y:0,edge:1,net:.14,vy:.6,time:2};
  judge.event(ball,'bounce',1);
  assert.equal(calls.length,0);
  judge.event(ball,'hit',1);
  judge.event({...ball,lastHit:1,x:-1,y:.3},'out',1);
  assert.equal(calls[0].reason,'wide');
  assert.deepEqual(score.labels,['15','0']);
  serve(37);judge.event({...ball,x:.54},'bounce',1);
  assert.equal(calls[1].reason,'long');
  assert.equal(score.attempt,2);
  assert.equal(m.server,0);
});
