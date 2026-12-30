(()=>{
'use strict';
const games=window.IAMARAN_GAMES, ageGroups=window.IAMARAN_AGE_GROUPS, sudokuInfo=window.IAMARAN_SUDOKU;
const menu=document.getElementById('menu'), original=document.getElementById('choose'), profiles=window.IAMARAN_PROFILE;
const gtCategory=window.IAMARAN_GT_CATEGORY,gtGrades=window.IAMARAN_GT_GRADES,totalGames=games.length+1;
const categories=['All games','Logic & Brain',gtCategory,'Focus & Concentration','Mathematics','English & Language','Creativity & Technology'];
const root=document.createElement('section');root.id='arcade-menu';
root.innerHTML=`<div class="arcade-intro"><div><h2>Play, learn &amp; challenge yourself.</h2><p>${totalGames} games for kids, teens and adults · Ages 4+</p></div><div class="arcade-mascot" aria-hidden="true">🌈</div></div>
<section id="player-choice" class="player-choice">
<div id="active-player" class="active-player" hidden><div class="profile-avatar" aria-hidden="true">👋</div><div class="profile-info"><span>Playing as</span><strong id="active-player-name"></strong></div><button type="button" id="change-player">Change player</button></div>
<div id="profile-entry"><h3>Who’s playing?</h3><p>Enter a nickname once to play all ${totalGames} games, or play as Guest.</p>
<form id="profile-form"><label for="profile-nickname">Nickname</label><input id="profile-nickname" name="nickname" maxlength="20" autocomplete="off" spellcheck="false" list="previous-players" placeholder="Your nickname"><datalist id="previous-players"></datalist>
<div class="profile-buttons"><button class="profile-primary" type="submit">Start playing →</button><button type="button" id="profile-guest">Play as Guest</button></div></form><p class="profile-note">Use a nickname, not a real name. Progress stays in this browser.</p></div><p id="profile-status" role="status" hidden></p>
</section>
<div id="arcade-content" hidden><div class="age-guide"><div class="age-guide-head"><div><h3>Find your challenge</h3><p>Choose an age group to see recommended games and a starting difficulty.</p></div><label for="arcade-age">Age group<select id="arcade-age"></select></label></div><p class="age-tip" id="age-tip"></p><p class="age-availability" id="age-available"></p><label class="recommend-toggle"><input id="recommended-only" type="checkbox"> Show recommended games only</label></div>
<a class="arcade-daily" id="arcade-daily"><span>🎯 <strong>Daily game</strong></span><span id="arcade-daily-name"></span><span class="cta arcade-play" aria-hidden="true">Play</span></a>
<div class="arcade-toolbar"><label for="arcade-filter">Find a game</label><input id="arcade-filter" type="search" placeholder="Search ${totalGames} games" autocomplete="off"><button type="button" id="arcade-progress">⭐ Progress</button><button type="button" id="arcade-share">↗ Share</button></div>
<p id="share-status" role="status" hidden></p><div class="arcade-tabs" role="group" aria-label="Game categories"></div><section id="gt-grade-guide" class="gt-grade-guide" hidden><div><strong>GT practice by grade</strong><p id="gt-grade-tip"></p></div><label for="gt-grade">Grade level<select id="gt-grade"></select></label></section><div class="arcade-results"><p id="arcade-result-count" role="status" aria-live="polite"></p><button type="button" id="arcade-clear-filters" hidden>Show all games</button></div><div id="arcade-list"></div><p id="arcade-empty" hidden>No matching games. Change your age or grade, clear your search, or show all games.</p></div>
<div class="arcade-foot">No ads · No account required · No public leaderboard<br><a href="privacy.html">Privacy &amp; local data</a> · Ages are a guide, not an age restriction. · v2.7<small class="product-credit">A product from iAmaran LLC</small></div>`;
menu.append(root);
const gradeSelect=root.querySelector('#gt-grade'),gradeGuide=root.querySelector('#gt-grade-guide'),gradeTip=root.querySelector('#gt-grade-tip');
for(const grade of gtGrades){const opt=document.createElement('option');opt.value=grade.id;opt.textContent=grade.label;gradeSelect.append(opt)}
try{const pref=sessionStorage.getItem('iamaran:gt-grade');if(gtGrades.some(g=>g.id===pref))gradeSelect.value=pref}catch{}
const selectedGrade=()=>gtGrades.find(g=>g.id===gradeSelect.value)||gtGrades[0];
const ageSelect=root.querySelector('#arcade-age'),ageTip=root.querySelector('#age-tip'),recommended=root.querySelector('#recommended-only');
for(const band of ageGroups){const opt=document.createElement('option');opt.value=band.id;opt.textContent=band.label;ageSelect.append(opt)}
try{const pref=sessionStorage.getItem('iamaran:recommended-age');if(ageGroups.some(g=>g.id===pref))ageSelect.value=pref}catch{}
const selected=()=>ageGroups.find(g=>g.id===ageSelect.value)||ageGroups[0];
// An age choice filters automatically. The only manual override is remembered
// in this tab so returning from a game preserves the player's browsing choice.
recommended.checked=selected().id!=='all';
try{if(sessionStorage.getItem('iamaran:recommended-only')==='0')recommended.checked=false}catch{}
function saveAgeFilter(){try{sessionStorage.setItem('iamaran:recommended-age',selected().id);sessionStorage.setItem('iamaran:recommended-only',recommended.checked?'1':'0')}catch{}}

const isRecommended=g=>selected().id==='all'||g.recommendedGroups.includes(selected().id);
const href=g=>{const base='arcade/play.html?game='+encodeURIComponent(g.id),gradeLevel=filter===gtCategory&&g.category===gtCategory?selectedGrade().level:null,level=gradeLevel===null?selected().level:gradeLevel;return level===null?base:base+'&level='+level};
let filter='All games';const tab=root.querySelector('.arcade-tabs'),list=root.querySelector('#arcade-list'),search=root.querySelector('#arcade-filter');
menu.querySelector(':scope > h2').hidden=true;
for(const category of categories){const b=document.createElement('button');b.type='button';b.textContent=category;b.onclick=()=>{filter=category;render()};tab.append(b)}
const originalWrap=document.createElement('div');originalWrap.className='arcade-original';originalWrap.append(original);
const originalAge=document.createElement('span');originalAge.className='age-badge';originalAge.textContent='Ages 6+ · Fixed 4 × 4';original.querySelector('.caption > span').append(originalAge);
const cards=new Map(games.map(g=>{
 const a=document.createElement('a');a.className='arcade-card tone-'+g.tone;a.setAttribute('aria-label','Play '+g.name);
 a.innerHTML='<span class="arcade-icon" aria-hidden="true">'+g.icon+'</span><span class="arcade-info"><strong>'+g.name+'</strong><small>'+g.description+'</small><span class="age-badge">Ages '+g.ageFrom+'+</span></span><span class="cta arcade-play" aria-hidden="true">Play</span>';
 return[g.id,a]
}));
const now=new Date(),day=Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000);
function render(){
 const q=search.value.toLowerCase().trim(),band=selected(),filterRecommended=band.id!=='all'&&recommended.checked;
 const grade=selectedGrade(),inGT=filter===gtCategory;gradeGuide.hidden=!inGT;gradeTip.textContent=grade.tip+' These are practice suggestions, not placement scores.';
 ageTip.textContent=band.tip+(band.id==='all'?'':' Turn off the filter to see games outside this recommendation.');
 recommended.disabled=band.id==='all';if(recommended.disabled)recommended.checked=false;
 const ageCount=games.filter(isRecommended).length+(isRecommended(sudokuInfo)?1:0);
 root.querySelector('#age-available').textContent=band.id==='all'?totalGames+' games available':ageCount+' games recommended for '+band.label;
 // Apply age, category, search and GT grade together; count only unique game
 // cards (the Daily Game is a shortcut, not another game).
 const visibleGames=games.filter(g=>(filter==='All games'||g.category===filter)&&(g.name+' '+g.description).toLowerCase().includes(q)&&(!filterRecommended||isRecommended(g))&&(!inGT||grade.rank===null||g.gtMinGrade<=grade.rank));
 const showSudoku=(filter==='All games'||filter==='Logic & Brain')&&'starry sudoku 4 × 4 puzzle'.includes(q)&&(!filterRecommended||isRecommended(sudokuInfo));
 const dailyLink=root.querySelector('#arcade-daily'),daily=visibleGames.length?visibleGames[day%visibleGames.length]:null;dailyLink.hidden=!daily;
 if(daily){dailyLink.href=href(daily);root.querySelector('#arcade-daily-name').textContent=daily.name}
 for(const g of games){const a=cards.get(g.id);a.href=href(g);const badge=a.querySelector('.age-badge');badge.textContent='Ages '+g.ageFrom+'+'+(g.gtGradeLabel?' · '+g.gtGradeLabel:'')+(band.id!=='all'&&isRecommended(g)?' · Recommended':'');badge.classList.toggle('recommended',band.id!=='all'&&isRecommended(g))}
 originalAge.textContent='Ages 6+ · Fixed 4 × 4'+(band.id!=='all'&&isRecommended(sudokuInfo)?' · Recommended':'');
 originalAge.classList.toggle('recommended',band.id!=='all'&&isRecommended(sudokuInfo));
 const count=visibleGames.length+(showSudoku?1:0);
 tab.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(categories[i]===filter)));list.replaceChildren();
 for(const cat of categories.slice(1)){
  const visible=visibleGames.filter(g=>g.category===cat),sudoku=showSudoku&&cat==='Logic & Brain';
  if(!visible.length&&!sudoku)continue;
  const group=document.createElement('section');group.className='arcade-group';const h=document.createElement('h3');h.textContent=cat;group.append(h);const grid=document.createElement('div');grid.className='arcade-grid';
  if(sudoku)grid.append(originalWrap);visible.forEach(g=>grid.append(cards.get(g.id)));group.append(grid);list.append(group)
 }
 root.querySelector('#arcade-result-count').textContent='Showing '+count+' of '+totalGames+' games';
 root.querySelector('#arcade-clear-filters').hidden=band.id==='all'&&filter==='All games'&&!q;
 root.querySelector('#arcade-empty').hidden=!!count;
}
ageSelect.onchange=()=>{recommended.checked=selected().id!=='all';saveAgeFilter();render()};
gradeSelect.onchange=()=>{try{sessionStorage.setItem('iamaran:gt-grade',gradeSelect.value)}catch{}render()};
recommended.onchange=()=>{saveAgeFilter();render()};search.addEventListener('input',render);
root.querySelector('#arcade-clear-filters').onclick=()=>{
 filter='All games';ageSelect.value='all';recommended.checked=false;gradeSelect.value='all';search.value='';
 saveAgeFilter();try{sessionStorage.setItem('iamaran:gt-grade','all')}catch{}render();
};
root.querySelector('#arcade-progress').onclick=()=>location.href='arcade/play.html#progress';
root.querySelector('#arcade-share').onclick=async()=>{
 const url=new URL('./',location.href).href, status=root.querySelector('#share-status');status.hidden=false;
 try{if(navigator.share){await navigator.share({title:'iAmaran Games',text:totalGames+' family-friendly games for all ages 4+.',url});status.textContent='Share options opened.';return}}catch(err){if(err?.name==='AbortError'){status.hidden=true;return}}
 try{await navigator.clipboard.writeText(url);status.textContent='Game link copied. Share it with anyone.'}catch{status.textContent='Copy this link: '+url}
};
// Central nickname selection; the legacy Sudoku form is submitted silently
// using the chosen nickname so its original per-player save behavior stays intact.
const entry=document.getElementById('entry'),nickname=document.getElementById('nickname');
const content=root.querySelector('#arcade-content'),editor=root.querySelector('#profile-entry'),active=root.querySelector('#active-player'),profileInput=root.querySelector('#profile-nickname'),profileStatus=root.querySelector('#profile-status');
let editing=location.hash==='#change-player'||!profiles.read().selected;
function showProfile(focus=false){
 const profile=profiles.read(),choosing=editing||!profile.selected;
 editor.hidden=!choosing;active.hidden=choosing;content.hidden=choosing;
 root.querySelector('#active-player-name').textContent=profile.name;
 if(choosing){profileInput.value=profile.name==='Guest'?'':profile.name;const datalist=root.querySelector('#previous-players');datalist.replaceChildren(...profiles.previousNames().map(name=>{const opt=document.createElement('option');opt.value=name;return opt}));if(focus)profileInput.focus()}
}
function chooseProfile(value){
 const result=profiles.select(value);editing=false;profileStatus.hidden=result.saved;profileStatus.textContent=result.saved?'':'This browser could not save your nickname across pages. Other games may open as Guest.';
 if(location.hash==='#change-player')history.replaceState(null,'',location.pathname+location.search);
 showProfile();render();
}
root.querySelector('#profile-form').onsubmit=e=>{e.preventDefault();chooseProfile(profileInput.value)};
root.querySelector('#profile-guest').onclick=()=>chooseProfile('Guest');
root.querySelector('#change-player').onclick=()=>{editing=true;showProfile(true)};
original.onclick=()=>{
 const profile=profiles.read();if(!profile.selected){editing=true;showProfile(true);return}
 nickname.value=profile.name;
 if(entry.requestSubmit)entry.requestSubmit();else entry.querySelector('button:not([type]),button[type="submit"]').click()
};
document.getElementById('cancel').onclick=()=>{document.getElementById('player').hidden=true;menu.hidden=false;nickname.value='';document.getElementById('error').textContent='';editing=true;showProfile(true)};
const sudokuHome=document.getElementById('home'),originalHome=sudokuHome.onclick;sudokuHome.onclick=e=>{originalHome.call(sudokuHome,e);showProfile()};
window.addEventListener('pageshow',()=>{if(!menu.hidden&&!document.getElementById('lobby').hidden)showProfile()});
window.addEventListener('storage',e=>{if(e.key===profiles.storageKey&&!menu.hidden&&!document.getElementById('lobby').hidden)showProfile()});
showProfile();render()
})();
