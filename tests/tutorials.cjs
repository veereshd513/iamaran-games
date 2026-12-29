'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),source=name=>fs.readFileSync(path.join(root,'arcade',name),'utf8');
const win={},session=new Map(),spoken=[],events={},timers=new Map();let timerId=0,dialog;
class Node{
 constructor(tag='div'){this.tag=tag;this.textContent='';this.children=[];this.attrs={};this.hidden=false;this.open=false;this.isConnected=true;this.listeners={};this.className='';this.classList={add(){},remove(){}}}
 set innerHTML(value){this.html=value;if(this.tag==='dialog'){this.ids={};for(const m of value.matchAll(/id="([^"]+)"/g))this.ids[m[1]]=new Node()}}
 get innerHTML(){return this.html||''}
 querySelector(id){return this.ids?.[id.slice(1)]}
 setAttribute(k,v){this.attrs[k]=String(v);if(k==='open')this.open=true}
 removeAttribute(k){delete this.attrs[k];if(k==='open')this.open=false}
 append(...items){this.children.push(...items)}
 replaceChildren(...items){this.children=items}
 addEventListener(name,fn){this.listeners[name]=fn}
 focus(){}
 showModal(){this.open=true}
 close(){this.open=false;this.listeners.close?.()}
 click(){if(!this.disabled)this.onclick?.()}
}
const doc={body:new Node(),activeElement:new Node(),hidden:false,createElement:tag=>{const n=new Node(tag);if(tag==='dialog')dialog=n;return n},addEventListener:(k,fn)=>events[k]=fn};
class Utterance{constructor(text){this.text=text}}
win.SpeechSynthesisUtterance=Utterance;win.speechSynthesis={cancel(){},getVoices(){return[]},speak(u){spoken.push(u.text);u.onend?.()}};
win.addEventListener=(k,fn)=>events[k]=fn;
const ctx={window:win,document:doc,SpeechSynthesisUtterance:Utterance,sessionStorage:{getItem:k=>session.get(k),setItem:(k,v)=>session.set(k,v)},setTimeout:fn=>{const id=++timerId;timers.set(id,fn);return id},clearTimeout:id=>timers.delete(id)};
vm.runInNewContext(source('catalog.js'),ctx);vm.runInNewContext(source('tutorial-data.js'),ctx);vm.runInNewContext(source('gt-tutorials.js'),ctx);vm.runInNewContext(source('tutorial.js'),ctx);
const guides=win.IAMARAN_TUTORIALS,ids=['sudoku',...win.IAMARAN_GAMES.map(g=>g.id)];assert.equal(Object.keys(guides).length,38);
const q=n=>dialog.querySelector('#tutorial-'+n);
for(const id of ids){
 const g=guides[id];assert(g&&g.steps.length===3&&g.frames.length===3,id);
 assert(g.steps.every(s=>s.length>10));assert(g.frames.every(f=>f.text&&f.visual.includes('td-')));
 let before=0,after=0;
 assert(win.IAMARAN_GUIDE.open(id,'instructions',{before:()=>before++,after:()=>after++}));
 assert.equal(before,1);assert.equal(q('steps').children.length,3);assert.equal(q('title').textContent,g.name);assert(spoken.at(-1).startsWith(g.name));
 q('demo').click();assert.equal(q('step').textContent,'Step 1 of 3');assert.equal(timers.size,1);assert.equal(spoken.at(-1),g.frames[0].text);
 const [timer,fn]=[...timers.entries()][0];timers.delete(timer);fn();assert.equal(q('step').textContent,'Step 2 of 3');
 q('next').click();assert.equal(q('step').textContent,'Step 3 of 3');assert.equal(timers.size,0);
 q('autoplay').click();assert.equal(q('step').textContent,'Step 1 of 3');
 q('autoplay').click();assert.equal(timers.size,0);
 q('play').click();assert.equal(after,1);assert(!dialog.open);assert(!win.IAMARAN_GUIDE.isOpen());
}
const prior=spoken.length;assert(win.IAMARAN_GUIDE.offerOnce('memory'));assert.equal(prior,spoken.length,'first visit does not autoplay voice');q('close').click();assert(!win.IAMARAN_GUIDE.offerOnce('memory'));
delete win.speechSynthesis;assert(win.IAMARAN_GUIDE.open('odd','instructions'));assert(q('voice-status').textContent.includes('unavailable'));q('close').click();
const sw=fs.readFileSync(path.join(root,'sw.js'),'utf8'),assets=sw.match(/const assets=\[(.*?)\];/)[1];for(const m of assets.matchAll(/'([^']+)'/g))assert(fs.existsSync(path.join(root,m[1])),m[1]);
console.log('38 tutorials: instructions, spoken narration, 114 example frames, autoplay, manual navigation, replay, close hooks, first-visit guide and unsupported-voice fallback passed.');
