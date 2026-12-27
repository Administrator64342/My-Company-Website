// Change VERSION whenever you want old caches cleared
const VERSION='site-v17';
const TAILWIND='https://cdn.tailwindcss.com/3.4.17';
const FILES=['./','./manifest.json','./gallery.json','./services.json','./site-content.json','./mascot.js','./images/girl-n.webp','./images/girl-clasp.webp','./images/girl-left.webp','./images/girl-right.webp','./images/girl-tumble.webp','./images/girl-back.webp','./images/girl-cheer.webp','./images/girl-look.webp','./images/girl-up2.webp','./images/girl-stand.webp','./images/girl-hi.webp','./icons/icon.svg','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(VERSION);
  // a missing file must not stop installation; photos are cached when viewed
  await Promise.allSettled(FILES.map(f=>c.add(f)));
  try{await c.put(TAILWIND,await fetch(TAILWIND,{mode:'no-cors'}))}catch(err){}
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys()) if(k!==VERSION) await caches.delete(k);
  await self.clients.claim();
})()));
// Network first (so updates show), cache when offline
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET') return;
  if(!r.url.startsWith(self.location.origin) && !r.url.startsWith(TAILWIND)) return;
  e.respondWith((async()=>{
    const c=await caches.open(VERSION);
    try{
      // JSON data: always ask the server, so changes show at once
      const res=await fetch(r,r.url.includes('.json')?{cache:'no-cache'}:undefined);
      if(res.status===200||res.type==='opaque') e.waitUntil(c.put(r,res.clone()).catch(()=>{}));
      return res;
    }catch(err){
      return (await c.match(r,{ignoreSearch:true})) || (r.mode==='navigate' ? await c.match('./') : Response.error());
    }
  })());
});
