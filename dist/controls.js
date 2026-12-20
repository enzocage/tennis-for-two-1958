'use strict';
window.Panel = function Panel(machine,takeOver,clear) {
  const $ = s=>document.querySelector(s), tip=$('#tip');
  const limits={
    // Name, initial mark, lower/upper end, detents (if any), start/end angles
    intensity:['Intensität · Netz',80,0,100,null,-90,182],
    focus:['Fokus',55,0,100],
    polarity:['Synchronisation',0,0,2,['+ intern','− intern','Extern']],
    sync:['Synchronstärke',50,0,100],
    xp:['X-Position',0,-100,100],yp:['Y-Position',0,-100,100],
    xgain:['X-Verstärkung',50,0,100,null,-130,130],
    range:['Horizontalfrequenz',7,0,7,['10 – 50 Hz','50 – 200 Hz','200 Hz – 1 kHz','1 – 5 kHz','5 – 25 kHz','25 – 100 kHz','100 – 500 kHz','EXT · X-Y'],180,495],
    sensitivity:['Y-Empfindlichkeit',7,0,11,[30,20,10,5,3,2,1,.5,.3,.2,.1,.05],-147,147],
    vernier:['Feinabgleich',50,0,100],
    coupling:['Y-Kopplung',2,0,2,['AC','GD · Masse','DC']],
    angle0:['Winkel · Spieler 1',37,0,90,null,-120,120],
    angle1:['Winkel · Spieler 2',37,0,90,null,-120,120]
  };
  const names={dc:'X-Eingang · DC',ac:'X-Eingang · AC',yJack:'Y-Eingang',ground:'Masse · GND',extSync:'Externe Synchronisation'};
  const values={}, p=this.settings={persistence:true};
  let timer=0;
  const textNum=v=>v.toLocaleString('de-DE',{maximumFractionDigits:2});
  function description(id) {
    if(names[id]) {
      const connected=id==='dc'||id==='ac'? p.xJack===id : p[id];
      return [names[id],connected?'Verbunden':'Getrennt',({
        dc:'Direkte horizontale Ablenkung',ac:'Gleichanteil wird unterdrückt',ground:'Messbrücke legt den Y-Eingang auf Masse',
        yJack:'Vertikalsignal des Analogrechners',extSync:'36-Hz-Taktsignal zuschalten'
      })[id]];
    }
    const [label,,, ,marks]=limits[id], v=values[id], freq=CRT.frequency(p);
    let status=marks?marks[v]:v+' %',hint='';
    if(id.startsWith('angle'))status=v+'°';
    if(id==='sensitivity')status=textNum(p.sensitivity)+' V/cm';
    if(id==='intensity' && !v) {status='AUS'; hint='Zum Einschalten antippen';}
    if(id==='xp'||id==='yp')status=textNum(v*1.25/37)+' cm';
    if(id==='xgain')status=textNum((100+v)/100)+'×';
    if(!freq && ['sync','polarity','vernier'].includes(id)) hint='Nur bei interner Zeitbasis wirksam';
    if(freq && ['range','vernier'].includes(id))hint='Zeitbasis bei '+(freq<1000?textNum(freq)+' Hz':textNum(freq/1000)+' kHz');
    if(id==='range' && !freq)hint='X und Y folgen dem Analogrechner';
    return [label,status,hint];
  }
  function hide() { clearTimeout(timer);tip.hidden=true; }
  this.hide=hide;
  this.show=(el,label,value,hint='',ms=2200)=>{
    hide();
    tip.innerHTML=label+' &nbsp; <b>'+value+'</b>'+(hint?'<br>'+hint:'');
    tip.hidden=false;
    const r=el.getBoundingClientRect();
    let top=r.top-tip.offsetHeight-13;
    if(top<8)top=r.bottom+12;
    tip.style.top=Math.min(top,innerHeight-tip.offsetHeight-6)+'px';
    tip.style.left=Math.max(6,Math.min(innerWidth-tip.offsetWidth-6,r.x+(r.width-tip.offsetWidth)/2))+'px';
    timer=setTimeout(hide,ms);
  };
  const info=(el)=>this.show(el,...description(el.dataset.id));
  const controls=[...document.querySelectorAll('#bench [data-id]')];
  const elements=Object.fromEntries(controls.map(el=>[el.dataset.id,el]));
  function render(id) {
    const [, , min,max,,a=-136,b=136]=limits[id], val=values[id];
    const th=a+(b-a)*(val-min)/(max-min);
    const el=elements[id], index=$('#needle-'+id);
    index.setAttribute('transform',el.classList.contains('slider')?'translate(0 '+(val-1)*17+')':
      (id==='xgain'?'translate(421 449) ':'')+'rotate('+th+')');
    el.setAttribute('aria-valuenow',val);
    el.setAttribute('aria-valuetext',description(id)[1]);
    if(id==='intensity') {
      $('#powerLamp').style.display=val?'':'none';
      Sound.room(val>0);
    }
  }
  function set(id,raw,silent=false) {
    const [, , min,max,marks]=limits[id];
    const val=Math.max(min,Math.min(max,Math.round(raw))), prev=values[id];
    if(val===prev)return;
    const angle=id.startsWith('angle');
    if(angle && !silent) {
      const side=Number(id.slice(-1));
      takeOver(side,true);
      machine.setAngle(side,val);
    }
    values[id]=val;
    p[id]=id==='sensitivity'?marks[val]:val;
    if(!silent) {
      if(marks)Sound.play('detent');
      if(id==='intensity'&&(!val||!prev))Sound.play('switch');
    }
    render(id);
  }
  this.refreshAngles=()=>{
    machine.angles.forEach((v,i)=>set('angle'+i,v,true));
  };
  this.nudge=(side,dv)=>set('angle'+side,machine.angles[side]+dv);
  function patch() {
    $('#vertical').style.display=p.yJack?'':'none';
    $('#xLead').innerHTML=p.xJack==='off'?'':Instrument.lead('horizontal',p.xJack==='ac'?445:375,683);
    for(const id of Object.keys(names)) {
      const active=['dc','ac'].includes(id)? p.xJack===id : p[id];
      elements[id].setAttribute('aria-pressed',active);
      if(id==='ground'||id==='extSync') {
        const node=elements[id].parentNode;
        node.querySelector('.probe')?.remove();
        if(active)node.insertAdjacentHTML('beforeend','<g pointer-events="none" class="probe"><circle r="16" fill="url(#metal)"/><circle r="13" fill="'+(id==='ground'?'#222':'#903427')+'"/><path d="M0 0q1 65 -52 78" fill="none" stroke="'+(id==='ground'?'#151718':'#96392a')+'" stroke-linecap="round" stroke-width="9"/></g>');
      }
    }
  }
  function plug(id) {
    if(['dc','ac'].includes(id))p.xJack=p.xJack===id?'off':id;
    else p[id]=!p[id];
    // Grounding via a separate probe is a shunt across the vertical input.
    Sound.play('switch');patch();clear();
  }
  this.calibrate=()=>{
    Object.assign(p,{yJack:true,xJack:'dc',ground:false,extSync:false});
    for(const [id,conf] of Object.entries(limits)) {
      if(!id.startsWith('angle'))set(id,conf[1],true);
    }
    this.refreshAngles();patch();clear();
  };
  for(const el of controls) {
    const id=el.dataset.id, conf=limits[id];
    el.setAttribute('tabindex',0);
    el.setAttribute('aria-label',conf?conf[0]:names[id]);
    el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!e.buttons)info(el);});
    el.addEventListener('pointerleave',e=>{if(!el.hasPointerCapture(e.pointerId)) hide();});
    el.addEventListener('focus',()=>{if(el.matches(':focus-visible'))info(el);});
    el.addEventListener('blur',hide);
    if(!conf){
      el.setAttribute('role','button');
      el.addEventListener('click',()=>{plug(id);info(el);});
      el.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();plug(id);info(el);}});
      continue;
    }
    const [,base,min,max,stops]=conf, slide=el.classList.contains('slider');
    el.setAttribute('role','slider');el.setAttribute('aria-valuemin',min);el.setAttribute('aria-valuemax',max);
    let drag;
    el.addEventListener('pointerdown',e=>{
      if(drag||e.button!==0)return;
      e.preventDefault(); el.setPointerCapture(e.pointerId);
      drag={x:e.clientX,y:e.clientY,v:values[id],pid:e.pointerId,moved:false};
      info(el);
    });
    el.addEventListener('pointermove',e=>{
      if(!drag||drag.pid!==e.pointerId)return;
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      if(Math.hypot(dx,dy)<3&&!drag.moved)return;
      drag.moved=true;
      const delta=slide?dy/(el.getBoundingClientRect().height/3):(dx-dy)*(max-min)/(e.shiftKey?520:140);
      set(id,drag.v+delta);info(el);
    });
    el.addEventListener('pointerup',e=>{
      if(!drag||e.pointerId!==drag.pid)return;
      if(!drag.moved){
        const r=el.getBoundingClientRect(),rx=e.clientX-r.left-r.width/2,ry=e.clientY-r.top-r.height/2;
        if(slide) {
          const choice=Math.floor(3*(e.clientY-r.top)/r.height);
          set(id,choice===values[id]?(values[id]+1)%3:choice);
        } else if(id==='intensity')set(id,values[id]?0:base);
        else if(Math.hypot(rx,ry)>r.width*.23) {
          let angle=Math.atan2(rx,-ry)*180/Math.PI;
          const [, , , , ,a=-136,b=136]=conf;
          while(angle<a-20)angle+=360;
          if(angle>b+20)angle-=360;
          set(id,min+(angle-a)/(b-a)*(max-min));
        } else if(stops)set(id,values[id]===max?min:values[id]+1);
        else set(id,values[id]+(rx<0?-3:3));
      }
      drag=null; info(el);
    });
    el.addEventListener('lostpointercapture',()=>drag=null);
    el.addEventListener('dblclick',e=>{e.preventDefault();set(id,base);info(el);});
    el.addEventListener('wheel',e=>{
      e.preventDefault();set(id,values[id]-Math.sign(e.deltaY)*(stops||e.shiftKey?1:3));info(el);
    },{passive:false});
    el.addEventListener('keydown',e=>{
      const dir=({ArrowUp:1,ArrowRight:1,ArrowLeft:-1,ArrowDown:-1})[e.key];
      if(dir)set(id,values[id]+dir*(e.shiftKey&&!stops?5:1));
      else if(e.key==='Home')set(id,min);
      else if(e.key==='End')set(id,max);
      else if(e.key==='Enter'||e.key===' ')set(id,base);
      else return;
      e.preventDefault();e.stopPropagation();info(el);
    });
  }
  this.calibrate();
};
