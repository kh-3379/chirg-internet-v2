const cache='chirg-shell-230',root=new URL('./',self.location.href).href;
self.addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.add(root)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 if(e.request.mode==='navigate'&&[root,root+'index.html'].includes(e.request.url.split(/[?#]/)[0]))
 e.respondWith(fetch(e.request,{signal:AbortSignal.timeout(4000)}).then(r=>{if(!r.ok)throw Error();return r}).catch(()=>caches.match(root)))
})
