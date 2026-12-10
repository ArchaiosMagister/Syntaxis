import { chromium, webkit } from 'playwright';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
const engine=process.env.SYNTAXIS_ENGINE||'chromium';
const swSource=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
const inventory=JSON.parse(swSource.match(/const BLOBS=(\{[^\n]+\});/)[1]);
const files=[...new Set(['index.html','sw.js',...Object.keys(inventory)])];
const source=Object.fromEntries(files.map(name=>[name,readFileSync(new URL('../'+name,import.meta.url))]));
const manifest=JSON.parse(source['manifest.webmanifest']);
const live='https://archaiosmagister.github.io/Syntaxis/';const manifestURL=new URL('manifest.webmanifest',live),start=new URL(manifest.start_url,manifestURL),scope=new URL(manifest.scope,manifestURL);
assert.equal(start.href,live);assert.equal(scope.href,live);assert.equal(new URL(manifest.id,start.origin).href,live);
for(const size of [192,512]){const i=manifest.icons.find(x=>x.type==='image/png'&&x.sizes===size+'x'+size);assert(i);const b=source[i.src.replace(/^\.\//,'')];assert.equal(b.readUInt32BE(16),size);assert.equal(b.readUInt32BE(20),size)}
const types={html:'text/html; charset=utf-8',js:'application/javascript; charset=utf-8',css:'text/css; charset=utf-8',webmanifest:'application/manifest+json',svg:'image/svg+xml',png:'image/png',json:'application/json',txt:'text/plain; charset=utf-8'};
const siblings=['/ScholaClassica/','/GeneradorExamenes/','/ThesaurusScriptorumLatinorum/','/Syntaxis-other/'];
const server=createServer((req,res)=>{
 const path=new URL(req.url,'http://127.0.0.1').pathname;
 if(path.startsWith('/Syntaxis/')){
  const name=path.slice('/Syntaxis/'.length)||'index.html';if(source[name]){res.writeHead(200,{'Content-Type':types[name.split('.').at(-1)],'Cache-Control':'no-store'});res.end(source[name]);return}
 }
 const sibling=siblings.find(s=>path.startsWith(s));
 if(sibling){
  if(path===sibling+'sw.js'){res.writeHead(200,{'Content-Type':types.js});res.end("self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(new Response('<title>Sibling</title><h1>Sibling</h1>',{headers:{'Content-Type':'text/html'}}))});");return}
  res.writeHead(200,{'Content-Type':types.html});res.end('<title>Sibling</title><h1>Sibling</h1>');return
 }
 res.writeHead(path==='/'?200:404,{'Content-Type':types.html});res.end('<title>Root</title><h1>Root</h1>');
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
const browser=await ({chromium,webkit}[engine]).launch();
try{
 const ctx=await browser.newContext(),other=await ctx.newPage(),p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(String(e)));
 await other.goto(origin+siblings[0]);await other.evaluate(async()=>{await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready});await other.waitForFunction(()=>!!navigator.serviceWorker.controller);
 await other.evaluate(async()=>{localStorage.setItem('scholaclassica-marker','preserve');localStorage.setItem('syntaxis-v1',JSON.stringify({current:'lat4',exercises:{lat4:{groups:[],notes:{miles:'legacy'},translations:['Mi traducción'],finished:false,self:{}}}}));await (await caches.open('scholaclassica-cache')).put(location.href,new Response('other'));await (await caches.open('syntaxis-v1-other-app')).put(location.href,new Response('other'));await (await caches.open('syntaxis::'+encodeURIComponent(location.href)+'::old')).put(location.href,new Response('other'));await (await caches.open('syntaxis-v1-old-own')).put(location.origin+'/Syntaxis/index.html',new Response('old own'))});
 await p.goto(origin+'/Syntaxis/');await p.waitForFunction(()=>navigator.serviceWorker.controller?.scriptURL.endsWith('/Syntaxis/sw.js'));
 const identity=await p.evaluate(async()=>{const link=document.querySelector('link[rel="manifest"]');const m=await (await fetch(link.href)).json();const reg=await navigator.serviceWorker.getRegistration();return {id:new URL(m.id,location.origin).pathname,start:new URL(m.start_url,link.href).pathname,scope:reg.scope,controller:navigator.serviceWorker.controller.scriptURL,keys:await caches.keys(),other:localStorage.getItem('scholaclassica-marker')}});
 assert.equal(identity.id,'/Syntaxis/');assert.equal(identity.start,'/Syntaxis/');assert.equal(identity.scope,origin+'/Syntaxis/');assert.equal(identity.controller,origin+'/Syntaxis/sw.js');assert.equal(identity.other,'preserve');
 assert(identity.keys.includes('scholaclassica-cache'));assert(identity.keys.includes('syntaxis-v1-other-app'));assert(identity.keys.includes('syntaxis::'+encodeURIComponent(origin+'/ScholaClassica/')+'::old'));assert(!identity.keys.includes('syntaxis-v1-old-own'));
 assert(identity.keys.some(k=>k.startsWith('syntaxis::'+encodeURIComponent(origin+'/Syntaxis/')+'::')));
 assert.equal(await p.locator('textarea').first().inputValue(),'Mi traducción');await p.locator('[data-word="0"]').click();assert.equal(await p.locator('#note').inputValue(),'legacy');
 if(engine==='chromium'){
  const cdp=await ctx.newCDPSession(p);const result=await cdp.send('Page.getAppManifest');if(result.data)assert.equal(JSON.parse(result.data).id,'/Syntaxis/');assert(!result.errors?.some(e=>e.critical));
 }
 await other.reload();assert.equal(await other.title(),'Sibling');assert((await other.evaluate(()=>navigator.serviceWorker.controller.scriptURL)).endsWith('/ScholaClassica/sw.js'));
 for(const path of siblings.slice(1)){await other.goto(origin+path);assert.equal(await other.title(),'Sibling');assert.equal(await other.evaluate(()=>navigator.serviceWorker.controller?.scriptURL||null),null)}
 await other.goto(origin+'/');assert.equal(await other.title(),'Root');assert.equal(await other.evaluate(()=>navigator.serviceWorker.controller?.scriptURL||null),null);
 await ctx.setOffline(true);await p.reload();assert.equal(await p.locator('#title').textContent(),'El regreso de los soldados');assert.equal(await p.locator('textarea').first().inputValue(),'Mi traducción');
 assert.deepEqual(errors,[]);console.log('PASS: '+engine+' canonical app identity, manifest and PNG icons, exact worker scope, sibling navigation and caches preserved, legacy data, offline Syntaxis.');
 await ctx.close();
}finally{await browser.close();await new Promise(r=>server.close(r))}
