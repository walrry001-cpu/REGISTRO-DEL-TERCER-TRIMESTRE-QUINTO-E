/* Service worker · Registro Pedagógico Primaria · v3.1-20261219
   - Siempre pide primero la versión nueva a internet (nunca se queda pegado a una versión vieja).
   - Al activarse borra TODAS las cachés de versiones anteriores y recarga la página una vez.
   - Sin internet, usa la copia guardada. Las notas viven en el celular (localStorage) y no se tocan. */
const VERSION='v3.1-20261219';
const CACHE='registro-primaria-'+VERSION;
const CORE=['./','index.html','manifest.json','favicon.ico','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png','icons/favicon-32.png','icons/favicon-16.png'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{
  const c=await caches.open(CACHE);
  await Promise.all(CORE.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})));
  await self.skipWaiting();
})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  const ks=await caches.keys();
  const habiaViejas=ks.some(k=>k!==CACHE);
  await Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)));
  await self.clients.claim();
  if(habiaViejas){const cs=await self.clients.matchAll({type:'window'});cs.forEach(c=>{try{c.navigate(c.url)}catch(_){}})}
})())});
async function red(r){
  try{
    const res=await fetch(new Request(r.url,{cache:'no-store',credentials:'same-origin'}));
    if(res&&res.ok){const c=await caches.open(CACHE);c.put(r,res.clone())}
    return res;
  }catch(err){
    const m=await caches.match(r,{ignoreSearch:true});if(m)return m;
    if(r.mode==='navigate'){const i=await caches.match('index.html');if(i)return i}
    throw err;
  }
}
async function cdn(r){
  const m=await caches.match(r);if(m)return m;
  const res=await fetch(r);
  if(res&&(res.ok||res.type==='opaque')){const c=await caches.open(CACHE);c.put(r,res.clone())}
  return res;
}
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin===location.origin)e.respondWith(red(r));
  else if(u.hostname==='cdnjs.cloudflare.com')e.respondWith(cdn(r));
});
