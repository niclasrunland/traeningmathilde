const V='1.4.0';
// V skal være den samme her, i app.js, style.css og index.html. Så kan gamle og nye filer aldrig blive blandet.
const C='m-app-'+V;
const F=['index.html','style.css','app.js','exercises.js','foods.js','vendor/zxing.min.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png',...['b400','b500','b600','b700','c600','c700'].map(f=>`fonts/${f}.woff2`)];
const MUST={'index.html':'app.js?v='+V,'style.css':'v'+V,'app.js':"VERSION='"+V+"'"};
async function install(){const got=await Promise.all(F.map(async f=>{const r=await fetch(f+'?v='+V,{cache:'reload'});if(!r.ok)throw Error(f);if(MUST[f]&&!(await r.clone().text()).includes(MUST[f]))throw Error('Gammel udgave af '+f);return[f,r]}));
 const c=await caches.open(C);await Promise.all(got.map(([f,r])=>c.put(f,r)));}
self.addEventListener('install',e=>e.waitUntil(install()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('m-app-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data=='skip')self.skipWaiting()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;e.respondWith(caches.open(C).then(async c=>{const r=e.request.mode=='navigate'?await c.match('index.html'):await c.match(e.request,{ignoreSearch:true});return r||fetch(e.request)}))});
