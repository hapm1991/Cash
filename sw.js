// TiTi Cell · guarda la app en el equipo para abrirla sin conexión. Los datos NO pasan por aquí.
const C='titi-v2',PRE=['./','index.html','manifest.json','icon-180.png','icon-192.png','https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(PRE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const red=r=>new Promise((ok,no)=>{const t=setTimeout(no,3500);fetch(r).then(x=>{clearTimeout(t);ok(x)},e=>{clearTimeout(t);no(e)})});
const guarda=(r,x)=>{if(x&&(x.ok||x.type=='opaque')){const cp=x.clone();caches.open(C).then(c=>c.put(r,cp))}return x};
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.method!='GET'||u.hostname.endsWith('supabase.co')||u.hostname.endsWith('supabase.in'))return;
 const doc=r.mode=='navigate'||u.pathname.endsWith('index.html');
 e.respondWith(doc?red(r).then(x=>guarda(r,x)).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('index.html')||caches.match('./')))
  :caches.match(r,{ignoreSearch:true}).then(x=>x||fetch(r).then(y=>guarda(r,y))))});
