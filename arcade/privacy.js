(()=>{
'use strict';
const button=document.getElementById('clear-data'),status=document.getElementById('clear-status');
button.onclick=()=>{
 if(!window.confirm('Clear all local iAmaran Games data, including saved Starry Sudoku puzzles and progress for every nickname on this browser? This cannot be undone.'))return;
 try{
  const keys=[];for(let i=0;i<localStorage.length;i++){const key=localStorage.key(i);if(key&&(key.startsWith('iamaran:arcade:')||key.startsWith('iamaran:sudoku:')))keys.push(key)}
  keys.forEach(key=>localStorage.removeItem(key));const tutorialKeys=[];for(let i=0;i<sessionStorage.length;i++){const k=sessionStorage.key(i);if(k?.startsWith('iamaran:tutorial-seen:')||k==='iamaran:arcade:profile')tutorialKeys.push(k)}tutorialKeys.forEach(k=>sessionStorage.removeItem(k));sessionStorage.removeItem('iamaran:recommended-age');sessionStorage.removeItem('iamaran:recommended-only');sessionStorage.removeItem('iamaran:gt-grade');
  status.textContent='Local iAmaran Games data cleared.'
 }catch{status.textContent='This browser could not clear all data. You can also remove this site’s data in your browser settings.'}
};
if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
})();
