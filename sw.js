/* Zorgt dat de app ook zonder internet opent. Je gegevens komen hier niet in. */
const V='geldtuin-a8d967ad',F='geldtuin-letters',BASIS=['./','manifest.webmanifest?v=2','icoon-180.png?v=2','icoon-192.png?v=2','icoon-512.png?v=2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(BASIS.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('geldtuin-')&&n!==V&&n!==F).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
const eerstNet=async r=>{const c=await caches.open(V);try{const s=new AbortController,t=setTimeout(()=>s.abort(),4000),a=await fetch(r.url,{signal:s.signal,cache:'no-cache'});clearTimeout(t);if(a.ok){await c.put('./',a.clone());return a}}catch{}return await c.match('./')||fetch(r)};
const eerstKast=async(r,n)=>{const c=await caches.open(n),h=await c.match(r);if(h)return h;const a=await fetch(r);if(a.ok||a.type==='opaque')c.put(r,a.clone());return a};
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  if(r.mode==='navigate')e.respondWith(eerstNet(r));
  else if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(eerstKast(r,F));
  else if(u.origin===location.origin)e.respondWith(eerstKast(r,V))});
