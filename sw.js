self.addEventListener("install",e=>{e.waitUntil(caches.open("zr").then(c=>c.add("./")));self.skipWaiting()});
self.addEventListener("fetch",e=>{e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open("zr").then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("./"))))});
