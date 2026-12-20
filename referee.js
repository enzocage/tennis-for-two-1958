/* Side-view tennis. Captures contact positions from the machine before the
   browser frame ends. The umpire never changes the integrator voltages. */
'use strict';
(() => {
  const box=21/39; // distance of service line from net / half-court, in feet
  const titles={
    net:'Im Netz', short:'Zu kurz', long:'Zu lang', wide:'Im Aus',
    twice:'Zweimal auf', late:'Nicht erreicht', early:'Zu früh', still:'Ball ruht'
  };
  const reasons={
    net:'Der Ball hat die Netzkante nicht überwunden.',
    short:'Der Ball kam in der eigenen Hälfte auf.',
    long:'Der Aufschlag landete hinter der Aufschlaglinie.',
    wide:'Der erste Aufprall wäre hinter der Grundlinie.',
    twice:'Der Ball sprang vor dem Rückschlag zweimal auf.',
    late:'Der Ball war im Feld und blieb ohne Rückschlag.',
    early:'Beim Aufschlag muss der Ball erst aufspringen.',
    still:'Der Ball blieb nach dem Aufprall auf dem Boden.'
  };
  class MatchOfficial {
    constructor(score, announce) {
      this.score=score;
      this.announce=announce;
      this.last=null;
      this.ready();
    }
    ready(){
      this.pending=false;
      this.strokes=0;
      this.path=[];
      this.marks=[];
      this.remaining=0;
    }
    get waitBounce(){ return this.strokes===1 && !this.marks.length; }
    sample(m,force=false){
      if(this.pending||!this.strokes)return;
      if(force||!this.path.length||m.time-this.path.at(-1).time>=.022){
        this.path.push({time:m.time,x:m.x/m.edge,y:m.y});
      }
    }
    event(m,name,side){
      if(this.pending||this.score.winner!==null)return;
      if(name==='hit'){
        this.strokes++;
        this.path=[]; this.marks=[];
        this.sample(m,true);
        return;
      }
      if(!this.strokes)return;
      const hitter=m.lastHit;
      if(name==='bounce'){
        this.sample(m,true);
        this.marks.push(this.path.at(-1));
        if(side===hitter) return this.decide(m,'short',1-hitter,true);
        if(this.waitingServiceLine() && Math.abs(m.x)>m.edge*box+1e-8)
          return this.decide(m,'long',1-hitter,true);
        if(this.marks.length>1) return this.decide(m,'twice',hitter);
        if(m.vy<=0) return this.decide(m,'still',hitter);
      }else if(name==='net'){
        this.decide(m,'net',1-hitter,true);
      }else if(name==='out'||name==='dead'){
        if(!this.marks.length)this.decide(m,'wide',1-hitter,true);
        else this.decide(m,'late',hitter);
      }
    }
    waitingServiceLine(){return this.strokes===1&&this.marks.length===1;}
    // A volley on a serve forfeits the point, even when it might fly long.
    intercept(m,side){
      if(this.pending)return true;
      if(this.waitBounce && m.turn===side && m.state==='play'){
        this.decide(m,'early',m.lastHit);
        return true;
      }
      return false;
    }
    decide(m,reason,won,possibleFault=false){
      if(this.pending)return;
      this.sample(m,true);
      this.pending=true;
      const service=this.strokes===1;
      const fault=possibleFault && service;
      const cue=fault?this.score.fault():this.score.point(won);
      const double=fault&&cue!=='fault';
      this.remaining=cue==='match'?Infinity:cue==='set'?4.5:cue==='game'?3.6:2.9;
      this.last={reason,won:cue==='fault'?null:won,cue,service,box,
        title:double?'Doppelfehler':titles[reason],
        why:reasons[reason],net:m.net,attacker:m.lastHit,
        path:this.path,marks:this.marks};
      this.announce(this.last);
    }
    tick(dt) {
      if(!this.pending)return false;
      this.remaining-=dt;
      return this.remaining<=0;
    }
  }
  if(typeof window!=='undefined')window.MatchOfficial=MatchOfficial;
  if(typeof module!=='undefined'&&module.exports)module.exports=MatchOfficial;
})();
