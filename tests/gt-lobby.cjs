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
const prefs=new Map();
const ctx={window:win,document:{createElement:tag=>new N(tag),getElementById:by},sessionStorage:{getItem:k=>prefs.get(k)??null,setItem:(k,v)=>prefs.set(k,v)},location:{hash:'',href:'https://example.test/'},history:{replaceState(){}},URL,Date};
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

// The age dropdown filters immediately; counts reflect the cards on-screen.
const age=root.querySelector('#arcade-age'),recommended=root.querySelector('#recommended-only'),count=root.querySelector('#arcade-result-count'),available=root.querySelector('#age-available'),clear=root.querySelector('#arcade-clear-filters'),daily=root.querySelector('#arcade-daily'),search=root.querySelector('#arcade-filter');
const assertCount=n=>{assert.equal(cards().length,n);assert.equal(count.textContent,'Showing '+n+' of 38 games');assert.equal(root.querySelector('#arcade-empty').hidden,n>0)};
const chooseAge=id=>{age.value=id;age.onchange()};
assertCount(38);assert.equal(available.textContent,'38 games available');assert(clear.hidden);
for(const [id,n] of [['4-5',29],['6-8',38],['9-12',38],['13-17',31],['18+',31],['all',38]]){
 chooseAge(id);assertCount(n);assert.equal(recommended.checked,id!=='all');assert.equal(recommended.disabled,id==='all');
 assert.equal(prefs.get('iamaran:recommended-age'),id);assert.equal(prefs.get('iamaran:recommended-only'),id==='all'?'0':'1');
 assert.equal(available.textContent,id==='all'?'38 games available':n+' games recommended for '+win.IAMARAN_AGE_GROUPS.find(b=>b.id===id).label);
 assert.equal(cards().some(c=>c.className==='arcade-original'),id!=='4-5');
}
chooseAge('4-5');assert(!clear.hidden);
recommended.checked=false;recommended.onchange();assertCount(38);assert.equal(prefs.get('iamaran:recommended-only'),'0');assert.equal(available.textContent,'29 games recommended for 4–5 years');
// The stored manual override is respected if the lobby is reloaded.
const reloadIds={},reloadBy=id=>reloadIds[id]??=new N();reloadBy('home').onclick=()=>{};
vm.runInNewContext(source('lobby.js'),{...ctx,document:{createElement:tag=>new N(tag),getElementById:reloadBy}});
const reloaded=reloadBy('menu').children.find(n=>n.id==='arcade-menu');
assert.equal(reloaded.querySelector('#arcade-age').value,'4-5');assert(!reloaded.querySelector('#recommended-only').checked);assert.equal(reloaded.querySelector('#arcade-result-count').textContent,'Showing 38 of 38 games');
chooseAge('6-8');chooseAge('4-5');assertCount(29);
tab.children.find(n=>n.textContent==='GT & Reasoning').onclick();
grade.value='prek';grade.onchange();assertCount(8);
grade.value='g12';grade.onchange();assertCount(11);
chooseAge('6-8');assertCount(12);
search.value='mirror';search.input();assertCount(1);assert(!daily.hidden);assert(daily.href.includes('gt_mirror'));
search.value='not a game anywhere';search.input();assertCount(0);assert(daily.hidden);
clear.onclick();assertCount(38);assert(clear.hidden);assert.equal(age.value,'all');assert.equal(grade.value,'all');assert.equal(search.value,'');assert(!recommended.checked);
search.value='sudoku';search.input();assertCount(1);assert(daily.hidden);chooseAge('4-5');assertCount(0);
clear.onclick();assertCount(38);assert(!daily.hidden);
console.log('Age filter integration passed: all six age bands, Sudoku, recommendation override, reload, combined GT grades and search, daily shortcut, empty state and reset.');
