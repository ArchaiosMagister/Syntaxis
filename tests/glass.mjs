import {chromium,webkit} from 'playwright';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const adapterPath=html.match(/src="(\.\/glass-[a-f0-9]{16}\/adapter\.js)"/)?.[1];
assert.ok(adapterPath,'Build the staged PWA before testing Cristal');
const {readStyle,wantsGlass,STYLE_KEY}=await import(new URL('../'+adapterPath,import.meta.url));
assert.equal(readStyle(),'classic');
assert.equal(readStyle({getItem(){throw Error('disabled')}}),'classic');
assert.equal(readStyle({getItem(key){assert.equal(key,STYLE_KEY);return 'glass';}}),'glass');
assert.equal(wantsGlass('auto',{motion:true}),false);
assert.equal(wantsGlass('glass',{motion:true}),true);
for(const key of ['transparency','contrast','forced'])assert.equal(wantsGlass('glass',{[key]:true}),false);
const engine=process.env.SYNTAXIS_ENGINE||'chromium';
const browser=await ({chromium,webkit}[engine]).launch({headless:true,...(engine==='chromium'?{args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}: {})});
try{
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 const page=await context.newPage(),errors=[];page.on('pageerror',err=>errors.push(err.message));
 await page.goto('http://127.0.0.1:8080/');
 await page.waitForFunction(()=>document.documentElement.dataset.syntaxisStyle==='classic');
 assert.equal(await page.locator('[data-schola-optics-canvas]').count(),0);
 assert.equal(await page.evaluate(()=>performance.getEntriesByType('resource').some(e=>e.name.endsWith('/engine.js'))),false);
 await page.locator('#fullMode').tap();
 await page.locator('[data-word="0"]').tap();await page.locator('#note').fill('Anotación conservada');
 await page.locator('textarea').first().fill('Traducción conservada');
 if(engine==='chromium'){
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
  await context.setOffline(true);
 }
 await page.locator('#helpToggle').tap();
 const picker=page.locator('#glassStyle');assert.equal(await picker.inputValue(),'classic');
 await picker.selectOption('glass');
 await page.waitForFunction(()=>['webgl','fallback'].includes(document.documentElement.dataset.syntaxisOptics),{},{timeout:20000});
 const optical=await page.locator('html').getAttribute('data-syntaxis-optics')==='webgl';
 if(engine==='chromium')assert.equal(optical,true);
 await page.locator('#helpToggle').tap();
 await page.locator('.courseSwitcher').scrollIntoViewIfNeeded();
 if(optical){
  await page.waitForFunction(()=>document.querySelector('.courseSwitcher').dataset.scholaOpticsReady==='tabs');
  assert.ok(await page.locator('.courseSwitcher > canvas').evaluate(canvas=>canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data.some((v,i)=>i%4===3&&v>12)));
 }
 await page.setViewportSize({width:320,height:760});
 await page.locator('#course-grc').tap();assert.equal(await page.locator('body').getAttribute('data-lang'),'grc');
 await page.locator('#course-la').tap();assert.equal(await page.locator('body').getAttribute('data-lang'),'la');
 assert.equal(await page.locator('textarea').first().inputValue(),'Traducción conservada');
 await page.locator('[data-word="0"]').tap();assert.equal(await page.locator('#note').inputValue(),'Anotación conservada');
 await page.locator('#select').tap();await page.locator('[data-word="0"]').tap();await page.locator('[data-word="1"]').tap();
 for(const [key,value] of Object.entries({case:'Nom.',number:'pl.',gender:'m.',function:'Suj.'})){
  await page.locator('[data-field="'+key+'"][data-value="'+value+'"]').tap();
  assert.equal(await page.locator('#field-'+key).inputValue(),value);
 }
 await page.locator('#save').tap();assert.match(await page.locator('#status').textContent(),/2 de 50/);
 assert.equal(await page.locator('#passage [data-schola-optics-canvas],#inspector [data-schola-optics-canvas]').count(),0);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
 await page.reload();await page.waitForFunction(()=>document.documentElement.dataset.syntaxisStyleChoice==='glass');
 assert.match(await page.locator('#status').textContent(),/2 de 50/);
 await page.locator('#helpToggle').tap();
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.waitForFunction(()=>document.querySelectorAll('[data-schola-optics-canvas]').length===0);
 await picker.selectOption('auto');assert.equal(await page.locator('html').getAttribute('data-syntaxis-style'),'classic');
 await picker.selectOption('classic');
 assert.equal(await page.locator('[data-schola-glass-active]').count(),0);
 assert.equal(await page.locator('textarea').first().inputValue(),'Traducción conservada');
 assert.deepEqual(errors,[]);
 await context.close();
 console.log('PASS: '+engine+' Cristal, optical lens, language switch, manual analysis, preserved work and reversible preference.');
}finally{await browser.close();}
