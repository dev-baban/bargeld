// Offline-Betrieb: erst Netz (damit Updates ankommen), sonst Speicher
const C='bargeld-1',D=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(D)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith((async()=>{
    const c=await caches.open(C);
    try{const r=await fetch(e.request,{signal:AbortSignal.timeout(3000)});if(r.ok)c.put(e.request,r.clone());return r}
    catch(x){return await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'&&await c.match('./'))||Response.error()}
  })());
});
