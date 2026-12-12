const C='essence-60499176ca';
const CORE=['./','index.html','library.json','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','jszip.min.js','supabase.js','full/art-of-war.json','full/meditations.json','full/plato-republic.json','full/the-prince.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url),local=u.origin===location.origin;
 if(local&&(r.mode==='navigate'||u.pathname.endsWith('.json')||u.pathname.endsWith('.html'))){
  e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));return}
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})))
});
