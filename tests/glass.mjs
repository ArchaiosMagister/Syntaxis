import {chromium,webkit} from 'playwright';
import assert from 'node:assert/strict';
import {readFileSync,mkdirSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const adapterPath=html.match(/src="(\.\/glass-[a-f0-9]{16}\/adapter\.js)"/)?.[1];
assert.ok(adapterPath,'Build the staged PWA before testing Cristal');
const {readStyle,wantsGlass,STYLE_KEY,privateSnapshot,opticalAlpha,contrastRatio,localBox,MAX_OPTICS,MAX_RIMS,MAX_MOTIONS}=await import(new URL('../'+adapterPath,import.meta.url));
assert.deepEqual([MAX_OPTICS,MAX_RIMS,MAX_MOTIONS],[6,3,5]);
const denied=new Proxy({}, {get(){throw Error('Private DOM read');}});
const ops=[],ctx={createLinearGradient(...args){ops.push(args);return {addColorStop(...stop){ops.push(stop)}}},save(){},restore(){},fillRect(...args){ops.push(args)}};
privateSnapshot(()=> 'light',()=> 'grc').drawDom(ctx,denied,{origin:{width:120,height:40}});
assert.ok(ops.some(x=>x.join(',')==='0,0,120,40'));
for(const [ink,bg] of [[[245,242,233,1],[53,100,67,1]],[[45,94,145,1],[250,248,241,1]],[[35,35,31,1],[168,209,173,1]]]){
 const a=opticalAlpha(ink,bg);assert.ok(a>0&&a<=.65);
 for(const extreme of [0,255])assert.ok(contrastRatio(ink,bg.slice(0,3).map(v=>v*(1-a)+extreme*a))>=4.5);
}
assert.deepEqual(localBox({left:10,top:20},{left:50,top:24,width:80,height:44},{clientLeft:1}),[39,4,80,44]);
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
 mkdirSync('../glass-screenshots',{recursive:true});
 const capture=async name=>page.screenshot({path:'../glass-screenshots/'+engine+'-'+name+'.png',animations:'disabled'});
 await page.goto('http://127.0.0.1:8080/');
 await page.waitForFunction(()=>document.documentElement.dataset.syntaxisStyle==='classic');
 assert.equal(await page.locator('[data-schola-optics-canvas]').count(),0);
 assert.equal(await page.evaluate(()=>performance.getEntriesByType('resource').some(e=>e.name.endsWith('/engine.js'))),false);
 await page.locator('#fullMode').tap();
 await page.locator('[data-word="0"]').tap();await page.locator('#note').fill('Anotación conservada');
 await page.locator('textarea').first().fill('Traducción conservada');
 await page.locator('textarea').first().blur();
 if(await page.locator('#sheetClose').isVisible())await page.locator('#sheetClose').tap();
 if(engine==='chromium'){
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
  await context.setOffline(true);
 }
 const selectedColors=()=>page.locator('.courseSwitcher button[aria-pressed="true"]').evaluate(n=>({ink:getComputedStyle(n).color,fill:getComputedStyle(n).backgroundColor}));
 const authored=await selectedColors();
 await page.locator('#helpToggle').tap();
 const picker=page.locator('#glassStyle');assert.equal(await picker.inputValue(),'classic');
 await picker.selectOption('glass');
 await page.waitForFunction(()=>['webgl','fallback'].includes(document.documentElement.dataset.syntaxisOptics),{},{timeout:20000});
 const optical=await page.locator('html').getAttribute('data-syntaxis-optics')==='webgl';
 if(engine==='chromium')assert.equal(optical,true);
 await page.locator('#helpToggle').tap();
 await page.locator('.courseSwitcher').scrollIntoViewIfNeeded();
 assert.deepEqual(await selectedColors(),authored);
 await page.waitForFunction(()=>document.querySelector('.courseSwitcher > [data-syntaxis-rim-clip]'));
 assert.equal(await page.locator('#exercisePicker').evaluate(n=>getComputedStyle(n).appearance),'none');
 assert.match(await page.locator('#exercisePicker').evaluate(n=>getComputedStyle(n).boxShadow),/inset/);
 if(optical){
  await page.waitForFunction(()=>document.querySelector('.courseSwitcher').dataset.scholaOpticsReady==='tabs');
  assert.ok(await page.locator('.courseSwitcher > canvas').evaluate(canvas=>canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data.some((v,i)=>i%4===3&&v>12)));
 }
 const verifyRims=async()=>{
  await page.waitForFunction(()=>document.querySelector('.courseSwitcher > [data-syntaxis-rim-clip]'));
  const r=await page.evaluate(()=>{
   const clips=[...document.querySelectorAll('[data-syntaxis-rim-clip]')],hosts=[...document.querySelectorAll('[data-schola-optics-host]')];
   return {count:clips.length,optics:hosts.length,safe:hosts.every(n=>n.matches('.courseSwitcher,#levels,#theme,#checkUpdate,#helpToggle,#concentrate,#zoomIn,#zoomOut,#prevSentence,#nextSentence,#legendToggle,#nextWord')),clipped:clips.every(n=>n.inert&&n.getAttribute('aria-hidden')==='true'&&getComputedStyle(n).contain.includes('paint')&&getComputedStyle(n).pointerEvents==='none'),overflow:document.documentElement.scrollWidth>innerWidth+2};
  });assert.ok(r.count<=3&&r.optics<=6&&r.safe&&r.clipped&&!r.overflow,engine+' '+JSON.stringify(r));
 };
 await page.locator('#autoMode').tap();
 await page.waitForFunction(()=>document.querySelector('#autoMode').getAttribute('aria-pressed')==='true'&&document.querySelector('.readingModes > [data-syntaxis-rim-clip]'));
 const auto=await page.locator('.readingModes').evaluate(n=>{
  const selected=n.querySelector('#autoMode'),ring=n.querySelector('[data-syntaxis-rim-ring]'),a=selected.getBoundingClientRect(),b=ring.getBoundingClientRect();
  return {pressed:n.querySelectorAll('button[aria-pressed="true"]').length,width:Math.abs(a.width-b.width)};
 });
 assert.equal(auto.pressed,2);
 await page.waitForFunction(()=>Math.abs(document.querySelector('#autoMode').getBoundingClientRect().width-document.querySelector('.readingModes [data-syntaxis-rim-ring]').getBoundingClientRect().width)<1);
 await page.locator('#fullMode').tap();
 await page.setViewportSize({width:834,height:1194});await page.locator('.courseSwitcher').scrollIntoViewIfNeeded();await verifyRims();await capture('latino-ipad');
 await page.setViewportSize({width:320,height:760});await verifyRims();
 await page.locator('#course-grc').tap();assert.equal(await page.locator('body').getAttribute('data-lang'),'grc');
 await verifyRims();await capture('griego-movil');
 await page.locator('#course-la').tap();assert.equal(await page.locator('body').getAttribute('data-lang'),'la');
 assert.equal(await page.locator('textarea').first().inputValue(),'Traducción conservada');
 await page.locator('[data-word="0"]').tap();assert.equal(await page.locator('#note').inputValue(),'Anotación conservada');
 await page.locator('#select').tap();await page.locator('[data-word="0"]').tap();await page.locator('[data-word="1"]').tap();
 for(const [key,value] of Object.entries({case:'Nom.',number:'pl.',gender:'m.',function:'Suj.'})){
  await page.locator('[data-field="'+key+'"][data-value="'+value+'"]').tap();
  assert.equal(await page.locator('#field-'+key).inputValue(),value);
 }
 await page.waitForFunction(()=>document.documentElement.dataset.syntaxisOptics==='suspended'&&!document.querySelector('[data-schola-optics-canvas]'));
 await capture('editor-nativo');
 await page.locator('#save').tap();assert.match(await page.locator('#status').textContent(),/2 de 50/);
 assert.equal(await page.locator('#passage [data-schola-optics-canvas],#inspector [data-schola-optics-canvas]').count(),0);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
 if(await page.locator('#sheetClose').isVisible())await page.locator('#sheetClose').tap();
 await page.locator('#theme').tap();assert.equal(await page.locator('body').evaluate(n=>n.classList.contains('dark')),true);
 await verifyRims();await capture('oscuro-movil');
 await page.reload();await page.waitForFunction(()=>document.documentElement.dataset.syntaxisStyleChoice==='glass');
 assert.match(await page.locator('#status').textContent(),/2 de 50/);
 await page.locator('#helpToggle').tap();
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.waitForFunction(()=>document.querySelectorAll('[data-schola-optics-canvas]').length===0);
 await picker.selectOption('auto');assert.equal(await page.locator('html').getAttribute('data-syntaxis-style'),'classic');
 await picker.selectOption('classic');
 await page.waitForFunction(()=>!document.querySelector('[data-schola-glass-active],[data-syntaxis-rim-clip],[data-syntaxis-motion],[data-syntaxis-gleam]'));
 assert.equal(await page.locator('textarea').first().inputValue(),'Traducción conservada');
 assert.deepEqual(errors,[]);
 await context.close();
 console.log('PASS: '+engine+' Cristal, optical lens, language switch, manual analysis, preserved work and reversible preference.');
}finally{await browser.close();}
