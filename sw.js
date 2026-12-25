// Change VERSION whenever you want old caches cleared
const VERSION='site-v4';
const TAILWIND='https://cdn.tailwindcss.com/3.4.17';
const FILES=['./','./manifest.json','./icons/icon.svg','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(VERSION);
  await c.addAll(FILES);
  await c.put(TAILWIND,await fetch(TAILWIND,{mode:'no-cors'}));
  // images are optional: a missing one must not stop installation
  const images=[
    './images/Led-1.jpeg',
    './images/Led-2.jpeg',
    './images/Led-3.jpeg',
    './images/IT%20Infrastructure%20%26%20Server%20Solutions-1.jpeg',
    './images/IT%20%26%20Firewall%20Server%20Solutions.jpeg',
    './images/IT%20Infrastructure%20%26%20Server%20Solutions-2.jpeg',
    './images/Structured%20Cabling%20%26%20Fiber%20Splicing.jpeg',
    './images/Software-erp.jpeg',
    './images/Security%20%26%20Surveillance%20Systems-1.jpeg',
    './images/Flap-barrier-install.jpeg',
    './images/Boom-barrier-install.jpeg',
    './images/Security%20%26%20Surveillance%20Systems-2.jpeg',
    './images/automation-bms.jpeg',
    './images/Electrical-power-1.jpeg',
    './images/Electrical-power-2.jpeg',
    './images/Ongoing%20Support%20%26%20AMC.jpeg'];
  await Promise.allSettled(images.map(u=>c.add(u)));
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
      const res=await fetch(r);
      if(res.ok||res.type==='opaque') await c.put(r,res.clone());
      return res;
    }catch(err){
      return (await c.match(r,{ignoreSearch:true})) || (r.mode==='navigate' ? await c.match('./') : Response.error());
    }
  })());
});
