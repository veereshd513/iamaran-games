'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const source=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const text='A product from iAmaran LLC';
const mark='<small class="product-credit">'+text+'</small>';
for(const p of ['index.html','arcade/lobby.js','arcade/play.html','privacy.html','arcade/tutorial.js']){
 assert(source(p).includes(mark),p+' missing exact footer credit');
 assert.equal(source(p).split(text).length,2,p+' duplicate credit');
}
assert(source('index.html').includes('href=arcade/brand.css'));
assert(source('arcade/play.html').includes('href="brand.css"'));
assert(source('privacy.html').includes('href="arcade/brand.css"'));
assert(source('arcade/play.html').indexOf('id="progressView"')<source('arcade/play.html').indexOf(mark));
assert(source('arcade/play.html').indexOf('</section>\n<div class="public-footer">')>=0,'shared game and progress footer');
assert(source('arcade/lobby.js').includes('· v2.7'+mark));
assert(source('sw.js').includes('iamaran-games-v2.7')&&source('sw.js').includes("'arcade/brand.css'"));
console.log('Exact product attribution present in home, Sudoku, shared game/progress, privacy and tutorial screens; CSS and offline cache included.');
