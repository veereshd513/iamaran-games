(()=>{
'use strict';
// One local player choice for the entire game collection; existing record keys
// are retained. No identity data is placed in URLs or sent to a server.
const storageKey='iamaran:arcade:profile';
const defaults={name:'Guest',muted:false,difficulty:0,selected:false};
let memory=null,volatile=false;
function cleanName(value){const s=String(value??'').trim().replace(/\s+/g,' ').slice(0,20).trim();return s||'Guest'}
function nameKey(value){return cleanName(value).normalize().toLowerCase()}
function decode(raw){try{const v=JSON.parse(raw);return v&&typeof v==='object'&&!Array.isArray(v)?v:null}catch{return null}}
function read(){
 let stored=null;
 try{stored=decode(sessionStorage.getItem(storageKey))}catch{}
 if(!stored)try{stored=decode(localStorage.getItem(storageKey))}catch{}
 const value=(volatile&&memory)||stored||memory||defaults;
 return {name:cleanName(value.name),muted:value.muted===true,difficulty:[0,1,2,3].includes(value.difficulty)?value.difficulty:0,selected:value.selected===true};
}
function write(value){
 memory=value;volatile=false;
 try{localStorage.setItem(storageKey,JSON.stringify(value));try{sessionStorage.removeItem(storageKey)}catch{}return true}catch{}
 try{sessionStorage.setItem(storageKey,JSON.stringify(value));return true}catch{}
 volatile=true;return false;
}
function select(value){const profile={...read(),name:cleanName(value),selected:true};return {profile,saved:write(profile)}}
function settings(playerName,patch){
 const current=read();if(nameKey(current.name)!==nameKey(playerName))return false;
 const updated={...current};if(typeof patch.muted==='boolean')updated.muted=patch.muted;if([0,1,2,3].includes(patch.difficulty))updated.difficulty=patch.difficulty;
 return write(updated);
}
function previousNames(){
 const result=new Map();
 const current=read();if(current.name!=='Guest')result.set(nameKey(current.name),current.name);
 try{const records=decode(localStorage.getItem('iamaran:arcade:progress:v2'))||{};for(const name of Object.keys(records)){if(name&&nameKey(name)!=='guest'&&!result.has(nameKey(name)))result.set(nameKey(name),cleanName(name))}
 for(let i=0;i<localStorage.length;i++){const key=localStorage.key(i);if(key?.startsWith('iamaran:sudoku:')){const name=key.slice('iamaran:sudoku:'.length);if(name&&nameKey(name)!=='guest'&&!result.has(nameKey(name)))result.set(nameKey(name),cleanName(name))}}}catch{}
 return [...result.values()].slice(0,30)
}
window.IAMARAN_PROFILE={read,select,settings,cleanName,nameKey,previousNames,storageKey};
})();
