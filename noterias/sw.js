const C='noterias-v1';const F=['./','index.html','privacidad.html','manifest.webmanifest','favicon.svg','icons/icon-192.png','icons/icon-512.png','assets/index-BqPfGp8j.js','assets/index-z0JPBP5v.css'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
if(r.mode==='navigate'){e.respondWith(fetch(r).then(n=>{const cp=n.clone();caches.open(C).then(c=>c.put(r,cp));return n;}).catch(()=>caches.match(r).then(x=>x||caches.match('./'))));return;}
e.respondWith(caches.match(r).then(x=>x||fetch(r).then(n=>{if(n.ok){const cp=n.clone();caches.open(C).then(c=>c.put(r,cp));}return n;})));});
