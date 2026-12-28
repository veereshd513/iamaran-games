const cacheName='starry-v2';
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./','index.html','game.js','star.svg','icon180.png','icon192.png','icon512.png','app.webmanifest'])).then(()=>self.skipWaiting()));
self.onactivate=e=>e.waitUntil(caches.delete('starry-v1').then(()=>self.clients.claim()));
self.onfetch=e=>{
 let u=new URL(e.request.url);
 if(e.request.method!='GET'||u.origin!=location.origin)return;
 e.respondWith(caches.open(cacheName).then(async c=>(await c.match(e.request))||fetch(e.request)))
}
