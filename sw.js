const CACHE='goldy-photo-20261209-1323-icon';
const SHELL=['./','./index.html','./album.css?v=20261209-0732','./album.js?v=20261209-0732','./manifest.webmanifest?v=20261209-1323','./goldy-album-icon-4e09b74fb5-180.png','./goldy-album-icon-4e09b74fb5-192.png','./goldy-album-icon-4e09b74fb5-512.png'];
const scope=new URL(self.registration.scope);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('goldy-photo-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;e.respondWith(fetch(e.request).catch(async()=>{const cache=await caches.open(CACHE);return (await cache.match(e.request))||(e.request.mode==='navigate'&&await cache.match('./index.html'))||Response.error()}))});
