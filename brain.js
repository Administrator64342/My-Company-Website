// Exact answers the bot works out itself (no AI, no internet needed)
(()=>{
const num=v=>+String(v).replace(',','.');
const fmt=n=>Number(n.toFixed(2)).toLocaleString('en-US');
// pixel count of the standard 320 x 160 mm modules (nominal pitch names are rounded, so a table is needed)
const STD=[[1.25,256,128],[1.53,208,104],[1.66,192,96],[1.83,174,87],[1.86,172,86],[2,160,80],[2.5,128,64],[3,104,52],[3.076,104,52],[4,80,40],[5,64,32],[6.6,48,24],[6.67,48,24],[8,40,20],[10,32,16]];
const ALIAS={1.2:1.25,1.5:1.53,1.8:1.86};
function moduleRes(w,h,p){
 const fx=w/320,fy=h/160;
 if(Number.isInteger(fx)&&fx===fy){const q=ALIAS[p]||p,s=STD.find(x=>Math.abs(x[0]-q)<.008);if(s)return {x:s[1]*fx,y:s[2]*fy,exact:true,pitch:s[0]}}
 const x=w/p,y=h/p;return {x:Math.round(x),y:Math.round(y),exact:Math.abs(x-Math.round(x))<.15&&Math.abs(y-Math.round(y))<.15,pitch:p}}
const SIZE=/(\d+(?:[.,]\d+)?)\s*(mm|cm|meters?|metres?|mtr|m|feet|foot|ft)?\s*(?:[x×*]|\bby\b)\s*(\d+(?:[.,]\d+)?)\s*(mm|cm|meters?|metres?|mtr|m|feet|foot|ft)?(?![a-z0-9])/i;
const toMm=(v,u)=>v*(/^mm/i.test(u)?1:/^cm/i.test(u)?10:/^f/i.test(u)?304.8:1000);
function findPitch(rest){
 let m=rest.match(/(?<![a-z])p\s?-?(\d{1,2}(?:\.\d{1,3})?)(?![\d])/i)||rest.match(/(\d{1,2}(?:\.\d{1,3})?)\s*(?:mm\s*)?(?:pitch|pixel)/i)||rest.match(/pitch\s*(?:of\s*)?(\d{1,2}(?:\.\d{1,3})?)/i)||rest.match(/(?<![\d.])(\d\.\d{1,3})(?![\d.])/);
 if(!m&&/module|മൊഡ്യൂൾ|മോഡ്യൂൾ/i.test(rest))m=rest.match(/(?<![\d.])([1-9]|10)\s*(?:mm)?\s*(?:module|മൊഡ്യൂൾ|മോഡ്യൂൾ)/i);
 const p=m?+m[1]:0;return p>=.6&&p<=20?p:0}
function led(q){
 const s=q.match(SIZE),rest=s?q.replace(s[0],' '):q,p=findPitch(rest);
 const about=/module|led|screen|display|cabinet|panel|pixel|resolution|pitch|video ?wall|മൊഡ്യൂൾ|മോഡ്യൂൾ|സ്ക്രീൻ/i.test(q);
 if(!s){
  if(p&&/module|resolution|pixel|മൊഡ്യൂൾ|മോഡ്യൂൾ/i.test(q)&&/(?<![a-z])p\s?\d/i.test(q)){const r=moduleRes(320,160,p);return `P${p} module (320 × 160 mm): ${r.x} × ${r.y} pixels = ${fmt(r.x*r.y)} pixels.\nOther module sizes give other numbers - tell me the size.`}
  return null}
 let w=num(s[1]),h=num(s[3]),u1=s[2]||s[4]||'',u2=s[4]||s[2]||'';

 if(!u1){if(w>=64&&h>=64){u1=u2='mm'}else if(about){u1=u2='m'}else return null}
 const W=toMm(w,u1),H=toMm(h,u2);
 if(!p){ // module size and pixels given -> pitch
  const px=rest.match(/(\d{2,4})\s*[x×*]\s*(\d{2,4})/i);
  if(px&&about&&W<=640&&H<=640)return `${fmt(W)} × ${fmt(H)} mm with ${px[1]} × ${px[2]} pixels is a pitch of about P${fmt(W/+px[1])}.`;
  if(about&&(W>640||H>640))return 'Please tell me the pixel pitch too (for example P2.5 or P3.9), then I can calculate modules, resolution and power.';
  return null}
 if(!about&&!/(?<![a-z])p\s?\d/i.test(q))return null;
 if(W<=640&&H<=640){
  const r=moduleRes(W,H,p);
  return `${fmt(W)} × ${fmt(H)} mm P${p} module: ${r.x} × ${r.y} pixels = ${fmt(r.x*r.y)} pixels${r.exact?'.':' (approximate - please check the module datasheet).'}\nModules per m²: ${fmt(1e6/(W*H))}. Pixel density: ${fmt(Math.round(r.x*r.y*1e6/(W*H)))} per m².`}
 const mod=rest.match(/(\d{3})\s*[x×*]\s*(\d{3})/),mw=mod?+mod[1]:320,mh=mod?+mod[2]:160,r=moduleRes(mw,mh,p);
 const cols=Math.ceil(W/mw-.001),rows=Math.ceil(H/mh-.001),aw=cols*mw/1000,ah=rows*mh/1000,X=cols*r.x,Y=rows*r.y,area=aw*ah;
 return `P${p} screen, ${fmt(W/1000)} × ${fmt(H/1000)} m (module ${mw} × ${mh} mm, ${r.x} × ${r.y} px)\n• Modules: ${cols} × ${rows} = ${cols*rows}\n• Actual size: ${fmt(aw)} × ${fmt(ah)} m = ${fmt(area)} m²\n• Resolution: ${X} × ${Y} = ${fmt(X*Y)} pixels\n• Controller network ports: at least ${Math.ceil(X*Y/650000)} (about 650,000 pixels per port)\n• Power, rough: peak ${fmt(area*.6)}-${fmt(area*.8)} kW, average about one third\n• Comfortable viewing: from about ${fmt(p)} m\nThese are planning figures. The final design depends on the module datasheet.`}
function cctv(q){
 const c=q.match(/(\d+)\s*(?:x\s*)?(?:nos?\.?\s*)?(?:\d+\s*mp\s*)?(?:ip\s*)?(?:cctv\s*)?(?:cameras?|cams?\b|ക്യാമറ)/i),d=q.match(/(\d+)\s*(?:days?|ദിവസ)/i);
 if(!c||!d)return null;
 const n=+c[1],days=+d[1],mp=+(q.match(/(\d+)\s*mp/i)?.[1]||4),h264=/h\.?\s?264/i.test(q),rate=({1:1,2:2,3:3,4:4,5:5,6:6,8:8,12:12}[mp]||mp)*(h264?2:1),tb=n*rate/8*86400*days/1e6;
 return `CCTV storage: ${n} cameras, ${mp} MP, ${days} days, ${h264?'H.264':'H.265'}\n• About ${fmt(rate)} Mbps per camera, continuous recording\n• Storage needed: about ${fmt(tb)} TB\n• Total incoming bandwidth: about ${fmt(n*rate)} Mbps\nMotion-only recording or a lower frame rate needs less.`}
function subnet(q){
 const ip=q.match(/\b(\d{1,3}(?:\.\d{1,3}){3})\s*\/\s*(\d{1,2})\b/),only=!ip&&/subnet|mask|hosts?|സബ്നെറ്റ്/i.test(q)&&q.match(/\/\s*(\d{1,2})\b/);
 if(!ip&&!only)return null;
 const bits=+(ip?ip[2]:only[1]);if(bits>32)return null;
 const mask=bits?(0xffffffff<<(32-bits))>>>0:0,dot=v=>[24,16,8,0].map(s=>v>>>s&255).join('.'),size=2**(32-bits),hosts=bits>=31?size:size-2;
 let out=`/${bits}: subnet mask ${dot(mask)}, ${fmt(size)} addresses, ${fmt(hosts)} usable hosts.`;
 if(ip){const a=ip[1].split('.').map(Number);if(a.some(v=>v>255))return null;const v=a.reduce((x,y)=>x*256+y,0),net=(v&mask)>>>0,bc=(net+size-1)>>>0;
  out+=`\nNetwork: ${dot(net)}\nBroadcast: ${dot(bc)}`+(bits<31?`\nHost range: ${dot(net+1)} - ${dot(bc-1)}`:'')}
 return out}
// used only when the AI cannot be reached: answer from what is written on the website
function site(q,C,services){
 const low=q.toLowerCase(),has=r=>r.test(q);
 const brands=C.brandGroups.flatMap(g=>String(g.items).split(',').map(b=>[b.trim(),g.name])).filter(([b])=>b&&new RegExp('(^|[^a-z0-9])'+b.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'($|[^a-z0-9])').test(low));
 if(brands.length)return brands.map(([b,g])=>`Yes, we supply & install ${b} (${g}).`).join('\n');
 if(has(/phone|number|contact|call|whatsapp|e-?mail|നമ്പർ|ബന്ധപ്പെ/i))return ['Phone: '+C.phone,'WhatsApp: '+C.whatsapp,C.email&&'Email: '+C.email].filter(Boolean).join('\n');
 if(has(/where|area|location|emirate|dubai|sharjah|abu ?dhabi|ajman|fujairah|quwain|khaimah|എവിടെ/i))return 'We serve: '+C.serviceAreas.join(', ')+'.';
 if(has(/services|what do you do|സർവീസ്/i))return 'Our services:\n'+services.map(s=>'• '+s.title).join('\n');
 const words=low.match(/[a-z0-9]{3,}/g)||[];let best=null,score=0;
 for(const s of services){const t=(s.title+' '+(s.bullets||[]).join(' ')).toLowerCase(),n=words.filter(w=>!['the','and','for','you','can','how','what','need','have','with','does','your'].includes(w)&&t.includes(w)).length;if(n>score){score=n;best=s}}
 return best&&score>1?best.title+':\n'+(best.bullets||[]).map(b=>'• '+b).join('\n'):null}
const api={local:q=>subnet(q)||cctv(q)||led(q),site};
if(typeof window!=='undefined')window.DJXBrain=api;else module.exports=api;
})();
