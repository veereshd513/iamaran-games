'use strict';
const assert=require('node:assert/strict');
class N{
 constructor(tag){this.tagName=tag;this.children=[];this.attributes={};this.className='';this.style={setProperty(k,v){this[k]=v}};this.classList={add:x=>this.className+=' '+x,remove:x=>this.className=this.className.replace(x,'')};this.events={}}
 append(...a){this.children.push(...a)}
 setAttribute(k,v){this.attributes[k]=String(v)}
 addEventListener(k,v){this.events[k]=v}
 click(){this.events.click?.()}
}
global.document={createElement:t=>new N(t)};global.window={IAMARAN_MAKERS:{}};
require('../arcade/catalog.js');require('../arcade/gt-games.js');
const gt=window.IAMARAN_GAMES.filter(g=>g.gtGradeLabel),generators=window.IAMARAN_GT.generators,keys=Object.keys(generators);
assert.equal(gt.length,12);assert.equal(keys.length,12);assert(gt.every(g=>keys.includes(g.id)));
const grades=window.IAMARAN_GT_GRADES;assert.equal(gt.filter(g=>g.gtMinGrade===0).length,8);assert.equal(gt.filter(g=>g.gtMinGrade<=1).length,11);
assert.deepEqual(grades.map(g=>g.level),[null,0,0,1,2,3]);
let seed=1;
const originalRandom=Math.random;
Math.random=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296};
const eq=(a,b)=>assert.deepEqual(a,b);
let generated=0,played=0;
for(const [id,generator] of Object.entries(generators))for(let d=0;d<4;d++)for(let i=0;i<125;i++){
 const before=seed,q=generator(d),after=seed;
 assert.equal(q.id,id);assert(q.prompt.length>8);assert(q.speech.length>10);
 assert(q.options.length>=3&&q.options.length<=4,id);assert.equal(new Set(q.options.map(x=>x.key)).size,q.options.length,id);
 assert.equal(q.options.filter(x=>x.key===q.answer).length,1,id);
 const answer=q.options.find(x=>x.key===q.answer);generated++;
 if(id==='gt_quantity'){
  const m=q.prompt.match(/(\d+) dot[s]? (more|fewer)/),source=q.blocks[0].items[0].count;
  assert.equal(answer.count,m?source+(m[2]==='more'?1:-1)*Number(m[1]):source)
 }
 if(id==='gt_scale'&&d===0)assert.equal(answer.count,q.blocks[0].items[0].count-q.blocks[1].items[0].count);
 if(id==='gt_scale'&&d===1)assert.equal(Number(answer.label),Number(q.blocks[0].items[0].label)-Number(q.blocks[1].items[0].label));
 if(id==='gt_scale'&&d>=2){const a=q.blocks[1].items;assert.equal(Number(answer.label),(Number(q.blocks[0].items[0].label)-Number(a.at(-1).label))/(a.length-1))}
 if(id==='gt_rotate'||id==='gt_mirror'){
  const tile=q.blocks[0].items[0],n=tile.rows,expected=Array(n*n).fill(0);
  tile.cells.forEach((v,i)=>{if(!v)return;let r=Math.floor(i/n),c=i%n;if(id==='gt_rotate'){let times=Number(q.prompt.match(/(\d+) quarter/)[1]);while(times--)[r,c]=[c,n-1-r]}else if(q.prompt.includes('top to bottom'))r=n-1-r;else c=n-1-c;expected[r*n+c]=1});
  eq(answer.cells,expected)
 }
 if(id==='gt_fold'){
  const source=q.blocks[0].items[0],n=answer.rows,expected=Array(n*n).fill(0);
  source.cells.forEach((v,i)=>{if(!v)return;const r=Math.floor(i/source.cols),c=i%source.cols;for(const rr of source.rows===n?[r]:[r,n-1-r])for(const cc of [c,n-1-c])expected[rr*n+cc]=1});eq(answer.cells,expected)
 }
 if(i<10){
  seed=before;const root=new N('main');let speech='',good=0,bad=0,finished=false;
  const context={root,d,round:1,total:5,prompt:(t,v)=>{speech=v},good:()=>good++,bad:()=>bad++,next:()=>{finished=true},active:()=>!finished,later:()=>{}};
  window.IAMARAN_MAKERS[id].play(context);
  const choices=root.children[1].children,correct=q.options.findIndex(x=>x.key===q.answer),incorrect=(correct+1)%choices.length;
  assert.equal(speech,q.speech);assert.equal(choices.length,q.options.length);choices[incorrect].click();assert.equal(bad,1);assert(!finished);choices[correct].click();assert.equal(good,1);assert(finished);played++;
 }
 seed=after;
}
Math.random=originalRandom;
console.log(generated+' randomized GT puzzle models validated; '+played+' GT answer-selection, retry and success paths passed across all 4 levels.');
