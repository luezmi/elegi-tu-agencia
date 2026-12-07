self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>self.clients.claim());
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.mode==='navigate'||(r.destination==='document')){
    e.respondWith(fetch(r.url,{cache:'no-store',credentials:'same-origin'}).catch(()=>fetch(r)).catch(()=>caches.match(r)));
    return;
  }
  e.respondWith(fetch(r).catch(()=>caches.match(r)));
});
