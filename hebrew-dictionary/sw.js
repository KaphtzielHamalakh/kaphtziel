const version='kaphtziel-hebrew-dictionary-v2';
const assets=['./','./style.css?v=2','./app.js?v=2','./milon.svg','./lexicon.json.gz','./dictionary-notice.html'];
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(assets))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(names=>Promise.all(names.filter(n=>n.startsWith('kaphtziel-hebrew-dictionary-')&&n!==version).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin||!u.pathname.startsWith(new URL(self.registration.scope).pathname))return;e.respondWith(fetch(e.request).catch(()=>caches.match(e.request,{cacheName:version,ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./',{cacheName:version}):Response.error()))));});
