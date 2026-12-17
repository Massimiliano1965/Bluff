var N="bluff-v10",F=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","icon-maskable-512.png","joker-1.webp","joker-2.webp","joker-3.webp","joker-4.webp","joker-5.webp","joker-6.webp","joker-7.webp","joker-firma.webp"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(N).then(function(c){return c.addAll(F)}));self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==N}).map(function(x){return caches.delete(x)}))}))});
self.addEventListener("fetch",function(e){e.respondWith(fetch(e.request).then(function(r){var c=r.clone();caches.open(N).then(function(h){h.put(e.request,c)});return r}).catch(function(){return caches.match(e.request)}))});
