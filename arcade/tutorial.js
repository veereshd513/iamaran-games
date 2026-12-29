(()=>{
'use strict';
const data=window.IAMARAN_TUTORIALS;
let current=null,idx=0,mode='instructions',auto=false,timer=0,narration=true,voiceVersion=0,speaking=false,onExit=null,trigger=null,opened=false;
const seen=new Set();
const modal=document.createElement('dialog');modal.id='iamaran-tutorial';modal.setAttribute('aria-labelledby','tutorial-title');modal.setAttribute('aria-describedby','tutorial-subtitle');
modal.innerHTML=`<div class="tutorial-head"><div><p class="tutorial-eyebrow">Learn to play</p><h2 id="tutorial-title"></h2><p id="tutorial-subtitle">Let's learn together, one step at a time.</p></div><button type="button" id="tutorial-close" aria-label="Close tutorial">✕</button></div>
<div class="tutorial-switch" role="group" aria-label="Tutorial type"><button type="button" id="tutorial-instructions">🔊 Instructions</button><button type="button" id="tutorial-demo">▶ Watch demo</button></div>
<section id="tutorial-reading"><ol id="tutorial-steps"></ol><button type="button" id="tutorial-listen" class="tutorial-listen">🔊 Listen to instructions</button></section>
<section id="tutorial-watching" hidden><div class="tutorial-stepbar"><span id="tutorial-step"></span><span id="tutorial-dots"></span></div><div class="tutorial-visual" id="tutorial-visual" aria-hidden="true"></div><p id="tutorial-caption" aria-live="polite"></p><div class="tutorial-nav"><button type="button" id="tutorial-prev">‹ Back</button><button type="button" id="tutorial-autoplay">Pause demo</button><button type="button" id="tutorial-next">Next ›</button></div><div class="tutorial-audio-row"><button type="button" id="tutorial-speak-step">🔊 Hear this step</button><button type="button" id="tutorial-narration" aria-pressed="true">Voice on</button></div></section>
<p id="tutorial-voice-status" role="status"></p><div class="tutorial-bottom"><button type="button" id="tutorial-play" class="tutorial-primary">Play game →</button><small class="product-credit">A product from iAmaran LLC</small></div>`;
document.body.append(modal);
const q=id=>modal.querySelector('#tutorial-'+id);
function clearTimer(){if(timer){clearTimeout(timer);timer=0}}
function stopSpeech(){voiceVersion++;speaking=false;try{window.speechSynthesis?.cancel()}catch{}q('listen').textContent='🔊 Listen to instructions';q('speak-step').textContent='🔊 Hear this step'}
function say(text){
 stopSpeech();q('voice-status').textContent='';
 try{
  if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)throw Error('Speech unavailable');
  const token=voiceVersion,utterance=new SpeechSynthesisUtterance(text);
  utterance.lang='en-US';utterance.rate=.83;utterance.pitch=1.04;utterance.volume=1;
  const voice=window.speechSynthesis.getVoices().find(v=>v.localService&&v.lang.toLowerCase()==='en-us');
  if(voice)utterance.voice=voice;
  speaking=true;q('listen').textContent='■ Stop voice';q('speak-step').textContent='■ Stop voice';
  const end=()=>{if(token!==voiceVersion)return;speaking=false;q('listen').textContent='🔊 Listen to instructions';q('speak-step').textContent='🔊 Hear this step'};
  utterance.onend=end;utterance.onerror=()=>{if(token!==voiceVersion)return;end();q('voice-status').textContent='Voice is unavailable on this device. You can read the instructions on screen.'};
  window.speechSynthesis.speak(utterance);
 }catch{speaking=false;q('voice-status').textContent='Voice is unavailable on this device. You can read the instructions on screen.'}
}
const instructionsText=()=>current.name+'. '+current.steps.map((s,i)=>'Step '+(i+1)+'. '+s).join(' ');
function updateAutoplay(){q('autoplay').textContent=auto?'Ⅱ Pause demo':idx===current.frames.length-1?'↻ Replay demo':'▶ Play demo';q('narration').textContent=narration?'Voice on':'Voice off';q('narration').setAttribute('aria-pressed',String(narration))}
function schedule(){clearTimer();if(!auto||mode!=='demo'||!opened)return;if(idx>=current.frames.length-1){auto=false;updateAutoplay();return}const text=current.frames[idx].text,delay=Math.max(4200,Math.min(12500,text.length*95+800));timer=setTimeout(()=>{timer=0;if(opened&&auto&&mode==='demo'){idx++;showFrame(true)}},delay)}
function showFrame(read=false){
 stopSpeech();q('voice-status').textContent='';const f=current.frames[idx];q('step').textContent='Step '+(idx+1)+' of '+current.frames.length;
 q('dots').replaceChildren(...current.frames.map((_,i)=>{const b=document.createElement('span');b.className=i===idx?'current':'';return b}));
 q('visual').innerHTML=f.visual;q('caption').textContent=f.text;
 q('prev').disabled=idx===0;q('next').disabled=idx===current.frames.length-1;
 if(read&&narration)say(f.text);schedule();updateAutoplay()
}
function setMode(next,play=false,read=false){
 clearTimer();stopSpeech();q('voice-status').textContent='';mode=next;auto=next==='demo'&&play;
 q('instructions').setAttribute('aria-pressed',String(mode==='instructions'));q('demo').setAttribute('aria-pressed',String(mode==='demo'));
 q('reading').hidden=mode!=='instructions';q('watching').hidden=mode!=='demo';
 if(mode==='demo'){idx=0;showFrame(read)}else if(read)say(instructionsText());
}
function open(id,which='instructions',hooks={}){
 if(opened||!data?.[id])return false;
 current=data[id];idx=0;narration=true;trigger=document.activeElement;onExit=hooks.after||null;
 hooks.before?.();
 q('title').textContent=current.name;
 q('steps').replaceChildren(...current.steps.map(text=>{const li=document.createElement('li');li.textContent=text;return li}));
 opened=true;
 if(typeof modal.showModal==='function')modal.showModal();else{modal.setAttribute('open','');modal.classList.add('tutorial-fallback')}
 setMode(which==='demo'?'demo':'instructions',which==='demo',which!=='intro');
 q('play').focus();
 return true;
}
function finish(){
 if(!opened)return;opened=false;clearTimer();stopSpeech();auto=false;
 if(modal.open&&typeof modal.close==='function')modal.close();else modal.removeAttribute('open');
 const fn=onExit;onExit=null;fn?.();
 if(trigger?.isConnected&&!document.hidden)try{trigger.focus()}catch{}
 trigger=null;
}
function offerOnce(id,hooks={}){
 let previous=false;try{previous=sessionStorage.getItem('iamaran:tutorial-seen:'+id)==='1'}catch{}
 if(previous||seen.has(id)||opened)return false;
 if(!open(id,'intro',hooks))return false;seen.add(id);try{sessionStorage.setItem('iamaran:tutorial-seen:'+id,'1')}catch{}return true;
}
q('instructions').onclick=()=>setMode('instructions',false,true);
q('demo').onclick=()=>setMode('demo',true,true);
q('listen').onclick=()=>speaking?stopSpeech():say(instructionsText());
q('speak-step').onclick=()=>speaking?stopSpeech():say(current.frames[idx].text);
q('narration').onclick=()=>{narration=!narration;if(!narration)stopSpeech();else say(current.frames[idx].text);updateAutoplay()};
q('prev').onclick=()=>{if(idx>0){auto=false;idx--;showFrame(true)}};
q('next').onclick=()=>{if(idx<current.frames.length-1){auto=false;idx++;showFrame(true)}};
q('autoplay').onclick=()=>{if(auto){auto=false;clearTimer();stopSpeech();updateAutoplay()}else{if(idx===current.frames.length-1)idx=0;auto=true;showFrame(true)}};
q('close').onclick=q('play').onclick=finish;
modal.addEventListener('cancel',e=>{e.preventDefault();finish()});
modal.addEventListener('close',()=>{if(opened&&!modal.open)finish()});
document.addEventListener('visibilitychange',()=>{if(opened&&document.hidden){auto=false;clearTimer();stopSpeech();if(mode==='demo')updateAutoplay()}});
window.addEventListener('pagehide',()=>{clearTimer();stopSpeech()});
window.IAMARAN_GUIDE={open,offerOnce,isOpen:()=>opened};
})();
