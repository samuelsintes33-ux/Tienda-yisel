const C='micaja-0.9.11',F=["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "styles.css", "jspdf.umd.min.js", "base.js", "datos.js", "herramientas.js", "vistas.js", "app.js"];
self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))));
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('micaja-')&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim()));
self.onfetch=e=>{if(e.request.method=='GET'&&!e.request.url.includes('supabase.co'))e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))};
self.onmessage=e=>{if(e.data=='skip')skipWaiting()};