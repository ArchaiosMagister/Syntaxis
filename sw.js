const VERSION="20261205-ergonomia-4",CACHE="syntaxis-v1-"+VERSION;
const ASSETS=["./index.html","./style.css?v="+VERSION,"./corpus.js?v="+VERSION,"./app.js?v="+VERSION,"./manifest.webmanifest","./icon.svg"];
const absolute=p=>new URL(p,self.registration.scope).href;
self.addEventListener("install",event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 try{
  // Bypass the HTTP cache. Do not activate if a deployment has exposed a mismatched HTML shell.
  await cache.addAll(ASSETS.map(path=>new Request(absolute(path),{cache:"reload"})));
  const shell=await cache.match(absolute("./index.html")),html=await shell.text();
  if(!html.includes('name="syntaxis-version" content="'+VERSION+'"')||!["style.css","corpus.js","app.js"].every(name=>html.includes(name+"?v="+VERSION)))throw Error("Versión de aplicación incompleta");
 }catch(error){await caches.delete(CACHE);throw error}
 await self.skipWaiting();
})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 const keys=await caches.keys();
 await Promise.all(keys.filter(key=>key.startsWith("syntaxis-")&&key!==CACHE).map(key=>caches.delete(key)));
 await self.clients.claim();
})()));
self.addEventListener("message",event=>{if(event.data?.type==="SYNTAXIS_VERSION")event.source?.postMessage({type:"SYNTAXIS_VERSION",version:VERSION})});
self.addEventListener("fetch",event=>{
 const request=event.request,url=new URL(request.url),scope=new URL(self.registration.scope);
 if(request.method!=="GET"||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  // The navigation shell and its versioned assets are a single atomic release.
  // Never replace a cached shell with a network response from an unverified version.
  if(request.mode==="navigate"&&(url.pathname===scope.pathname||url.pathname===scope.pathname+"index.html"))return await cache.match(absolute("./index.html"))||fetch(request);
  return await cache.match(request)||fetch(request);
 })());
});
