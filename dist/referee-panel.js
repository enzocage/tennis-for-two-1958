'use strict';
window.UmpirePanel=(()=>{
  const $=s=>document.querySelector(s);
  const {t}=Locale;
  function replay(call,info){
    const c=call||{attacker:0,net:.14,box:21/39,service:true,marks:[],
      path:Array.from({length:51},(_,i)=>({x:-.86+1.18*i/50,y:(1-i/50)*(.17+.85*i/50)}))};
    const X=x=>140+123*x, peak=Math.max(.36,...c.path.map(p=>p.y));
    const Y=y=>59-y*49/peak;
    const points=c.path.map(p=>X(p.x).toFixed(2)+','+Y(p.y).toFixed(2)).join(' ');
    const end=c.path.at(-1), red=call&&(c.won===null||c.won!==c.attacker||c.reason==='early');
    const ink=red?'#aa3720':'#006956', left=c.attacker?140-123*c.box:140;
    const bx=X(c.attacker?-c.box:c.box);
    const markers=c.marks.map((p,i)=>`<circle cx="${X(p.x)}" cy="59" r="3.3" fill="#163a34"/>
        <text x="${X(p.x)}" y="74" text-anchor="middle">${i+1}</text>`).join('');
    return `<svg class="replay" viewBox="0 0 280 78" role="img" aria-label="${info}">
      ${c.service?`<path fill="#96b28c" opacity=".58" d="M${left} 49h${123*c.box}v10H${left}Z"/>
      <path d="M${bx} 43V60" stroke="#326254" stroke-width="1.5" stroke-dasharray="3 2"/>`:''}
      <path d="M17 53v6h246v-6 M140 59V${Y(c.net)}" fill="none" stroke="#19302e" stroke-width="2.6"/>
      <path d="M135 ${Y(c.net)}h10" stroke="#19302e" stroke-width="2"/>
      <polyline fill="none" stroke="${ink}" points="${points}" stroke-width="2.7" stroke-linejoin="round" stroke-dasharray="5 2"/>
      <circle cx="${X(c.path[0].x)}" cy="${Y(c.path[0].y)}" r="3" fill="${ink}"/>
      ${markers}
      <circle cx="${X(end.x)}" cy="${Y(end.y)}" r="6" fill="${ink}" stroke="#f6edce" stroke-width="1.5"/>
      ${red?`<path d="M-2.5 -2.5L2.5 2.5M2.5 -2.5L-2.5 2.5" transform="translate(${X(end.x)} ${Y(end.y)})" stroke="#fff3da" stroke-width="1.7"/>`:''}
    </svg>`;
  }
  function show(official,solo){
    const s=official.score,c=official.last;
    const names=(solo?['Du','KI']:['Spieler 1','Spieler 2']).map(t);
    const label=s.winner!==null?t('Sieg')+' · '+names[s.winner]:s.attempt===2?t('2. Aufschlag'):t(s.call).replace(/ · ([12])$/,(_,n)=>' · '+names[n-1])||t('1. Aufschlag');
    const pts=s.labels.map(n=>n==='V'&&Locale.code!=='de'?'AD':n);
    const row=i=>`<span class="scoreRow"><span class="sideName ${s.server===i&&s.winner===null?'serving':''}">${names[i]}</span><b>${s.sets[i]}</b><b>${s.games[i]}</b><b>${pts[i]}</b></span>`;
    const card=`<span class="scoreRow legend"><span>${t('Einzel')}</span><span>${t('Sätze')}</span><span>${t('Spiele')}</span><span>${s.tiebreak?'TB':Locale.code==='de'?'Pkt.':t('Punkte')}</span></span>${row(0)}${row(1)}<span class="scoreCall">${label}</span>`;
    const speech=c?c.cue==='fault'?t('Zweiter Aufschlag'):
      (t({point:'Punkt',game:'Spiel',set:'Satz',match:'Match'}[c.cue])+' · '+names[c.won]):t('Schiedsrichter');
    const info=Locale.code!=='de'?t((c?.reason||'early')+'Reason'):c?c.why:'Erst aufspringen lassen, dann den Aufschlag zurückspielen.';
    const rul=`<span class="news"><img src="umpire.svg" width="94" height="94" alt=""><span><em>${speech}</em><strong>${t(c?c.title:'Aufschlag frei')}</strong><span>${info}</span></span></span>${replay(c,info)}`;
    $('#tally').innerHTML=card;
    $('#ruling').innerHTML=$('#largeRuling').innerHTML=rul;
    $('#pocketScore').innerHTML=`<span>${s.server===0?'● ':''}${names[0]} <b>${pts[0]}</b></span><span class="midCall">${label}<small>${t('Sätze')} ${s.sets.join('–')} · ${t('Spiele')} ${s.games.join('–')}</small></span><span><b>${pts[1]}</b> ${names[1]}${s.server===1?' ●':''}</span>`;
    $('#setLog').textContent=(s.history.length?t('Sätze')+'  '+s.history.map(g=>g.join(' : ')).join('  ·  ')+'  ·  ':'')+
       (s.winner!==null?label:t('Spiele')+'  '+s.games.join(' : ')+'  ·  '+t('Punkte')+'  '+pts.join(' : '));
    $('#resumeMatch').textContent=t(s.winner!==null?'Revanche':'Weiter');
    $('#refLive').textContent=speech+'. '+info+' '+$('#setLog').textContent+'. '+label;
    $('#ruling').classList.toggle('announcing',official.pending);
  }
  return {show};
})();
