const VERSION="20261205-ergonomia-6",CACHE="syntaxis-v1-"+VERSION;
// Git blob IDs are used only for byte-for-byte release consistency, not for authentication.
const BLOBS={"style.css":"4658ef3700c2132ef62a47b860087196477bbcda","corpus.js":"22db9bd075bb424fb9cecf6c977699da1917b59a","app.js":"80f7eb48eb27d8adb8668b936d25787b583f66d1","manifest.webmanifest":"d8c5bec4c6de933e6a4a2f6eda4c564fc700e0b9","icon.svg":"a05c83f630b115c356fc10bdbebd51c12d509442"};
const ASSETS=["./index.html","./style.css?v="+VERSION,"./corpus.js?v="+VERSION,"./app.js?v="+VERSION,"./manifest.webmanifest","./icon.svg"];
const absolute=p=>new URL(p,self.registration.scope).href;
async function gitBlobID(response){
 const data=await response.arrayBuffer();
 const header=new TextEncoder().encode("blob "+data.byteLength+"\0"),bytes=new Uint8Array(header.length+data.byteLength);
 bytes.set(header);bytes.set(new Uint8Array(data),header.length);
 const hash=await crypto.subtle.digest("SHA-1",bytes);
 return Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,"0")).join("");
}
self.addEventListener("install",event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 try{
  // Bypass the HTTP cache. Do not activate if a deployment has exposed a mismatched HTML shell.
  await cache.addAll(ASSETS.map(path=>new Request(absolute(path),{cache:"reload"})));
  for(const path of ASSETS.filter(p=>p!=="./index.html")){
   const resource=await cache.match(absolute(path)),name=path.slice(2).split("?")[0];
   if(!resource||await gitBlobID(resource)!==BLOBS[name])throw Error("Recurso de versión incoherente: "+name);
  }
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
