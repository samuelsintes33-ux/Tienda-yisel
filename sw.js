const C='micaja-0.8.1',F=['./','index.html','manifest.json','icon-192.png','icon-512.png','https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'];
self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))));
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('micaja-')&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim()));
self.onfetch=e=>{if(e.request.method=='GET'&&!e.request.url.includes('supabase.co'))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))};
self.onmessage=e=>{if(e.data=='skip')skipWaiting()};