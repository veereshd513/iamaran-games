'use strict';
const assert=require('node:assert/strict');
class Classes{constructor(n){this.n=n}add(...s){this.n.className=[...new Set([...this.n.className.split(/\s+/),...s])].filter(Boolean).join(' ')}remove(...s){this.n.className=this.n.className.split(/\s+/).filter(x=>!s.includes(x)).join(' ')}contains(s){return this.n.className.split(/\s+/).includes(s)}toggle(s){this.contains(s)?this.remove(s):this.add(s)}}
class Node{
 constructor(tag){this.tagName=tag.toUpperCase();this.children=[];this.parentNode=null;this.className='';this.classList=new Classes(this);this.style={setProperty(k,v){this[k]=v},cssText:''};this.attributes={};this._text='';this.disabled=false;this.events={}}
 set textContent(v){this._text=String(v??'');this.children=[]}
 get textContent(){return this._text+this.children.map(x=>x.textContent).join('')}
 append(...n){for(const v of n){if(v.parentNode)v.parentNode.children=v.parentNode.children.filter(x=>x!==v);v.parentNode=this;this.children.push(v)}}
 replaceChildren(...n){this.children=[];this._text='';this.append(...n)}
 setAttribute(k,v){this.attributes[k]=String(v)}
 addEventListener(k,f){(this.events[k]??=[]).push(f)}
 click(){if(!this.disabled)for(const f of this.events.click||[])f({clientX:0,clientY:0})}
 getContext(){return new Proxy({}, {get:(t,k)=>t[k]??(()=>{}),set:(t,k,v)=>(t[k]=v,true)})}
}
global.document={createElement:tag=>new Node(tag)};global.window={};require('../arcade/catalog.js');require('../arcade/games.js');require('../arcade/gt-games.js');
const makers=window.IAMARAN_MAKERS,catalog=window.IAMARAN_GAMES;
function all(root,fn){return root.children.flatMap(n=>[...(fn(n)?[n]:[]),...all(n,fn)])}
const cls=(root,k)=>all(root,n=>n.classList.contains(k));
const btn=(root,txt)=>all(root,n=>n.tagName==='BUTTON'&&n.textContent===txt)[0];
function env(d,r=1){const root=new Node('main');let ended=false,correct=0,wrong=0,stamp=0,tasks=[],frame=null,prompt='',question='',voice='';const ctx={root,d,round:r,total:5,prompt:(t,spoken=t)=>{prompt=t;question=spoken},note:()=>{},good:()=>correct++,bad:()=>wrong++,next:()=>ended=true,complete:()=>ended=true,tap:()=>{},later:(ms,fn)=>tasks.push({time:stamp+ms,fn}),animate:fn=>frame=fn,active:()=>!ended,speak:t=>{voice=t;return true},stopVoice:()=>{}};
 function advance(ms){const end=stamp+ms;let count=0;while(!ended){tasks.sort((a,b)=>a.time-b.time);if(!tasks.length||tasks[0].time>end)break;const t=tasks.shift();stamp=t.time;t.fn();if(++count>1000)throw Error('Too many scheduled tasks')}stamp=end}
 return {root,ctx,advance,get done(){return ended},get correct(){return correct},get voice(){return voice},get prompt(){return prompt},get question(){return question},frame:dt=>{stamp+=dt;frame?.(dt,stamp)}}
}
function bfs(cells,size,start,goal){const q=[[start,[]]],seen=new Set([start]);while(q.length){const [i,path]=q.shift();if(i===goal)return path;for(const [arrow,dx,dy] of [['↑',0,-1],['←',-1,0],['↓',0,1],['→',1,0]]){const x=i%size+dx,y=Math.floor(i/size)+dy,j=y*size+x;if(x<0||x>=size||y<0||y>=size||seen.has(j)||cells[j].classList.contains('wall'))continue;seen.add(j);q.push([j,[...path,[arrow,j]]])}}throw Error('No path')}
function solve(id,e){
 const r=e.root, click=n=>{assert(n,'click target');n.click()},tiles=()=>cls(r,'tile'),choices=()=>cls(r,'choice'), text=(k)=>cls(r,k)[0]?.textContent||'';
 if(id==='memory'){
  let ts=tiles(),known=new Map();for(let i=0;i<ts.length&&!e.done;i++){if(ts[i].disabled)continue;click(ts[i]);const first=ts[i].textContent;known.set(i,first);let match=[...known.entries()].find(([j,v])=>j!==i&&!ts[j].disabled&&v===first)?.[0];if(match===undefined){for(let j=i+1;j<ts.length;j++){if(ts[j].disabled)continue;click(ts[j]);const v=ts[j].textContent;known.set(j,v);if(v===first){match=j;break}e.advance(900);click(ts[i])}}else click(ts[match]);if(match===undefined)throw Error('Missing pair')}
 }else if(['pattern','math','number','clock','shop','phonics','odd','listen'].includes(id)){for(const b of id==='odd'?tiles():choices()){click(b);if(e.done)break}}
 else if(id==='tangram'){const types=['large','large','medium','small','square','small','para'];const buttons=all(r,n=>n.tagName==='BUTTON');types.forEach((type,i)=>{click(buttons.find(b=>b.attributes['aria-label']===type+' piece'&&!b.disabled));click(buttons.find(b=>b.attributes['aria-label']==='Tangram space '+(i+1)))})}
 else if(id==='maze'){const ts=tiles(),size=Math.sqrt(ts.length),start=ts.findIndex(x=>x.textContent==='🦄'),goal=ts.findIndex(x=>x.textContent==='🌈');bfs(ts,size,start,goal).forEach(([a,j])=>click(ts[j]))}
 else if(id==='difference'){const ts=tiles(),n=ts.length/2;for(let i=0;i<n;i++)if(ts[i].textContent!==ts[i+n].textContent)click(ts[i+n])}
 else if(id==='spelling'){click(btn(r,'🔊 Listen to word'));for(const ch of e.voice.toUpperCase())click(choices().find(b=>b.textContent===ch&&!b.disabled))}
 else if(id==='words'){const ts=tiles(),n=Math.sqrt(ts.length),words=cls(r,'pill').map(x=>x.textContent);words.forEach(w=>{let found=false;for(let y=0;y<n&&!found;y++)for(let x=0;x<n&&!found;x++)for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const ex=x+dx*(w.length-1),ey=y+dy*(w.length-1);if(ex<0||ex>=n||ey<0||ey>=n)continue;const seq=[...w].map((_,i)=>ts[(y+i*dy)*n+x+i*dx].textContent).join('');if(seq===w){click(ts[y*n+x]);click(ts[ey*n+ex]);found=true;break}}assert(found,w)})}
 else if(id==='color'){let seq=[];const pad=cls(r,'colorpad')[0],bs=pad.children;const speed=Math.max(330,690-e.ctx.d*100);e.advance(250);for(let i=0;i<2+e.ctx.round+e.ctx.d;i++){seq.push(bs.findIndex(b=>b.classList.contains('lit')));e.advance(speed)}e.advance(100);seq.forEach(i=>click(bs[i]))}
 else if(id==='pet'){while(!e.done){const s=text('display').split(' ').at(-1);click(choices().find(b=>b.textContent.endsWith(s)))}}
 else if(id==='code'){const ts=tiles(),size=Math.sqrt(ts.length),start=ts.findIndex(x=>x.textContent==='🤖'),goal=ts.findIndex(x=>x.textContent==='⭐');bfs(ts,size,start,goal).forEach(([a])=>click(btn(r,a)));click(btn(r,'▶ Run'));e.advance(20000)}
 else if(id==='hidden'){const targets=cls(r,'sequence')[0].children.map(x=>x.textContent);tiles().forEach(b=>{if(targets.includes(b.textContent))click(b)})}
 else if(id==='traffic'){let loops=0;while(!e.done&&loops++<2000){e.advance(100);if(cls(r,'green').length)click(btn(r,'TAP!'))}}
 else if(id==='cups'){const ball=cls(r,'cup').find(b=>b.textContent==='⚽');e.advance(15000);click(ball)}
 else if(id==='dots'){tiles().sort((a,b)=>Number(a.textContent)-Number(b.textContent)).forEach(click)}
 else if(id==='finder'){const target=text('display');tiles().filter(b=>b.textContent===target).forEach(click)}
 else if(id==='position'){const stars=tiles().filter(b=>b.textContent==='⭐');e.advance(4000);stars.forEach(click)}
 else if(id==='instructions'){const instruction=text('subnote');const parts=instruction.split(', then ').map(x=>x.replace(/^Tap the /,''));e.advance(12000);parts.forEach(p=>click(choices().find(b=>b.attributes['aria-label']===p)))}
 else if(id==='balance'){const w=[170,150,135,120][e.ctx.d],speed=[.11,.16,.2,.25][e.ctx.d],dt=(360-w)/2/speed;for(let i=0;i<15&&!e.done;i++){e.frame(dt);click(btn(r,'⬇ Drop block'))}}
 assert(e.done,id+' did not complete');assert(e.correct>0,id+' no success feedback');
}
assert.equal(catalog.length,37);assert.equal(Object.keys(makers).length,37);
let runs=0;for(const g of catalog.filter(g=>!g.id.startsWith('gt_'))){assert(makers[g.id]);for(let d=0;d<4;d++){for(let k=0;k<3;k++){const e=env(d);makers[g.id].play(e.ctx);assert(e.root.children.length,g.id);assert(e.question&&e.question.length>10,g.id+' question narration');
if(g.id==='math'){const [a,op,b]=cls(e.root,'display')[0].textContent.split(' ');assert(e.question.includes(a+' '+({'+':'plus','−':'minus','×':'times'}[op])+' '+b));}
if(g.id==='number'){const visible=cls(e.root,'sequence')[0].children.map(n=>n.textContent==='?'?'blank':n.textContent).join(', ');assert(e.question.includes(visible));}
if(g.id==='shop'){assert(e.question.includes('costs')&&e.question.includes('customer pays'));}
if(g.id==='spelling'){btn(e.root,'🔊 Listen to word').click();assert(e.question.includes(e.voice));}
if(g.id==='words'){for(const w of cls(e.root,'pill'))assert(e.question.includes(w.textContent.toLowerCase()));}
if(g.id==='position'){e.advance(4000);assert(/^Where were the [0-9]+ stars\? Tap the squares you remember\.$/.test(e.question));}
if(g.id==='cups'){e.advance(15000);assert.equal(e.question,'Which cup has the ball? Tap the cup you remember.');}
if(g.id==='instructions'){const instruction=cls(e.root,'subnote')[0].textContent;assert(e.question.includes(instruction));}
if(g.id==='pet'){assert(e.question.includes(cls(e.root,'display')[0].textContent.split(' ').at(-1).toLowerCase()));}
if(g.id==='position'||g.id==='cups'){const f=env(d);makers[g.id].play(f.ctx);solve(g.id,f)}else solve(g.id,e);runs++}}console.log(g.id,'passed all 4 levels')};console.log('Completed '+runs+' simulated game challenges.');

