// Change ce numéro à chaque mise à jour de l'appli.
const CACHE='road-to-booty-v5',FONTS='road-to-booty-fonts';
const ASSETS=['./','./index.html','./mouvements.js','./langues.js','./manifest.json','./manifest.en.json','./manifest.ka.json','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(a=>new Request(a,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('road-to-booty-')&&x!==CACHE&&x!==FONTS).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){e.respondWith(caches.open(FONTS).then(c=>c.match(r).then(h=>h||fetch(r).then(x=>{c.put(r,x.clone());return x}))));return}
  if(u.origin!==location.origin)return;
  // Tout vient du cache d'une même version : la page et les dessins restent toujours assortis, même sans réseau.
  e.respondWith(caches.open(CACHE).then(c=>c.match(r.mode==='navigate'?'./index.html':r,{ignoreSearch:true})).then(h=>h||fetch(r)))});
