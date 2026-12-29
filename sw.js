// Newest version when online, saved copy when offline. Raise the number when the file list changes.
const C='tiflna-1',FONTS=['fonts.googleapis.com','fonts.gstatic.com'];
const FILES=['./','style.css','content.js','art.js','app.js','data/weeks.json','data/vocab.json','data/lists.json','data/elterngeld.json','data/hospitals.json','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable.png','apple-touch-icon.png'];
addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));skipWaiting()});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tiflna-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
 const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 const save=r=>{if(r.ok||r.type==='opaque'){const c=r.clone();e.waitUntil(caches.open(C).then(k=>k.put(q.mode==='navigate'?'./':q,c)))}return r};
 if(FONTS.includes(u.host))e.respondWith(caches.match(q).then(r=>r||fetch(q).then(save)));
 else if(u.origin===location.origin)e.respondWith(fetch(q).then(save).catch(()=>caches.match(q.mode==='navigate'?'./':q)));
});
