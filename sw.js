/* Service worker v2: siempre intenta la red primero (así nunca queda una versión vieja). */
const V='fichas-5e-v2-20261219';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys()) if(k!==V) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin) return;
  e.respondWith((async()=>{
    try{
      const res=await fetch(r,{cache:'no-store'});
      if(res&&res.ok){const c=await caches.open(V);c.put(r,res.clone())}
      return res;
    }catch(err){
      const hit=await caches.match(r);
      if(hit) return hit;
      throw err;
    }
  })());
});
