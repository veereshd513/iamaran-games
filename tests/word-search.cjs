'use strict';
const assert=require('node:assert/strict');
class N{
 constructor(tag){this.tagName=tag;this.children=[];this.attributes={};this.className='';this.style={setProperty(k,v){this[k]=v}};this.classList={add:s=>this.className+=' '+s,contains:s=>this.className.split(' ').includes(s)};this.events={};this.textContent='';this.disabled=false}
 append(...x){this.children.push(...x)}setAttribute(k,v){this.attributes[k]=v}
 addEventListener(k,f){(this.events[k]??=[]).push(f)}
 click(){for(const f of this.events.click||[])f({target:this})}
 emit(k,e){for(const f of this.events[k]||[])f(e)}
 closest(){return this.tagName==='button'?this:null}
}
let hit;
global.document={createElement:tag=>new N(tag),elementFromPoint:()=>hit};global.window={};require('../arcade/games.js');
const {wordSelection}=window.IAMARAN_WORD_SEARCH;
const board=['C','A','T','X','X','X','X','A','X','X','D','X','P','X','X','X','O','X','X','X','X','X','G','X','X'],placed=['CAT','TAP','DOG'].map(word=>({word})),found=new Set();
assert.equal(wordSelection(board,5,0,1,placed,found).kind,'partial');
assert.equal(wordSelection(board,5,2,1,placed,found).kind,'partial');
assert.equal(wordSelection(board,5,0,2,placed,found).kind,'match');
assert.equal(wordSelection(board,5,2,0,placed,found).kind,'match');
found.add(0);assert.equal(wordSelection(board,5,0,2,placed,found).kind,'already');
assert.equal(wordSelection(board,5,2,7,placed,found).kind,'partial');
assert.equal(wordSelection(board,5,2,12,placed,found).kind,'match');
assert.equal(wordSelection(board,5,10,16,placed,found).kind,'partial');
assert.equal(wordSelection(board,5,10,22,placed,found).kind,'match');
assert.equal(wordSelection(board,5,22,10,placed,found).kind,'match');
assert.equal(wordSelection(board,5,0,7,placed,found).kind,'invalid');
function scan(cells,size,word){
 for(let y=0;y<size;y++)for(let x=0;x<size;x++)for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){
  const ex=x+dx*(word.length-1),ey=y+dy*(word.length-1);if(ex<0||ex>=size||ey<0||ey>=size)continue;
  const line=[...word].map((_,i)=>cells[(y+dy*i)*size+x+dx*i]);if(line.map(c=>c.textContent).join('')===word)return line
 }
}
let count=0,errors=0;
for(let d=0;d<4;d++)for(let k=0;k<30;k++){
 const root=new N('main');let done=false,bad=0,good=0;
 const c={root,d,prompt(){},note(){},good:()=>good++,bad:()=>bad++,next:()=>{done=true},active:()=>!done};
 window.IAMARAN_MAKERS.words.play(c);const bank=root.children.find(n=>n.className==='wordbank'),grid=root.children.find(n=>n.className==='tilegrid'),size=Math.sqrt(grid.children.length);
 for(const [i,label] of bank.children.entries()){
  if(label.classList.contains('done'))continue;let line=scan(grid.children,size,label.textContent);assert(line,'listed word exists');
  if((i+k)%2)line.reverse();
  const method=(i+k)%3;
  if(method===0){line[0].click();line.at(-1).click()}
  else if(method===1){for(const cell of line)cell.click()}
  else{const event={pointerId:1,isPrimary:true,button:0,clientX:0,clientY:0};grid.emit('pointerdown',{...event,target:line[0]});for(const cell of line.slice(1)){hit=cell;grid.emit('pointermove',event)}grid.emit('pointerup',event)}
  assert(label.classList.contains('done'),'correct word rejected: '+label.textContent);count++;
 }
 assert(done);assert.equal(bad,0,'valid selections should not count as wrong');assert.equal(good,bank.children.length);errors+=bad;
}
console.log(count+' correct Word Search words accepted by endpoint taps, letter-by-letter taps and simulated drags, forward/reverse, with '+errors+' false errors.');
