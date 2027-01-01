// bewaart het hele spel; een nieuwe versie gaat in bij de volgende keer openen
const NAAM='moonwardens-297a42173c9b',LIJST=["./", "draakicoon-180.png", "draakicoon-192.png", "draakicoon-512.png", "index.audio.position.worklet.js", "index.audio.worklet.js", "index.html", "manifest.webmanifest", "motor.bin", "motor.js", "rug.jpg", "spel.bin"];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAAM).then(c=>c.addAll(LIJST.map(u=>new Request(u,{cache:'no-cache'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('moonwardens-')&&n!==NAAM).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(caches.open(NAAM).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
