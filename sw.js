// Leafly offline: saves every app file on the phone. The list below is written by tools/offline.py, do not edit it.
const FILES=/* FILES */{
"clips/firstpage.jpg": "251c79ac46db7c04175a6eb85fceb0063c571bc22874eec207b32c07c86d940c",
"clips/firstpage.mp4": "74f89bb4d3e6f8b8284201822098067e87c27e3e56a3e4858f2f290c8ad8a28e",
"fonts/anton.woff2": "d0fa07ff63dd60cbc0e2f58e29c802dca2a5ae0276c999f59c6111ab7bbaec3b",
"fonts/inter-tight-300.woff2": "e21cecec3a6775da6800fb4d5700809500f1b6cdb63e36b8a83e37b579c7ae88",
"home.html": "986a3fa06b81229702d9e5d98bb58514db4d16dbfd2cdb437e15beb28e043eec",
"icons/apple-touch-icon.png": "56c22a09542eeeecdb32e12673cec49d382ecf2deeac1e7b2ad4c0de6ae89ef3",
"icons/icon-512.png": "d5546c17f42a3d21c8c795456b5c6893c214f5d74e4eb5764d8ba1886a390555",
"images/home-waterfall.jpg": "4fa7c1e2f1d6cce6e510bd1deba03bb304a8c5a2a4e1afdb934eddaa86f53516",
"images/menu-capsule.webp": "fd6eab4116dab14d38acfc47aa0c4d0fcdd8d364283d67ad790b1096c2f736b4",
"images/settings-bubble.webp": "458f72daadf72791b3c62d47de2ec7c6258c2be7ddd0afa21c4d5034c89a9058",
"index.html": "7bdc33d084a290bc3514635dd2a018e28ccfc878068f3a6f0c3af3b7000b6bf3",
"offline.js": "420847bb2dfff9bacc317fa953f7011503028c0101fbae8c125a696b3abedb15"
}/* END */;
const STORE='leafly-files',BASE=self.registration.scope;
const key=n=>BASE+n+'?v='+FILES[n].slice(0,16);
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const TYPE={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',json:'application/json',css:'text/css; charset=utf-8',mp4:'video/mp4',jpg:'image/jpeg',png:'image/png',webp:'image/webp',svg:'image/svg+xml',woff2:'font/woff2'};

// Install: only new or changed files are downloaded. If one fails, the version already on the phone stays.
async function save(){
  const c=await caches.open(STORE),todo=[];
  for(const n in FILES)if(!await c.match(key(n)))todo.push(n);
  const one=async()=>{for(let n;n=todo.pop();){
    const r=await fetch(BASE+n,{cache:'reload'});if(!r.ok)throw Error(n+' '+r.status);
    const b=await r.arrayBuffer();
    if(hex(await crypto.subtle.digest('SHA-256',b))!==FILES[n])throw Error(n+' is not the new version yet');
    await c.put(key(n),new Response(b,{headers:{'Content-Type':TYPE[n.split('.').pop().toLowerCase()]||r.headers.get('Content-Type')||'application/octet-stream','Content-Length':b.byteLength}}));
  }};
  await Promise.all([one(),one(),one(),one()]);
}
self.addEventListener('install',e=>e.waitUntil(save().then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  // Other apps share this address, so only Leafly's and the old Green Eye's storage is cleaned.
  for(const k of await caches.keys())if(k.startsWith('gep-'))await caches.delete(k);
  const c=await caches.open(STORE),keep=new Set(Object.keys(FILES).map(key));
  for(const r of await c.keys())if(!keep.has(r.url))await c.delete(r);
  await self.clients.claim();
})()));

self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||!u.href.startsWith(BASE))return;
  const n=decodeURIComponent(u.href.slice(BASE.length).split(/[?#]/)[0])||'index.html';
  if(n in FILES)e.respondWith(answer(n,e.request));
});
async function answer(n,req){
  const r=await (await caches.open(STORE)).match(key(n));
  if(!r)return fetch(req);
  // iPhone asks for a video in pieces and refuses it if it gets the whole file.
  const m=/^bytes=(\d*)-(\d*)$/.exec(req.headers.get('Range')||'');
  if(!m||(!m[1]&&!m[2]))return r;
  const b=await r.arrayBuffer(),L=b.byteLength;
  const from=m[1]?+m[1]:Math.max(0,L-m[2]),to=m[1]&&m[2]?Math.min(+m[2],L-1):L-1;
  if(from>=L||from>to)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+L}});
  return new Response(b.slice(from,to+1),{status:206,headers:{'Content-Type':r.headers.get('Content-Type'),'Content-Length':to-from+1,'Content-Range':`bytes ${from}-${to}/${L}`,'Accept-Ranges':'bytes'}});
}