// Load the actual shared arcade screen with each catalog game and a simulated
// browser speech engine, then tap its actual Read question button.
const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const source=name=>fs.readFileSync(path.join(__dirname,'..','arcade',name),'utf8');
for(const g of catalog){
 const ids=new Map(),by=id=>{if(!ids.has(id))ids.set(id,new Node(id==='read-question'?'button':'div'));return ids.get(id)};
 by('difficulty').value='0';
 const spoken=[];const browser={IAMARAN_GAMES:catalog,IAMARAN_MAKERS:makers,IAMARAN_PROFILE:{read:()=>({name:'Guest',muted:true,difficulty:0}),nameKey:n=>n.toLowerCase(),settings(){}},IAMARAN_GUIDE:{isOpen:()=>false,offerOnce:()=>false},addEventListener(){},SpeechSynthesisUtterance:class{constructor(t){this.text=t}},speechSynthesis:{getVoices:()=>[],cancel(){},speak:u=>{spoken.push(u.text);u.onend?.()}}};
 const ctx={window:browser,document:{createElement:tag=>new Node(tag),getElementById:by,addEventListener(){}},location:{search:'?game='+g.id,hash:''},navigator:{},localStorage:{getItem:()=>null,setItem(){}},URLSearchParams,performance:{now:()=>1000},requestAnimationFrame:()=>1,cancelAnimationFrame(){},console};
 vm.runInNewContext(source('question-voice.js'),ctx);vm.runInNewContext(source('play.js'),ctx);
 assert(!by('read-question').disabled,g.id+' speaker disabled');
 const score=by('score').textContent,round=by('round').textContent,time=by('time').textContent;
 by('read-question').click();assert.equal(spoken.length,1,g.id+' no question speech');assert(spoken[0].length>10);
 assert.equal(by('score').textContent,score);assert.equal(by('round').textContent,round);assert.equal(by('time').textContent,time);
 by('read-question').click();assert.equal(spoken.length,2);assert.equal(spoken[0],spoken[1]);
 by('pause').onclick();assert(by('read-question').disabled);by('resume').onclick();assert(!by('read-question').disabled);
}
console.log('All 37 arcade screens passed actual speaker-click, replay, pause/resume and unchanged immediate score/round/time checks in the simulated browser.');
