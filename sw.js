// Change VERSION whenever you want old caches cleared
const VERSION='site-v18';
const FILES=['./','./manifest.json','./gallery.json','./services.json','./site-content.json','./mascot.js','./poster.jpg','./head.ttf','./images/s-led.jpg','./images/s-it.jpg','./images/s-cabling.jpg','./images/s-software.jpg','./images/s-security.jpg','./images/s-automation.jpg','./images/s-power.jpg','./images/s-support.jpg','./images/girl-n.webp','./images/girl-clasp.webp','./images/girl-left.webp','./images/girl-right.webp','./images/girl-tumble.webp','./images/girl-back.webp','./images/girl-cheer.webp','./images/girl-look.webp','./images/girl-up2.webp','./images/girl-stand.webp','./images/girl-hi.webp','./icons/icon.svg','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(VERSION);
  // a missing file must not stop installation; photos are cached when viewed
  await Promise.allSettled(FILES.map(f=>c.add(f)));
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys()) if(k!==VERSION) await caches.delete(k);
  await self.clients.claim();
})()));
// Network first (so updates show), cache when offline
self.addEventListener('fetch',e=>{
  const r=e.request;
  // the video streams in parts, so leave it to the browser
  if(r.method!=='GET' || r.url.endsWith('.mp4')) return;
  if(!r.url.startsWith(self.location.origin)) return;
  e.respondWith((async()=>{
    const c=await caches.open(VERSION);
    try{
      // JSON data: always ask the server, so changes show at once
      const res=await fetch(r,r.url.includes('.json')?{cache:'no-cache'}:undefined);
      if(res.status===200) e.waitUntil(c.put(r,res.clone()).catch(()=>{}));
      return res;
    }catch(err){
      return (await c.match(r,{ignoreSearch:true})) || (r.mode==='navigate' ? await c.match('./') : Response.error());
    }
  })());
});
