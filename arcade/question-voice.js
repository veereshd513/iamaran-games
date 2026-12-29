(()=> {
'use strict';
// A user-initiated question reader, independent of game scoring and sound effects.
const idleLabel='🔊 Read question', stopLabel='■ Stop reading';
function create(button,status,options){
 let current=null,version=0,lastText='';
 const getText=()=>String(options.text()||'').trim();
 const available=()=>options.canRead()&&!!getText();
 function label(reading){
  button.textContent=reading?stopLabel:idleLabel;
  button.setAttribute('aria-label',reading?'Stop reading the question':'Read the current question aloud');
  button.setAttribute('aria-pressed',String(reading));
 }
 function message(text){status.textContent=text;status.hidden=!text}
 function stop(){
  const wasReading=!!current;version++;current=null;label(false);
  if(wasReading)try{window.speechSynthesis?.cancel()}catch{}
 }
 function refresh(){
  const text=getText(),ready=available();
  if(text!==lastText||!ready){stop();message('')}
  lastText=text;button.disabled=!ready;
 }
 function read(){
  if(current){stop();return}
  if(!available())return;
  message('');
  try{
   const synth=window.speechSynthesis,Ctor=window.SpeechSynthesisUtterance;
   if(!synth||!Ctor)throw Error('Speech not supported');
   // Explicit button taps may play even when the game sound effects are muted.
   synth.cancel();
   const text=getText(),utterance=new Ctor(text),token=++version;
   lastText=text;utterance.lang='en-US';utterance.rate=.82;utterance.pitch=1.02;utterance.volume=1;
   const voices=typeof synth.getVoices==='function'?synth.getVoices():[];
   const voice=voices.find(v=>v.localService&&v.lang.toLowerCase()==='en-us')||voices.find(v=>v.localService&&v.lang.toLowerCase().startsWith('en'));
   if(voice)utterance.voice=voice;
   current=utterance;label(true);
   const end=()=>{if(token!==version)return;current=null;label(false)};
   utterance.onend=end;
   utterance.onerror=e=>{if(token!==version)return;end();if(e?.error!=='canceled'&&e?.error!=='interrupted')message('Voice is unavailable. Please check your device’s speech settings.');};
   synth.speak(utterance);
  }catch{stop();message('Voice is unavailable. Please check your device’s speech settings.')}
 }
 button.addEventListener('click',read);label(false);refresh();
 return {stop,refresh,read};
}
// Only the current public Sudoku task is read; the solution is never accessed.
function sudokuText(hint){
 const instruction='Choose a number from one to four for the highlighted empty square. Use each number once in every row, column, and two by two box.';
 return /try again/i.test(hint)?'Try again! '+instruction:instruction;
}
window.IAMARAN_QUESTION_VOICE={create,sudokuText};
})();
