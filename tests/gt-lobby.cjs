'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
class N{
 constructor(tag='div'){this.tag=tag;this.children=[];this.attrs={};this.selectors={};this.value='';this.hidden=false;this.checked=false;this.className='';this.classList={toggle(){}}}
 set innerHTML(v){this.html=v;for(const m of v.matchAll(/id="([^"]+)"/g))this.selectors['#'+m[1]]=new N();this.selectors['.arcade-tabs']=new N();this.selectors['.age-badge']=new N()}
 querySelector(s){return this.selectors[s]??=new N()}
 querySelectorAll(s){return s==='button'?this.children.filter(n=>n.tag==='button'):[]}
 append(...items){for(const item of items){if(item.parent)item.parent.children=item.parent.children.filter(n=>n!==item);item.parent=this;this.children.push(item);if(this.tag==='select'&&!this.value)this.value=item.value}}
 replaceChildren(...items){this.children=[];this.append(...items)}
 setAttribute(k,v){this.attrs[k]=v}
 addEventListener(k,v){this[k]=v}
 focus(){}
}
const ids={},by=id=>ids[id]??=new N(),menu=by('menu');by('home').onclick=()=>{};
const win={addEventListener(){},IAMARAN_PROFILE:{read:()=>({name:'Guest',selected:true}),previousNames:()=>[],select:()=>({saved:true}),storageKey:'profile'}};
const ctx={window:win,document:{createElement:tag=>new N(tag),getElementById:by},sessionStorage:{getItem:()=>null,setItem(){}},location:{hash:'',href:'https://example.test/'},history:{replaceState(){}},URL,Date};
const source=p=>fs.readFileSync(path.resolve(__dirname,'..','arcade',p),'utf8');
vm.runInNewContext(source('catalog.js'),ctx);vm.runInNewContext(source('lobby.js'),ctx);
const root=menu.children.find(n=>n.id==='arcade-menu'),tab=root.querySelector('.arcade-tabs'),list=root.querySelector('#arcade-list'),grade=root.querySelector('#gt-grade'),gradeGuide=root.querySelector('#gt-grade-guide');
const cards=()=>list.children.flatMap(group=>group.children[1].children);
assert.equal(cards().length,38);assert(gradeGuide.hidden);
tab.children.find(n=>n.textContent==='GT & Reasoning').onclick();assert(!gradeGuide.hidden);assert.equal(cards().length,12);
for(const [g,n,l] of [['prek',8,0],['k',11,0],['g12',12,1],['g35',12,2],['g5plus',12,3]]){grade.value=g;grade.onchange();assert.equal(cards().length,n,g);assert(cards().every(c=>c.href.endsWith('&level='+l)),g)}
root.querySelector('#arcade-filter').value='mirror';root.querySelector('#arcade-filter').input();assert.equal(cards().length,1);assert(cards()[0].href.includes('gt_mirror'));
root.querySelector('#arcade-filter').value='';tab.children.find(n=>n.textContent==='All games').onclick();assert.equal(cards().length,38);assert(gradeGuide.hidden);
console.log('Lobby integration passed: all 38 cards, GT category, five grade presets, correct game counts and starting levels, and search.');
