(()=>{
'use strict';
const $=id=>document.getElementById(id), catalog=window.IAMARAN_GAMES, makers=window.IAMARAN_MAKERS;
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
const write=(key,v)=>{try{localStorage.setItem(key,JSON.stringify(v))}catch{}};
const profiles=window.IAMARAN_PROFILE, progressKey='iamaran:arcade:progress:v2';
let profile=profiles.read(), records=Object.assign(Object.create(null),read(progressKey,{}));
const params=new URLSearchParams(location.search);
let game=catalog.find(g=>g.id===params.get('game')), run=null, paused=false, audio=null, last=performance.now(), frame=0, mode='';
let questionText='';
const questionReader=window.IAMARAN_QUESTION_VOICE.create($('read-question'),$('question-status'),{text:()=>questionText,canRead:()=>mode==='game'&&!!run&&!paused&&!run.done&&!run.locked&&!window.IAMARAN_GUIDE.isOpen()});
const fmt=ms=>[Math.floor(ms/60000),Math.floor(ms/1000)%60].map(n=>String(n).padStart(2,'0')).join(':');
const pname=()=>profiles.nameKey(profile.name);
function playSound(kind){
 if(profile.muted)return;
 try{audio??=new (window.AudioContext||window.webkitAudioContext)();audio.resume();const t=audio.currentTime,osc=audio.createOscillator(),gain=audio.createGain();const [a,b,d]=({good:[520,940,.14],bad:[340,160,.18],win:[420,1400,.5],start:[320,660,.2],pause:[500,320,.12],tap:[430,470,.055]})[kind]||[440,550,.1];osc.frequency.setValueAtTime(a,t);osc.frequency.exponentialRampToValueAtTime(b,t+d);gain.gain.setValueAtTime(.055,t);gain.gain.exponentialRampToValueAtTime(.001,t+d);osc.connect(gain).connect(audio.destination);osc.start(t);osc.stop(t+d)}catch{}
}
function speak(text){questionReader.stop();try{if(!('speechSynthesis'in window))return false;const u=new SpeechSynthesisUtterance(text);u.lang='en-US';u.rate=.8;window.speechSynthesis.cancel();window.speechSynthesis.speak(u);return true}catch{return false}}
function stopVoice(){questionReader.stop();try{window.speechSynthesis?.cancel()}catch{}}
function tone(name){$('sound').textContent=profile.muted?'🔇':'🔊';$('sound').setAttribute('aria-pressed',String(profile.muted))}
function update(){if(!run)return;$('score').textContent=run.score;$('time').textContent=fmt(run.elapsed);$('round').textContent=run.round+' / '+run.total}
function feedback(msg,cls=''){$('feedback').textContent=msg;$('feedback').className=cls}
function showOverlay(icon,title,text,resume='Resume',newText='New game'){$('overlayIcon').textContent=icon;$('overlayTitle').textContent=title;$('overlayText').textContent=text;$('resume').textContent=resume;$('resume').hidden=!resume;$('overlayNew').textContent=newText;$('overlay').hidden=false;$('board').inert=true;questionReader.refresh()}
function hideOverlay(){$('overlay').hidden=true;$('board').inert=false}
function saveProfile(){profile.difficulty=Number($('difficulty').value);profiles.settings(profile.name,{difficulty:profile.difficulty,muted:profile.muted})}
function showBest(){const p=records[pname()]?.[game.id];$('best').textContent=p?'Best '+p.bestScore+' ⭐ • '+p.sessions+' completed':'Play a round to earn stars'}
function finish(){
 if(!run||run.done)return;run.done=true;paused=true;run.tasks=[];run.frameFn=null;stopVoice();playSound('win');records=Object.assign(Object.create(null),read(progressKey,{}));const player=records[run.player]??=Object.create(null);const p=player[game.id]??={sessions:0,bestScore:0,bestTime:null,seconds:0,correct:0,attempts:0,history:[]};p.sessions++;p.bestScore=Math.max(p.bestScore,run.score);p.bestTime=p.bestTime==null?run.elapsed:Math.min(p.bestTime,run.elapsed);p.seconds+=Math.round(run.elapsed/1000);p.correct+=run.correct;p.attempts+=run.attempts;p.history??=[];p.history.push({date:new Date().toISOString(),seconds:Math.round(run.elapsed/1000),score:run.score,correct:run.correct,attempts:run.attempts,difficulty:run.d});p.history=p.history.slice(-365);write(progressKey,records);showBest();update();feedback('Wonderful work!','good');showOverlay('🏆','You did it!',run.score+' stars · '+fmt(run.elapsed)+' · '+(run.attempts?Math.round(run.correct/run.attempts*100):100)+'% accuracy'+(run.d<3&&run.attempts&&run.correct/run.attempts>=.9?' · Ready for the next difficulty?':''),'','Play again');$('pause').disabled=true
}
function newRound(){
 if(!run||run.done)return;stopVoice();questionText='';questionReader.refresh();run.tasks=[];run.frameFn=null;run.locked=false;const instance=run,$board=$('board');$board.replaceChildren();feedback('');update();
 const live=()=>run===instance&&!instance.done&&!paused&&!instance.locked;
 const ctx={
  root:$board,d:instance.d,round:instance.round,total:instance.total,
  prompt:(t,spoken=t)=>{$('prompt').textContent=t;questionText=spoken;questionReader.refresh()},
  note:(t,cls='')=>feedback(t,cls),
  good:(t='Great job!')=>{if(!live())return;instance.score++;instance.correct++;instance.attempts++;feedback(t,'good');playSound('good');update()},
  bad:(t='Try again. You can do it!')=>{if(!live())return;instance.attempts++;feedback(t,'bad');playSound('bad')},
  tap:()=>playSound('tap'),
  later:(ms,fn)=>{if(run===instance&&!instance.done)instance.tasks.push({when:instance.elapsed+ms,fn})},
  animate:fn=>instance.frameFn=fn,
  active:live,
  speak:t=>speak(t),
  stopVoice,
  next:(t='Nice work!')=>{if(!live())return;feedback(t,'good');instance.locked=true;questionReader.refresh();$board.inert=true;ctx.later(650,()=>{if(instance.round>=instance.total)finish();else{instance.round++;$board.inert=false;newRound()}})},
  complete:()=>{if(live())finish()}
 };
 try{makers[game.id].play(ctx)}catch(err){console.error(err);feedback('This game could not start. Tap New game to try again.','bad')}
}
function start(){
 stopVoice();saveProfile();hideOverlay();paused=false;$('pause').disabled=false;$('pause').textContent='Ⅱ Pause';const d=Number($('difficulty').value);const maker=makers[game.id];run={d,elapsed:0,round:1,total:typeof maker.rounds==='function'?maker.rounds(d):maker.rounds||5,score:0,correct:0,attempts:0,done:false,locked:false,tasks:[],frameFn:null,player:pname()};last=performance.now();showBest();playSound('start');newRound()
}
function pause(title='Paused',text='Take your time. Your timer has stopped.'){
 if(!run||run.done||paused)return;paused=true;stopVoice();playSound('pause');$('pause').textContent='▶ Resume';showOverlay('🌙',title,text)
}
function resume(){if(!run||run.done)return;hideOverlay();paused=false;last=performance.now();$('board').inert=run.locked;$('pause').textContent='Ⅱ Pause';questionReader.refresh();playSound('tap')}
function loop(now){const dt=Math.max(0,Math.min(100,now-last));last=now;if(run&&!paused&&!run.done){run.elapsed+=dt;const due=run.tasks.filter(t=>t.when<=run.elapsed);run.tasks=run.tasks.filter(t=>t.when>run.elapsed);for(const t of due){if(paused||run.done)break;try{t.fn()}catch(e){console.error(e)}}if(run.frameFn&&!paused&&!run.done)run.frameFn(dt,run.elapsed);update()}frame=requestAnimationFrame(loop)}
function renderProgress(){
 records=Object.assign(Object.create(null),read(progressKey,{}));
 if(run&&!run.done)pause();mode='progress';questionReader.refresh();$('gameView').hidden=true;$('progressView').hidden=false;const panel=$('progressView');panel.replaceChildren();const h=document.createElement('div');h.className='progress-panel';panel.append(h);const heading=document.createElement('h1');heading.textContent='My progress';h.append(heading);
 const playerBar=document.createElement('div');playerBar.className='active-game-player';const playerLabel=document.createElement('span');playerLabel.textContent='Playing as '+profile.name;const change=document.createElement('a');change.href='../index.html#change-player';change.textContent='Change player';playerBar.append(playerLabel,change);h.append(playerBar);const contents=document.createElement('div');
 const filters=document.createElement('div');filters.className='choices';filters.style.marginTop='14px';let days=0;[ ['All time',0],['Today',1],['7 days',7],['30 days',30] ].forEach(([label,n])=>{const b=document.createElement('button');b.textContent=label;b.onclick=()=>{days=n;draw()};filters.append(b)});h.append(filters,contents);
 function draw(){const data=records[pname()]||{};const get=p=>!days?(p?.history||[]):(p?.history||[]).filter(e=>new Date(e.date)>=(days===1?new Date(new Date().setHours(0,0,0,0)):new Date(Date.now()-days*86400000)));let summary={played:0,stars:0,seconds:0};const rows=[];for(const g of catalog){const p=data[g.id];const hist=get(p);const count=days?hist.length:p?.sessions||0;const score=days?Math.max(0,...hist.map(x=>x.score)):p?.bestScore||0;const seconds=days?hist.reduce((n,x)=>n+x.seconds,0):p?.seconds||0;summary.played+=count;summary.stars+=score;summary.seconds+=seconds;rows.push([g,count,score,seconds])}contents.innerHTML='<div class="summary-grid"><div><b>'+summary.played+'</b>Sessions</div><div><b>'+summary.stars+'</b>Best stars</div><div><b>'+Math.round(summary.seconds/60)+'</b>Minutes</div></div>';rows.forEach(([g,n,s,t])=>{const row=document.createElement('a');row.className='progress-row';row.href='?game='+g.id;const a=document.createElement('span');a.textContent=g.icon+' '+g.name;const b=document.createElement('small');b.textContent=n?n+' played · '+s+' ⭐':'Not played yet';row.append(a,b);contents.append(row)});const sudoku=read('iamaran:sudoku:'+pname(),null);const sudokuRow=document.createElement('div');sudokuRow.className='progress-row';const sl=document.createElement('span');sl.textContent='🧩 Starry Sudoku';const sr=document.createElement('small');sr.textContent=(sudoku?Math.max(0,Number(sudoku.stars)||0)+' ⭐ · All-time':'Not played yet');sudokuRow.append(sl,sr);contents.append(sudokuRow);const p=document.createElement('p');p.className='subnote';p.textContent='Progress is private to this browser. The summaries above cover arcade sessions; Sudoku stars are shown separately as an all-time total.';contents.append(p)}
 draw()
}
function route(){if(location.hash==='#progress'||!game){renderProgress();return}mode='game';$('progressView').hidden=true;$('gameView').hidden=false;if(!run)start();questionReader.refresh()}
$('active-game-name').textContent=profile.name;const suggestedLevel=params.get('level');$('difficulty').value=game&&/^[0-3]$/.test(suggestedLevel||'')?suggestedLevel:String([0,1,2,3].includes(profile.difficulty)?profile.difficulty:0);tone();
$('sound').onclick=()=>{profile.muted=!profile.muted;profiles.settings(profile.name,{muted:profile.muted});tone();if(!profile.muted)playSound('tap');else stopVoice()};
$('pause').onclick=()=>paused?resume():pause();$('resume').onclick=resume;$('overlayNew').onclick=start;$('reset').onclick=()=>{if(run&&!run.done&&!paused){pause('New game?','You can resume or start a fresh challenge.')}else if(run&&!run.done&&paused){showOverlay('↻','New game?','Resume or start a fresh challenge.')}else start()};
function guideHooks(){
 const shouldResume=!!run&&!run.done&&!paused;
 return {before:()=>{if(shouldResume)pause('Learning time','Your game is paused while you learn.')},after:()=>{if(shouldResume&&!document.hidden&&mode==='game')resume()}};
}
function openGuide(which){if(game)window.IAMARAN_GUIDE.open(game.id,which,guideHooks())}
$('help').onclick=()=>openGuide('instructions');$('demo').onclick=()=>openGuide('demo');
$('difficulty').onchange=start;
$('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else throw 0}catch{pause('Full screen on iPhone','In Safari, tap Share, then Add to Home Screen. Open the app from its new icon.')}};
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});window.addEventListener('pagehide',()=>{stopVoice();cancelAnimationFrame(frame)});window.addEventListener('pageshow',e=>{if(e.persisted&&profiles.nameKey(profiles.read().name)!==pname()){location.reload();return}cancelAnimationFrame(frame);last=performance.now();frame=requestAnimationFrame(loop)});window.addEventListener('hashchange',route);
if(game){document.title=game.name+' · iAmaran Games';$('gameIcon').textContent=game.icon;$('category').textContent=game.category+' · Ages '+game.ageFrom+'+';$('title').textContent=game.name;$('description').textContent=game.description}else if(!location.hash)history.replaceState(null,'','#progress');
route();if(game&&mode==='game')window.IAMARAN_GUIDE.offerOnce(game.id,guideHooks());frame=requestAnimationFrame(loop);
if('serviceWorker'in navigator)navigator.serviceWorker.register('../sw.js').catch(()=>{});
})();
