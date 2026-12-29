// iAmaran Games v2.7: preserve Sudoku assets and cache all new arcade files.
const cacheName='iamaran-games-v2.7';
const assets=['./','index.html','game.js','star.svg','icon180.png','icon192.png','icon512.png','app.webmanifest','arcade/lobby.css','arcade/lobby.js','arcade/catalog.js','arcade/play.html','arcade/play.css','arcade/play.js','arcade/games.js','privacy.html','arcade/privacy.js','arcade/tutorial.css','arcade/tutorial-data.js','arcade/tutorial.js','arcade/sudoku-guide.js','arcade/profile.js','arcade/question-voice.js','arcade/question-voice.css','arcade/navigation.css','arcade/gt.css','arcade/gt-games.js','arcade/gt-tutorials.js','arcade/brand.css'];
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(assets)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const key of await caches.keys())if(key!==cacheName&&(key.startsWith('starry-v')||key.startsWith('iamaran-games-v')))await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 // All game variants share one cached HTML document; query strings select game locally.
 const normalized=new URL(u);if(normalized.pathname.endsWith('/arcade/play.html'))normalized.search='';
 e.respondWith((async()=>{const cache=await caches.open(cacheName);const cached=await cache.match(normalized.href);if(cached)return cached;try{return await fetch(e.request)}catch(err){if(e.request.mode==='navigate')return (await cache.match(new URL('index.html',self.registration.scope).href))||Response.error();return Response.error()}})());
});
