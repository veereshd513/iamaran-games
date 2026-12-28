const nums=[1,2,3,4],ids=Array.from({length:16},(_,i)=>i),solutions=[]
function peer(a,b){return (a>>2)==(b>>2)||a%4==b%4||(a&10)==(b&10)}
function build(a){
 if(a.length===16)return solutions.push(a)
 for(let n of nums)if(!a.some((v,i)=>v===n&&peer(i,a.length)))build([...a,n])
}
build([])
function puzzle(last){
 const s=solutions.filter(a=>a!==last&&String(a)!==String(last))
 const answer=s[Math.floor(Math.random()*s.length)],board=answer.slice()
 let order=ids.slice()
 while(order.length&&board.filter(Boolean).length>8){
 const i=order.splice(Math.floor(Math.random()*order.length),1)[0]
 board[i]=0
 if(solutions.some(a=>a!==answer&&board.every((v,j)=>!v||a[j]===v)))board[i]=answer[i]
 }
 return {answer,board,start:board.slice(),time:0,sel:board.indexOf(0)}
}
const $=id=>document.getElementById(id),pop=$('pop')
let g,ctx,muted=false,stars=0,best=0,at=0,incorrect=-1
let playerName='',key=''
function save(){if(!key)return;try{localStorage.setItem(key,JSON.stringify({g,muted,stars,best}))}catch{}}
function home(){
 tick();at=0;save();key='';g=null;pop.close()
 $('lobby').hidden=$('menu').hidden=false
 $('game').hidden=$('player').hidden=true
 $('nickname').value='';$('error').textContent=''
}
$('home').onclick=$('cancel').onclick=home
$('choose').onclick=()=>{
 $('menu').hidden=true;$('player').hidden=false;$('nickname').focus()
}
$('entry').onsubmit=e=>{
 e.preventDefault()
 playerName=$('nickname').value.trim().replace(/\s+/g,' ')
 if(!playerName){$('error').textContent='Please type a name.';$('nickname').focus();return}
 key='iamaran:sudoku:'+playerName.normalize().toLowerCase()
 let record
 try{record=JSON.parse(localStorage.getItem(key))}catch{}
 g=record?.g;stars=record?.stars||0;muted=record?.muted||false;best=record?.best||0
 incorrect=-1;$('who').textContent=playerName
 $('lobby').hidden=true;$('game').hidden=false
 $('hint').textContent='Tap a square, then pick a number.'
 if(g&&!g.done){draw();show('Welcome back, '+playerName+'!','Your puzzle is saved.','New game','Resume')}
 else{g=puzzle(g?.answer);play();fx(340,1050,.32)}
}
function fx(f,end,d=.16){
 if(muted)return
 try{ctx??=new (window.AudioContext||window.webkitAudioContext)();ctx.resume()
 const t=ctx.currentTime,o=ctx.createOscillator(),v=ctx.createGain()
 o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(end,t+d)
 v.gain.value=.075;v.gain.exponentialRampToValueAtTime(.0001,t+d)
 o.connect(v).connect(ctx.destination);o.start();o.stop(t+d)}catch{}
}
function fmt(t){return [Math.floor(t/60000),Math.floor(t/1000)%60].map(n=>String(n).padStart(2,'0')).join(':')}
function tick(){if(at){g.time+=performance.now()-at;at=performance.now()}$('clock').textContent=fmt(g.time)}
function show(title,msg,action='',resume='Resume'){
 tick();at=0;save()
 pop.querySelector('h2').textContent=title;pop.querySelector('p').textContent=msg
 $('next').hidden=!action;$('next').textContent=action;$('back').hidden=!resume;$('back').textContent=resume
 pop.showModal()
}
function win(){show('You did it, '+playerName+'!','Time '+fmt(g.time)+' • Best '+fmt(best),'Play again','')}
function draw(){
 $('score').textContent='★ '+stars
 $('sound').textContent=muted?'🔇':'🔊'
 $('grid').replaceChildren(...ids.map(i=>{
 const b=document.createElement('button'),v=g.board[i]
 b.textContent=v||(i===g.sel&&incorrect>0?incorrect:'')
 b.disabled=!!v;b.className=g.start[i]?'given':v?'right':g.sel===i?(incorrect>0?'wrong':'picked'):''
 b.setAttribute('aria-label','Row '+(1+(i>>2))+' column '+(1+i%4)+' '+(b.textContent||'empty'))
 b.onclick=()=>{g.sel=i;incorrect=-1;$('hint').textContent='Which number fits here?';draw()}
 return b
 }));tick();save()
}
function play(){pop.close();at=performance.now();draw()}
$('next').onclick=()=>{g=puzzle(g.answer);incorrect=-1;$('hint').textContent='Tap a square, then pick a number.';play();fx(340,1050,.32)}
$('back').onclick=play
pop.oncancel=e=>{e.preventDefault();if(!g.done)play()}
$('keys').onclick=e=>{
 if(e.target.tagName!=='BUTTON'||pop.open||g.done)return
 let n=Number(e.target.textContent)
 if(n!==g.answer[g.sel]){incorrect=n;$('hint').textContent='Try again! Pick another number.';fx(250,80,.3)}
 else{
 incorrect=-1;g.board[g.sel]=n;g.sel=g.board.indexOf(0)
 if(g.sel<0){tick();at=0;stars++;g.done=true;best=best?Math.min(best,g.time):g.time;fx(390,1900,.8);win()}
 else{fx(670,900);$('hint').textContent='Great job! Keep going.'}
 }
 draw()
}
$('pause').onclick=()=>{fx(460,290);show('Paused','Your timer has stopped.')}
$('fresh').onclick=()=>{fx(390,110,.45);show('New game?','This will end your current puzzle.','New game')}
$('help').onclick=()=>show('How to play','Use 1, 2, 3 and 4 once in each row, column and little 2 × 2 box. Tap a white square, then a number. Red means try again.','','Got it')
$('sound').onclick=()=>{muted=!muted;fx(550,880);draw()}
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{show('App view','On iPhone, open in Safari. Tap Share, then Add to Home Screen. Turn on Open as Web App if shown. Launch from the new icon.','','Got it')}}
document.addEventListener('visibilitychange',()=>{if(g&&document.hidden&&!pop.open)$('pause').onclick()})
window.onpagehide=()=>{tick();at=0;save()}
window.onpageshow=()=>{if(g&&!pop.open&&!at)play()}
setInterval(()=>{if(at){tick();save()}},500)
if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>$('statusLine').textContent='Ready for offline play').catch(()=>$('statusLine').textContent='Offline mode unavailable')
