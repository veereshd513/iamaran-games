'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..');
global.window={};require('../arcade/catalog.js');
const games=window.IAMARAN_GAMES, bands=window.IAMARAN_AGE_GROUPS, sudoku=window.IAMARAN_SUDOKU;
assert.equal(games.length,37);
assert.equal(new Set(games.map(g=>g.id)).size,37);
assert.equal(sudoku.ageFrom,6);
assert.equal(sudoku.fixedDifficulty,true);
for(const band of bands){
 assert(band.level===null||[0,1,2,3].includes(band.level));
 if(band.id!=='all') assert(games.some(g=>g.recommendedGroups.includes(band.id)));
}
for(const game of games){
 assert(game.ageFrom>=4&&game.ageFrom<=7);
 assert(game.recommendedGroups.length);
 assert(game.recommendedGroups.every(id=>bands.some(b=>b.id===id)));
 if(game.recommendedGroups.includes('4-5'))assert(game.ageFrom<=5);
}
function store(data){const map=new Map(Object.entries(data));return {map,get length(){return map.size},key(i){return [...map.keys()][i]},removeItem(k){map.delete(k)}}}
const makeContext=(confirm)=>{const localStorage=store({'iamaran:sudoku:guest':'demo','iamaran:arcade:profile':'demo','iamaran:arcade:progress:v2':'demo','unrelated:setting':'keep'});const sessionStorage=store({'iamaran:recommended-age':'6-8','iamaran:recommended-only':'1','iamaran:gt-grade':'k','iamaran:arcade:profile':'demo','iamaran:tutorial-seen:memory':'1','other':'keep'});const button={},status={};const context={localStorage,sessionStorage,window:{confirm:()=>confirm},navigator:{},document:{getElementById:id=>id==='clear-data'?button:status}};vm.runInNewContext(fs.readFileSync(path.join(root,'arcade/privacy.js'),'utf8'),context);button.onclick();return {localStorage,sessionStorage,status}};
let test=makeContext(false);assert.equal(test.localStorage.length,4);assert.equal(test.sessionStorage.length,6);
test=makeContext(true);assert.deepEqual([...test.localStorage.map.keys()],['unrelated:setting']);assert.deepEqual([...test.sessionStorage.map.keys()],['other']);assert.equal(test.status.textContent,'Local iAmaran Games data cleared.');
const sw=fs.readFileSync(path.join(root,'sw.js'),'utf8'),assets=sw.match(/const assets=\[(.*?)\];/)[1];for(const m of assets.matchAll(/'([^']+)'/g))assert(fs.existsSync(path.join(root,m[1])),m[1]);
assert(sw.includes('privacy.html'));
console.log('Family age guidance, private-data reset and offline asset checks passed.');
