// Standalone editions of the archive and analysis. Load just the selected
// language from the same directory, including when opened from local storage.
'use strict';
window.Reader = (() => {
  const sources=window.TennisBooks.de;
  const ids=new Map(sources.map((source,i)=>[source,i]));
  const valid=new Set('de en zh es fr pt it ru ja ko ar hi tr id nl'.split(' '));
  const normalize=s=>s.trim().replace(/\s+/g,' ');
  const cache=new Map(), apply=[];
  let current='de', requested, preferred='en', alternate=false, failed=false;
  try {
    const saved=localStorage.getItem('tennis58-language');
    if(valid.has(saved))preferred=saved;
  }catch{}
  const translate=s=>window.TennisBooks[current][ids.get(normalize(s))]??s;
  function bind(node,property,value){
    const key=normalize(value);
    if(!ids.has(key))return;
    const prefix=value.match(/^\s*/)[0],suffix=value.match(/\s*$/)[0];
    apply.push(()=>{
      const text=current==='de'?value:prefix+translate(key)+suffix;
      if(property==='data')node.data=text;
      else node.setAttribute(property,text);
    });
  }
  for(const node of document.querySelectorAll('[data-heading]')){
    const children=[...node.childNodes];
    apply.push(()=>{
      if(current==='de')node.replaceChildren(...children);
      else node.textContent=translate(node.dataset.heading);
    });
  }
  const walker=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_TEXT);
  while(walker.nextNode()){
    const n=walker.currentNode;
    if(!n.parentElement.closest('script,style,[data-heading]'))bind(n,'data',n.data);
  }
  for(const attr of ['aria-label','alt','title','placeholder']){
    for(const node of document.querySelectorAll('['+attr+']'))bind(node,attr,node.getAttribute(attr));
  }
  const toggle=document.createElement('button');
  toggle.type='button';
  toggle.className='edition';
  toggle.hidden=true;
  const container=document.querySelector('.opening > div,.top');
  container.append(toggle);
  const links=[...document.querySelectorAll('a[href^="archive.html"],a[href^="analyse.html"]')];
  const version=new URL(document.currentScript.src).searchParams.get('v');
  toggle.onclick=()=>{
    alternate=!failed&&!alternate;
    if(parent!==window)parent.postMessage({editionFor:preferred,originalEdition:alternate},'*');
    change(alternate?'de':preferred);
  };
  function render(lang,error=false){
    failed=error;
    current=lang;
    document.documentElement.lang=lang==='zh'?'zh-Hans':lang;
    document.documentElement.dir=lang==='ar'?'rtl':'ltr';
    for(const update of apply)update();
    toggle.hidden=preferred==='de';
    toggle.removeAttribute('aria-busy');
    toggle.textContent=failed?'↻ '+preferred.toUpperCase():
      alternate?'↩ '+preferred.toUpperCase():translate('Übersetzung')+' · DE ↔ '+preferred.toUpperCase();
    for(const a of links){
      const url=new URL(a.href);
      if(version)url.searchParams.set('v',version);
      if(alternate)url.searchParams.set('original',preferred);
      else url.searchParams.delete('original');
      a.href=url.href;
    }
    window.dispatchEvent(new Event('editionchange'));
  }
  function change(lang){
    if(!valid.has(lang))return;
    requested=lang;
    if(window.TennisBooks[lang]?.length===sources.length)return render(lang);
    failed=false;
    toggle.setAttribute('aria-busy','true');
    toggle.textContent='… '+lang.toUpperCase();
    if(cache.has(lang))return;
    const script=document.createElement('script');
    cache.set(lang,script);
    script.src='book-'+lang+'.js?v=1958-2';
    script.onload=script.onerror=()=>{
      cache.delete(lang);
      if(requested!==lang)return;
      if(window.TennisBooks[lang]?.length===sources.length)render(lang);
      else render('de',true);
    };
    document.head.append(script);
  }
  addEventListener('message',e=>{
    if(e.source!==parent||!valid.has(e.data?.tennisLanguage))return;
    preferred=e.data.tennisLanguage;
    alternate=preferred!=='de'&&e.data.originalEdition===true;
    change(alternate?'de':preferred);
  });
  alternate=preferred!=='de'&&new URLSearchParams(location.search).get('original')===preferred;
  change(alternate?'de':preferred);
  if(parent!==window){
    const ready=()=>parent.postMessage('tennis-reader-ready','*');
    ready();
    addEventListener('pageshow',e=>{if(e.persisted)ready();});
    addEventListener('keydown',e=>{
      if(e.code!=='KeyL'||e.repeat||e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||e.isComposing)return;
      e.preventDefault();
      parent.postMessage('tennis-language-menu','*');
    });
  }
  return {t:translate,get code(){return current;}};
})();
