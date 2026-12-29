'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const code=fs.readFileSync(path.join(root,'arcade/profile.js'),'utf8');
const key='iamaran:arcade:profile',progress='iamaran:arcade:progress:v2';
function storage(data={},fail=false){
 const map=new Map(Object.entries(data));
 return {get length(){return map.size},key:i=>[...map.keys()][i],getItem:k=>map.get(k)??null,setItem(k,v){if(fail)throw new Error('storage disabled');map.set(k,String(v))},removeItem:k=>map.delete(k)};
}
function load(localStorage,sessionStorage){const ctx={window:{},localStorage,sessionStorage};vm.runInNewContext(code,ctx);return ctx.window.IAMARAN_PROFILE}
const sudoku=JSON.stringify({g:{time:1234},stars:12}),arcade=JSON.stringify({vivana:{memory:{sessions:3}},saanvika:{memory:{sessions:2}}});
const local=storage({[key]:JSON.stringify({name:'Vivana',muted:true,difficulty:1}),[progress]:arcade,'iamaran:sudoku:vivana':sudoku,'iamaran:sudoku:veer':'{}'});
const session=storage();
let p=load(local,session);
assert.equal(p.read().name,'Vivana');assert.equal(p.read().selected,false);
assert(p.previousNames().includes('Vivana'));assert(p.previousNames().includes('saanvika'));assert(p.previousNames().includes('veer'));
assert.equal(p.select('  Vivana  ').saved,true);
p=load(local,session);assert.equal(p.read().name,'Vivana');assert.equal(p.read().selected,true);assert.equal(p.nameKey(p.read().name),'vivana');
assert.equal(p.nameKey('  VI VANA   Sai '),'vi vana sai');
assert.equal(p.settings('vivana',{difficulty:2}),true);assert.equal(p.read().difficulty,2);
p.select('Saanvika');assert.equal(load(local,session).read().name,'Saanvika');
assert.equal(p.settings('Vivana',{muted:false}),false);assert.equal(p.read().name,'Saanvika');
p.select('Guest');assert.equal(load(local,session).read().name,'Guest');assert.equal(p.select('   ').profile.name,'Guest');
p.select('Vivana');assert.equal(local.getItem(progress),arcade);assert.equal(local.getItem('iamaran:sudoku:vivana'),sudoku);
assert.equal(p.select('A'.repeat(30)).profile.name.length,20);
const blocked=storage({[key]:JSON.stringify({name:'Old',selected:true})},true),fallback=storage();
p=load(blocked,fallback);assert.equal(p.select('New').saved,true);assert.equal(load(blocked,fallback).read().name,'New');
p=load(blocked,storage({},true));assert.equal(p.select('New').saved,false);assert.equal(p.read().name,'New');
const home=fs.readFileSync(path.join(root,'index.html'),'utf8'),lobby=fs.readFileSync(path.join(root,'arcade/lobby.js'),'utf8'),play=fs.readFileSync(path.join(root,'arcade/play.js'),'utf8');
assert(home.indexOf('src=arcade/profile.js')<home.indexOf('src=arcade/lobby.js'));
assert(lobby.includes('nickname.value=profile.name'));assert(lobby.includes('entry.requestSubmit()'));
assert(play.includes('run.player'));assert(play.includes("read('iamaran:sudoku:'+pname(),null)"));
console.log('Shared player selection, case-insensitive keys, storage fallback, legacy data and integration checks passed.');
