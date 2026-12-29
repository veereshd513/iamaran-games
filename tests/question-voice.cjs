'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),source=fs.readFileSync(path.join(root,'arcade/question-voice.js'),'utf8');
class Node{
 constructor(){this.textContent='';this.hidden=false;this.disabled=false;this.attributes={};this.listeners={}}
 addEventListener(k,fn){this.listeners[k]=fn}
 setAttribute(k,v){this.attributes[k]=v}
 click(){if(!this.disabled)this.listeners.click()}
}
const win={},utterances=[],voice={lang:'en-US',localService:true};let canceled=0;
win.SpeechSynthesisUtterance=class{constructor(t){this.text=t}};
win.speechSynthesis={speak(u){utterances.push(u)},cancel(){canceled++},getVoices(){return[voice]}};
vm.runInNewContext(source,{window:win});
const api=win.IAMARAN_QUESTION_VOICE,button=new Node(),status=new Node();
let text='',ready=true;const reader=api.create(button,status,{text:()=>text,canRead:()=>ready});
assert(button.disabled);assert.equal(utterances.length,0);
text='What is 4 plus 5? Choose the answer.';reader.refresh();assert(!button.disabled);
button.click();let first=utterances.at(-1);assert.equal(first.text,text);assert.equal(first.voice,voice);assert(first.rate<1);assert.equal(button.attributes['aria-pressed'],'true');
button.click();assert.equal(button.attributes['aria-pressed'],'false');assert(canceled>=2);
button.click();let second=utterances.at(-1);first.onend();assert.equal(button.attributes['aria-pressed'],'true','stale callbacks do not stop latest speech');
second.onend();assert.equal(button.attributes['aria-pressed'],'false');button.click();assert.equal(utterances.at(-1).text,text);
text='What is 8 minus 3? Choose the answer.';reader.refresh();assert.equal(button.attributes['aria-pressed'],'false');button.click();assert.equal(utterances.at(-1).text,text);
ready=false;reader.refresh();assert(button.disabled);assert.equal(button.attributes['aria-pressed'],'false');
ready=true;reader.refresh();button.click();utterances.at(-1).onerror({error:'not-allowed'});assert(!status.hidden);assert(status.textContent.includes('unavailable'));assert.equal(button.attributes['aria-pressed'],'false');
delete win.speechSynthesis;button.click();assert(!status.hidden);assert(status.textContent.includes('unavailable'));
assert(api.sudokuText('Try again! Pick another number.').startsWith('Try again!'));
assert(api.sudokuText('Great job! Keep going.').includes('highlighted empty square'));
const game=fs.readFileSync(path.join(root,'arcade/play.js'),'utf8'),adapter=fs.readFileSync(path.join(root,'arcade/sudoku-guide.js'),'utf8'),arcade=fs.readFileSync(path.join(root,'arcade/play.html'),'utf8'),home=fs.readFileSync(path.join(root,'index.html'),'utf8');
assert(game.includes('prompt:(t,spoken=t)'));assert(game.includes("questionReader=window.IAMARAN_QUESTION_VOICE.create"));assert(adapter.includes('voice.sudokuText(by(\'hint\').textContent)'));
assert(arcade.includes('id="read-question"')&&home.includes('id="sudoku-question"'));
assert(home.indexOf('src=arcade/question-voice.js')<home.indexOf('src=arcade/sudoku-guide.js'));
assert(arcade.indexOf('src="question-voice.js"')<arcade.indexOf('src="play.js"'));
console.log('Question voice: user-initiated playback, repeat, stop, question changes, pauses, stale events, and unsupported voice fallback passed. Sudoku and arcade integration checks passed.');

// Exercise the Sudoku adapter itself without touching the Sudoku engine.
const ids=new Map(),by=id=>{if(!ids.has(id))ids.set(id,new Node());return ids.get(id)};
by('game').hidden=false;by('pop').open=false;by('hint').textContent='Tap a square, then pick a number.';
by('help').after=()=>{};by('pause').click=()=>{};by('entry').addEventListener=()=>{};
win.IAMARAN_GUIDE={isOpen:()=>false,open(){},offerOnce(){}};
win.speechSynthesis={speak(u){utterances.push(u);u.onend?.()},cancel(){},getVoices(){return[]}};
let refresh;
const doc={getElementById:by,createElement:()=>new Node(),addEventListener(){}};
vm.runInNewContext(adapter,{window:win,document:doc,MutationObserver:class{constructor(cb){refresh=cb}observe(){}},queueMicrotask:fn=>fn()});
by('sudoku-question').click();assert(utterances.at(-1).text.includes('two by two box'));
by('hint').textContent='Try again! Pick another number.';refresh();by('sudoku-question').click();assert(utterances.at(-1).text.startsWith('Try again!'));
by('pop').open=true;refresh();assert(by('sudoku-question').disabled);by('pop').open=false;refresh();assert(!by('sudoku-question').disabled);
by('game').hidden=true;refresh();assert(by('sudoku-question').disabled);
console.log('Sudoku adapter: current task and wrong-answer guidance spoken, dialog and lobby disable the reader.');
