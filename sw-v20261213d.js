/* Registro de Notas 5.° E — service worker v20261213d: primero la red, caché solo si no hay internet */
const C='registro5e-20261213d';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const ks=await caches.keys();
  await Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;
  e.respondWith((async()=>{
    try{
      const res=await fetch(r,{cache:'no-store'});
      if(res&&res.ok){const c=await caches.open(C);c.put(r,res.clone())}
      return res;
    }catch(err){
      const hit=await caches.match(r);
      if(hit)return hit;
      throw err;
    }
  })());
});
