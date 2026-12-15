/* Service worker v20261215a: borra todos los cachés anteriores y no guarda archivos (siempre pide la versión nueva a la red). */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)));
  await self.clients.claim()})())});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request,{cache:'no-store'}).catch(()=>caches.match(e.request)))});
