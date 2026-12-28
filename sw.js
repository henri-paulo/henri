self.addEventListener('fetch',e=>{e.respondWith(fetch(e.request).catch(()=>caches.match('index.html')))});
self.addEventListener('install',e=>{e.waitUntil(caches.open('henri-v1').then(c=>c.addAll(['index.html','manifest.json','icon.svg'])))});
