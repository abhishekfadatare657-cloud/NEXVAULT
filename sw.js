/* NEXVAULT v1 service worker. Local app data is never cleared during updates. */
const CACHE='nexvault-static-v2';
const FILES=['./','./index.html','./styles.css?v=2','./app.js?v=2','./manifest.json?v=2','./version.json','./assets/royal-crown.svg'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(FILES);await self.skipWaiting()})()));
self.addEventListener('message',event=>{if(event.data&&event.data.type==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('activate',event=>event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(key=>key.startsWith('nexvault-static-')&&key!==CACHE).map(key=>caches.delete(key)));await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const request=event.request;if(request.method!=='GET')return;const url=new URL(request.url);if(url.origin!==self.location.origin)return;const isAppFile=request.mode==='navigate'||/\.(?:html|js|css|json|svg)$/i.test(url.pathname);if(!isAppFile)return;event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const response=await fetch(request,{cache:'no-store'});if(response&&response.ok)await cache.put(request,response.clone());return response}catch(error){const cached=await cache.match(request)||await cache.match('./index.html');if(cached)return cached;throw error}})())});
