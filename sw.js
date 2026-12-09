const VERSION="20261209-analysis-mobile-4";
const SCOPE=new URL(self.registration.scope);
const PREFIX="syntaxis::"+encodeURIComponent(SCOPE.href)+"::",CACHE=PREFIX+VERSION;
// Git blob identifiers check release consistency, not authentication.
const BLOBS={"style.css":"afbafaa418033670fdb163e75ba386448c841e79","corpus.js":"3fe558dd0d4d921c0044cc50cc210f433baee03a","app.js":"2bbc4c53f9361751ed19de0f1b28fe5697baaadf","manifest.webmanifest":"171d9be2f050480e1960df4afa39ee7bb53d917b","icon.svg":"a05c83f630b115c356fc10bdbebd51c12d509442","icons/icon-192.png":"93884e57cfb9d09a4a97eac7d652ff76ffb98315","icons/icon-512.png":"9aef1d0a8b44fc4397994ca56655189ac8fa7246"};
const ASSETS=["./index.html","./style.css?v="+VERSION,"./corpus.js?v="+VERSION,"./app.js?v="+VERSION,"./manifest.webmanifest","./icon.svg","./icons/icon-192.png","./icons/icon-512.png"];
const absolute=p=>new URL(p,SCOPE).href;
const ownURL=value=>{const url=new URL(value);return url.origin===SCOPE.origin&&url.pathname.startsWith(SCOPE.pathname)};
const validScope=()=>SCOPE.pathname.endsWith("/")&&(SCOPE.hostname.toLowerCase()!=="archaiosmagister.github.io"||SCOPE.pathname==="/Syntaxis/")&&new URL(self.location.href).href===absolute("./sw.js");
const legacyPaths=new Set(["./","./index.html","./style.css","./corpus.js","./app.js","./manifest.webmanifest","./icon.svg"].map(p=>new URL(p,SCOPE).pathname));
const legacyOwned=req=>{const u=new URL(req.url);return u.origin===SCOPE.origin&&legacyPaths.has(u.pathname)};
async function gitBlobID(response){
 const data=await response.arrayBuffer();
 const header=new TextEncoder().encode("blob "+data.byteLength+"\0"),bytes=new Uint8Array(header.length+data.byteLength);
 bytes.set(header);bytes.set(new Uint8Array(data),header.length);
 const hash=await crypto.subtle.digest("SHA-1",bytes);
 return Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,"0")).join("");
}
self.addEventListener("install",event=>event.waitUntil((async()=>{
 if(!validScope())throw Error("Ámbito de Syntaxis incorrecto");
 const cache=await caches.open(CACHE);
 try{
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
 if(!validScope())return;
 // CacheStorage is shared by every project on github.io. Delete only our own scoped caches.
 for(const key of await caches.keys()){
  if(key===CACHE)continue;
  if(key.startsWith(PREFIX)){await caches.delete(key);continue}
  // Migrate old Syntaxis caches only if every stored URL belongs to this exact app.
  if(/^syntaxis-v1-/.test(key)){
   const entries=await (await caches.open(key)).keys();
   if(entries.length&&entries.every(legacyOwned)&&entries.some(req=>new URL(req.url).pathname===SCOPE.pathname+"index.html"))await caches.delete(key);
  }
 }
 await self.clients.claim();
})()));
self.addEventListener("message",event=>{if(validScope()&&event.source?.url&&ownURL(event.source.url)&&event.data?.type==="SYNTAXIS_VERSION")event.source.postMessage({type:"SYNTAXIS_VERSION",version:VERSION})});
self.addEventListener("fetch",event=>{
 const request=event.request,url=new URL(request.url);
 if(!validScope()||request.method!=="GET"||!ownURL(url.href))return;
 const isShell=request.mode==="navigate"&&(url.pathname===SCOPE.pathname||url.pathname===SCOPE.pathname+"index.html");
 if(!isShell&&!ASSETS.some(path=>absolute(path)===url.href))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  return isShell?await cache.match(absolute("./index.html"))||fetch(request):await cache.match(request)||fetch(request);
 })());
});
