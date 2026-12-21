/* Service worker v3.11-20261220d: siempre pide primero la versión nueva a la red (no queda caché vieja). */
const V='reg5e-v3.11-20261220d';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  const ks=await caches.keys();await Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)));
  await self.clients.claim()})())});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  e.respondWith((async()=>{try{const n=await fetch(r,{cache:'no-store'});
    if(n&&n.ok&&new URL(r.url).origin===location.origin){const c=await caches.open(V);c.put(r,n.clone())}return n}
   catch(err){const m=await caches.match(r);if(m)return m;throw err}})())});
