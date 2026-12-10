import { chromium, webkit } from 'playwright';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
const engine=process.env.SYNTAXIS_ENGINE||'chromium';
const swSource=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
const inventory=JSON.parse(swSource.match(/const BLOBS=(\{[^\n]+\});/)[1]);
const files=[...new Set(['index.html','sw.js',...Object.keys(inventory)])];
const source=Object.fromEntries(files.map(name=>[name,readFileSync(new URL('../'+name,import.meta.url))]));
const current=source['sw.js'].toString().match(/VERSION="([^"]+)"/)[1],next=current+'-update-test';
let live=current,mismatch=false,corruptAsset=false,corruptOptics=false;
const opticalAsset=Object.keys(inventory).find(name=>name.endsWith('/engine.js')&&name.startsWith('glass-'));
const types={'html':'text/html; charset=utf-8','js':'application/javascript; charset=utf-8','css':'text/css; charset=utf-8','svg':'image/svg+xml','png':'image/png','webmanifest':'application/manifest+json','json':'application/json','txt':'text/plain; charset=utf-8'};
const server=createServer((req,res)=>{
 let path=new URL(req.url,'http://127.0.0.1').pathname.replace(/^\//,'')||'index.html';
 if(!source[path]){res.writeHead(404);res.end('Not found');return}
 let data=source[path];
 if(path==='sw.js'||path==='index.html'){
  const version=path==='index.html'&&mismatch?current:live;
  data=Buffer.from(data.toString().replaceAll(current,version));
 }
 if((path==='style.css'&&corruptAsset)||(path===opticalAsset&&corruptOptics))data=Buffer.concat([data,Buffer.from('\n/* incomplete release */\n')]);
 res.writeHead(200,{'Content-Type':types[path.split('.').at(-1)],'Cache-Control':'no-store'});res.end(data);
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+server.address().port+'/';
const browser=await ({chromium,webkit}[engine]).launch({headless:true});
try{
 const context=await browser.newContext({viewport:{width:1280,height:800}});
 const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 await page.goto(url);await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
 const activeVersion=async()=>await page.evaluate(()=>new Promise((resolve,reject)=>{
  const c=navigator.serviceWorker.controller;if(!c)return reject(Error('No controller'));
  const timer=setTimeout(()=>reject(Error('No version answer')),5000);
  const onMessage=e=>{if(e.data?.type==='SYNTAXIS_VERSION'){clearTimeout(timer);navigator.serviceWorker.removeEventListener('message',onMessage);resolve(e.data.version)}};
  navigator.serviceWorker.addEventListener('message',onMessage);c.postMessage({type:'SYNTAXIS_VERSION'})
 }));
 assert.equal(await activeVersion(),current);
 assert(await page.locator('#checkUpdate').isVisible());
 await page.locator('#checkUpdate').click();
 await page.waitForFunction(()=>document.getElementById('updateStatus').textContent.includes('está actualizado'));
 await page.locator('[data-word="0"]').click();await page.locator('#note').fill('Anotación conservada');
 await page.locator('textarea').first().fill('Traducción conservada');
 // Install the next worker while the server is deliberately exposing the old HTML.
 live=next;mismatch=true;
 await page.evaluate(async()=>{const reg=await navigator.serviceWorker.ready;await reg.update().catch(()=>{});if(reg.installing)await new Promise(resolve=>{const w=reg.installing;if(['redundant','activated'].includes(w.state))resolve();else w.addEventListener('statechange',()=>{if(['redundant','activated'].includes(w.state))resolve()})})});
 assert.equal(await activeVersion(),current,'A mismatched shell must not activate');
 assert(await page.locator('#updateNotice').isHidden());
 // Correct HTML alone is insufficient if any asset still belongs to another release.
 mismatch=false;corruptAsset=true;
 await page.evaluate(async()=>{const reg=await navigator.serviceWorker.ready;await reg.update().catch(()=>{});if(reg.installing)await new Promise(resolve=>{const w=reg.installing;if(['redundant','activated'].includes(w.state))resolve();else w.addEventListener('statechange',()=>{if(['redundant','activated'].includes(w.state))resolve()})})});
 assert.equal(await activeVersion(),current,'A mismatched asset must not activate');
 assert(await page.locator('#updateNotice').isHidden());
 // A complete shell and academic assets are insufficient if the deferred
 // optics chunk is corrupted. It must not install a broken offline release.
 corruptAsset=false;
 if(opticalAsset){
  corruptOptics=true;
  await page.evaluate(async()=>{const reg=await navigator.serviceWorker.ready;await reg.update().catch(()=>{});if(reg.installing)await new Promise(resolve=>{const w=reg.installing;if(['redundant','activated'].includes(w.state))resolve();else w.addEventListener('statechange',()=>{if(['redundant','activated'].includes(w.state))resolve()})})});
  assert.equal(await activeVersion(),current,'Corrupted optical asset must not activate');
  assert(await page.locator('#updateNotice').isHidden());
  corruptOptics=false;
 }
 // A new release is found via the permanent manual button, not the test API.
 await page.locator('[data-word="0"]').click();await page.locator('#lexAnalyse').click();
 await page.locator('[data-field="case"][data-value="Nom."]').click();
 const dismissed=new Promise(resolve=>page.once('dialog',async d=>{assert.match(d.message(),/sin guardar/);await d.dismiss();resolve()}));
 await page.locator('#checkUpdate').click();await dismissed;
 await page.locator('#updateNotice').waitFor({state:'visible',timeout:30000});
 assert.equal(await activeVersion(),next);
 assert.equal(await page.locator('meta[name="syntaxis-version"]').getAttribute('content'),current,'Do not silently reload a working exercise');
 assert.equal(await page.locator('#field-case').inputValue(),'Nom.','cancelled update retains draft');
 page.once('dialog',d=>d.accept());await page.locator('#checkUpdate').click();
 await page.waitForFunction(v=>document.querySelector('meta[name="syntaxis-version"]')?.content===v,next);
 assert.equal(await page.locator('textarea').first().inputValue(),'Traducción conservada');
 assert.equal(await page.locator('#field-case').inputValue(),'Nom.','updated shell must recover the draft');
 assert.match(await page.locator('#editorProgress').textContent(),/Borrador recuperado/);
 await page.locator('[data-word="0"]').click();assert.equal(await page.locator('#note').inputValue(),'Anotación conservada');
 await context.setOffline(true);
 await page.locator('#checkUpdate').click();await page.waitForFunction(()=>document.getElementById('updateStatus').textContent.includes('Sin conexión'));
 await page.reload();
 assert.equal(await page.locator('meta[name="syntaxis-version"]').getAttribute('content'),next);
 assert.equal(await page.locator('textarea').first().inputValue(),'Traducción conservada');
 assert.deepEqual(errors,[]);
 console.log('PASS: '+engine+' atomic PWA update, rejection of mismatched HTML and assets, explicit reload, preserved progress and offline new shell.');
 await context.close();
}finally{await browser.close();await new Promise(r=>server.close(r))}
