'use strict';
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const test=require('node:test');
const codes='de en zh es fr pt it ru ja ko ar hi tr id nl'.split(' ');
const script=file=>fs.readFileSync(path.join(__dirname,'..','dist',file),'utf8');

test('All reader editions include every source entry and preserve the game title',()=>{
  const ctx=vm.createContext({window:{}});
  for(const lang of codes){
    vm.runInContext(script('book-'+lang+'.js'),ctx);
    const books=ctx.window.TennisBooks;
    assert.equal(books[lang].length,books.de.length,lang);
    assert.ok(books[lang].every(s=>typeof s==='string'&&s.trim().length),lang);
    assert.equal(books[lang][books.de.indexOf('Tennis for Two')],'Tennis for Two');
    assert.ok(books[lang].some(s=>s.includes('1949/1950')),lang);
  }
});
test('Language lookup works offline, including blocked storage and invalid preferences',()=>{
  for(const lang of [...codes,'invalid',null]){
    const ctx=vm.createContext({window:{},localStorage:{getItem(){
      if(lang===null)throw new Error('Storage disabled');
      return lang;
    }}});
    vm.runInContext(script('lab-text.js'),ctx);
    vm.runInContext(script('languages.js'),ctx);
    const {Locale,LabText}=ctx.window;
    assert.equal(Locale.code,codes.includes(lang)?lang:'en');
    for(const row of LabText){
      assert.equal(row.length,codes.length);
      assert.ok(row.every(s=>s.trim().length),row[0]);
    }
    for(const s of ['Schaltung','Spielanleitung','Netzhöhe','Übersetzung','Relaisgruppe','Fokus','Winkel','Aufschlag']){
      assert.ok(Locale.t(s));
    }
    if(lang==='zh')assert.equal(Locale.t('Schlag 1'),'击球 1');
    if(lang!=='de')assert.notEqual(Locale.t('Doppelfehler'),'Doppelfehler');
  }
});

