const C='shop-v11',FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png','icon-maskable.png','panda.mp4','pizza.mp4','leave.mp4','burger.mp4','fries.mp4','hotdog.mp4','salad.mp4','juice.mp4','tea.mp4','coffee.mp4','chicken.mp4'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||e.request.headers.has('range'))return;
 e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
