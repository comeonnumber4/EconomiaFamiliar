// Guarda la aplicación en el dispositivo para usarla sin conexión. No toca los datos.
const CACHE='ef-0.1.231-26ba3694fc',FILES=['./','manifest.webmanifest','icono-192.png','icono-512.png','icono-adaptable.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('ef-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url);
  if(event.request.method!=='GET'||url.origin!==location.origin)return;
  const key=event.request.mode==='navigate'?'./':event.request;
  event.respondWith(caches.open(CACHE).then(cache=>cache.match(key,{ignoreSearch:true})).then(hit=>hit||fetch(event.request)));
});
