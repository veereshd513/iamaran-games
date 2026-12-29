// Adapter only: the original Sudoku implementation (game.js) is not edited.
(()=>{
'use strict';
const by=id=>document.getElementById(id),help=by('help'),pop=by('pop'),panel=by('game');
// The original pagehide handler requires a live Sudoku board.
const originalPageHide=window.onpagehide;window.onpagehide=e=>{if(!panel.hidden&&originalPageHide)originalPageHide(e)};
function hooks(){
 let resumeWasNeeded=false;
 return {before:()=>{
  if(!panel.hidden&&!pop.open){by('pause').click();resumeWasNeeded=pop.open}
 },after:()=>{if(resumeWasNeeded&&!document.hidden&&!panel.hidden&&pop.open&&!by('back').hidden)by('back').click()}};
}
help.textContent='🔊 Help';help.setAttribute('aria-label','Listen to Sudoku instructions');help.onclick=()=>window.IAMARAN_GUIDE.open('sudoku','instructions',hooks());
const demo=document.createElement('button');demo.type='button';demo.id='sudoku-demo';demo.textContent='▶ Demo';demo.setAttribute('aria-label','Watch Sudoku demonstration');demo.onclick=()=>window.IAMARAN_GUIDE.open('sudoku','demo',hooks());
help.after(demo);
// The first-time guide appears only on a new puzzle; a saved puzzle's original
// welcome-back dialog retains priority. No puzzle state is altered by the guide.
by('entry').addEventListener('submit',()=>queueMicrotask(()=>{
 if(!panel.hidden&&!pop.open)window.IAMARAN_GUIDE.offerOnce('sudoku',hooks())
}));
})();
