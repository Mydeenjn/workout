// Opens the app without internet. Own files: newest from the network first, saved copy if offline.
const C='workout-v13',SDK='https://www.gstatic.com/firebasejs/13.5.1/firebase-';
const OWN=['./','guide.js','memes.js','config.js','manifest.json','icon.svg','icon-192.png','icon-180.png','wk_open.mp3','wk_soon.mp3','wk_shut.mp3'],LIB=['app','auth','firestore'].map(m=>SDK+m+'.js');
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.all([...OWN.map(u=>fetch(u,{cache:'reload'}).then(r=>{if(!r.ok)throw 0;return c.put(u,r)})),...LIB.map(u=>c.add(u))])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='wk-photos').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const late=(p,ms)=>Promise.race([p,new Promise((_,n)=>setTimeout(n,ms))]);
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(u.origin===location.origin){if(u.pathname.endsWith('version.json')||!u.pathname.startsWith(new URL('./',location).pathname))return;const k=r.mode==='navigate'?'./':r;
  e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(k,{ignoreSearch:true});const net=fetch(r.url,{cache:'no-cache'}).then(x=>{if(x.ok)c.put(k==='./'?k:u.origin+u.pathname,x.clone());return x});try{return await(old?late(net,5000):net)}catch{return old||Response.error()}})());return}
 if(r.url.startsWith('https://www.gstatic.com/firebasejs/')||u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com')e.respondWith((async()=>{const c=await caches.open(C),o=await c.match(r.url);if(o)return o;const x=await fetch(r);if(x.ok||x.type==='opaque')c.put(r.url,x.clone());return x})())});

self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.length?l[0].focus():clients.openWindow('./')))});
