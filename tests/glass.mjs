import {chromium,webkit} from 'playwright';
import assert from 'node:assert/strict';
import {readFileSync,mkdirSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const adapterPath=html.match(/src="(\.\/glass-[a-f0-9]{16}\/adapter\.js)"/)?.[1];
assert.ok(adapterPath,'Build the staged PWA before testing Cristal');
const {readStyle,wantsGlass,STYLE_KEY,privateSnapshot,opticalAlpha,contrastRatio,parseComputedColor,localBox,rimTransition,panelMotion,TOAST_ARRIVE,DISCLOSURE_SPRING,arriveFrames,tapLabelState,glassSwapFrames,isNativeGlassField,fieldLightOffsets,COMMAND_RIMS,isNativeCommandRim,commandRimOffsets,TOUCH_RIMS,CSS_TOUCH_PULSE_MS,touchRimFrames,popoverRimFrames,MAX_OPTICS,MAX_RIMS,MAX_MOTIONS}=await import(new URL('../'+adapterPath,import.meta.url));
assert.deepEqual([MAX_OPTICS,MAX_RIMS,MAX_MOTIONS],[6,3,5]);
assert.equal(tapLabelState('Toque: analizar','true'),'analysis');
assert.equal(tapLabelState('Toque: vocabulario','false'),'vocabulary');
assert.equal(tapLabelState('Toque: analizar','false'),null);
assert.equal(tapLabelState('Unrecognized label','true'),null);
assert.deepEqual(glassSwapFrames(),[{opacity:.93,transform:'translateY(2px)'},{opacity:1,transform:'none'}]);
const denied=new Proxy({}, {get(){throw Error('Private DOM read');}});
const ops=[],ctx={createLinearGradient(...args){ops.push(args);return {addColorStop(...stop){ops.push(stop)}}},save(){},restore(){},fillRect(...args){ops.push(args)}};
privateSnapshot(()=> 'light',()=> 'grc').drawDom(ctx,denied,{origin:{width:120,height:40}});
assert.ok(ops.some(x=>x.join(',')==='0,0,120,40'));
for(const [ink,bg] of [[[245,242,233,1],[53,100,67,1]],[[45,94,145,1],[250,248,241,1]],[[35,35,31,1],[168,209,173,1]]]){
 const a=opticalAlpha(ink,bg);assert.ok(a>0&&a<=.65);
 for(const extreme of [0,255])assert.ok(contrastRatio(ink,bg.slice(0,3).map(v=>v*(1-a)+extreme*a))>=4.5);
}
assert.deepEqual(localBox({left:10,top:20},{left:50,top:24,width:80,height:44},{clientLeft:1}),[39,4,80,44]);
assert.equal(rimTransition([40,4,75,44],[90,4,100,44]),'translate(-50px,0px) scale(0.75,1)');
assert.equal(rimTransition([40,4,75,44],[40,4,75,44]),'translate(0px,0px) scale(1,1)');
for(const invalid of [null,[],[1,2,3],[1,2,0,44],[NaN,2,75,44],[1,2,Infinity,44]])assert.equal(rimTransition(invalid,[90,4,100,44]),null);
assert.equal(rimTransition([1,2,75,44],[0,0,100,0]),null);
assert.equal(readStyle(),'classic');
assert.equal(readStyle({getItem(){throw Error('disabled')}}),'classic');
assert.equal(readStyle({getItem(key){assert.equal(key,STYLE_KEY);return 'glass';}}),'glass');
assert.equal(wantsGlass('auto',{motion:true}),false);
assert.equal(wantsGlass('glass',{motion:true}),true);
for(const key of ['transparency','contrast','forced'])assert.equal(wantsGlass('glass',{[key]:true}),false);

const surfacePath=adapterPath.replace('adapter.js','surface.js'),enginePath=adapterPath.replace('adapter.js','engine.js');
const {createOpticalPull,createTouchTap,TOUCH_PULSE}=await import(new URL('../'+surfacePath,import.meta.url));
const physics=await import(new URL('../'+enginePath,import.meta.url));
const fieldRect={left:10,top:20,width:200,height:40};
assert.deepEqual(fieldLightOffsets(fieldRect,10,20),{x:3,y:2});assert.deepEqual(fieldLightOffsets(fieldRect,210,60),{x:-3,y:-2});assert.equal(fieldLightOffsets(fieldRect,9,40),null);
const native={matches:s=>s==='select:is(#exercisePicker,#glassStyle):not([multiple]):not([size])'};
assert.equal(isNativeGlassField(native),true);assert.equal(isNativeGlassField(null),false);assert.equal(isNativeGlassField({matches:()=>false}),false);
{
 assert.deepEqual(COMMAND_RIMS.split(','),['.courseSwitcher>button','.readingModes>button','#levels>button','#theme','#checkUpdate','#helpToggle','#concentrate','#zoomIn','#zoomOut','#prevSentence','#nextSentence','#legendToggle','#tapMode']);
 const choice={matches:s=>s===COMMAND_RIMS,closest:()=>null,querySelector:()=>null};
 assert.equal(isNativeCommandRim({...choice,querySelector:()=>({})}),false);
 assert.equal(isNativeCommandRim(choice),true);
 assert.equal(isNativeCommandRim({...choice,closest:()=>({})}),false);
 assert.equal(isNativeCommandRim({...choice,matches:()=>false}),false);
 assert.equal(isNativeCommandRim({...choice,matches:()=>true}),false);
 assert.equal(isNativeCommandRim(null),false);
 assert.deepEqual(commandRimOffsets(fieldRect,10,20),{x:5,y:4});
 assert.deepEqual(commandRimOffsets(fieldRect,210,60),{x:-5,y:-4});
 assert.deepEqual(commandRimOffsets(fieldRect,110,40),{x:0,y:0});
 for(const [x,y] of [[9,40],[211,40],[110,19],[110,61],[NaN,40],[110,Infinity]])assert.equal(commandRimOffsets(fieldRect,x,y),null);
 assert.equal(commandRimOffsets({...fieldRect,width:0},10,40),null);
}
const pop=popoverRimFrames(physics.stepSpring,physics.MORPH,{width:320,height:500},{width:80,height:44});
assert.equal(pop.length,41);assert.deepEqual(pop[0],{transform:'scale(0.25000,0.08800)',opacity:0});assert.deepEqual(pop.at(-1),{transform:'scale(1,1)',opacity:0});assert.ok(pop.some(f=>f.opacity>.1));assert.ok(pop.every(f=>f.opacity>=0&&f.opacity<=1));assert.deepEqual(popoverRimFrames(physics.stepSpring,physics.MORPH,{width:0,height:500},{width:80,height:44}),[]);
assert.equal(TOUCH_PULSE,.16);
assert.equal(CSS_TOUCH_PULSE_MS,160);assert.equal(CSS_TOUCH_PULSE_MS,TOUCH_PULSE*1000);
assert.deepEqual(TOUCH_RIMS.split(','),['.readingModes>button','#theme','#concentrate','#zoomIn','#zoomOut','#prevSentence','#nextSentence']);
assert.ok(TOUCH_RIMS.split(',').every(s=>COMMAND_RIMS.split(',').includes(s)));
assert.deepEqual(touchRimFrames().map(f=>f.offset),[0,.18,.50,1]);
assert.ok(touchRimFrames().every(f=>f.opacity>=0&&f.opacity<=.85));
assert.deepEqual(touchRimFrames().at(-1),{offset:1,opacity:0,transform:'none'});
const tap=createTouchTap(),tapRect={left:0,top:0,right:44,bottom:44};
tap.begin(1,20,20,tapRect);tap.move(2,100,100);assert.equal(tap.finish(2,20,20,tapRect),false);assert.equal(tap.finish(1,21,21,tapRect),true);
assert.equal(tap.finish(1,21,21,tapRect),false);
tap.begin(1,20,20,tapRect);tap.move(1,20,40);assert.equal(tap.finish(1,20,20,tapRect),false);
tap.begin(1,20,20,tapRect);tap.cancel(1);assert.equal(tap.finish(1,20,20,tapRect),false);
tap.begin(1,43,20,tapRect);assert.equal(tap.finish(1,45,20,tapRect),false);
tap.begin(1,20,20,tapRect);tap.cancel();assert.equal(tap.finish(1,20,20,tapRect),false);
const gel=createOpticalPull(physics);
const step=(w,h,count=120)=>{for(let i=0;i<count;i++)gel.step(1/60,false,w,h);};
gel.begin(1,20,20,{left:0,top:0,width:44,height:44});
assert.equal(gel.move(2,100,20),false);
assert.equal(gel.move(1,100,20),true);step(44,44);
const drawn=gel.shape(44,44);assert.ok(drawn.x>1&&drawn.x<physics.PULL.smallReach+44*physics.PULL.smallReachPerPx&&drawn.sx>1&&drawn.sy<1);
assert.equal(gel.release(2),false);assert.equal(gel.release(1),true);assert.equal(gel.release(1),false);step(44,44);
assert.deepEqual(gel.shape(44,44),{x:0,y:0,sx:1,sy:1});
gel.begin(1,20,20,{left:0,top:0,width:200,height:44});gel.move(1,100,20);step(200,44);
assert.deepEqual(gel.shape(200,44),{x:0,y:0,sx:1,sy:1});
gel.move(1,260,20);step(200,44);assert.ok(gel.shape(200,44).x>1);
gel.step(1/60,true,200,44);assert.deepEqual(gel.shape(200,44),{x:0,y:0,sx:1,sy:1});

assert.deepEqual(panelMotion('updateNotice',physics.SPRINGS.press),{kind:'notice',spring:TOAST_ARRIVE,seconds:.50});
for(const id of ['help','legend'])assert.deepEqual(panelMotion(id,physics.SPRINGS.press),{kind:'disclosure',spring:DISCLOSURE_SPRING,seconds:.65});
for(const id of ['editor','inspector','results'])assert.deepEqual(panelMotion(id,physics.SPRINGS.press),{kind:'panel',spring:physics.SPRINGS.press,seconds:.42});
assert.deepEqual(TOAST_ARRIVE,{omega:16,zeta:.6});
assert.equal(DISCLOSURE_SPRING.omega,Math.sqrt(300));assert.equal(DISCLOSURE_SPRING.zeta,20/(2*Math.sqrt(300)));
for(const id of ['help','updateNotice']){
 const {spring,seconds}=panelMotion(id,physics.SPRINGS.press);
 const frames=arriveFrames(physics.stepSpring,spring,{seconds});
 assert.deepEqual(frames.at(-1),{opacity:1});
 assert.ok(frames.every(f=>Object.keys(f).length===1&&f.opacity>=.84&&f.opacity<=1));
}
assert.deepEqual(parseComputedColor('color(srgb 0.2 0.4 0.6 / 1)'),[51,102,153,1]);
assert.deepEqual(parseComputedColor('rgb(100% 0% 50% / 50%)'),[255,0,127.5,.5]);
assert.equal(parseComputedColor('color(display-p3 1 0 0)'),null);
assert.equal(parseComputedColor('rgb(0 0 0 / 2)'),null);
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
 // Public text picker: do not read notes or change the current exercise.
 const field=page.locator('#exercisePicker');await field.scrollIntoViewIfNeeded();await field.focus();
 const snapshot=()=>field.evaluate(n=>({w:n.offsetWidth,h:n.offsetHeight,arrow:getComputedStyle(n).backgroundImage,shadow:getComputedStyle(n).boxShadow,value:n.value,focused:n===document.activeElement}));
 const beforeField=await snapshot(),fr=await field.boundingBox();assert.ok(fr&&fr.width>12&&fr.height>8);
 assert.ok(await field.evaluate(n=>!getComputedStyle(n).transitionProperty.split(',').map(s=>s.trim()).some(s=>s==='all'||s==='box-shadow')));
 const pointer=async(type,x,y,pointerType='mouse')=>field.dispatchEvent(type,{pointerType,isPrimary:true,pointerId:7,button:0,clientX:x,clientY:y,bubbles:true});
 const fy=fr.y+fr.height/2,fl=fr.x+4,fx=fr.x+fr.width-4;
 await pointer('pointermove',fl,fy);
 await page.waitForFunction(()=>parseFloat(document.querySelector('#exercisePicker').style.getPropertyValue('--sy-field-light-x'))>2);
 const lit=await snapshot();assert.notEqual(lit.shadow,beforeField.shadow);assert.deepEqual({...lit,shadow:beforeField.shadow},beforeField);
 await pointer('pointermove',fx,fy);await page.waitForFunction(()=>parseFloat(document.querySelector('#exercisePicker').style.getPropertyValue('--sy-field-light-x'))< -2);
 assert.notEqual((await snapshot()).shadow,lit.shadow);
 await pointer('pointerout',fx,fy);await page.waitForFunction(()=>!document.querySelector('[data-syntaxis-field-glint]'));assert.deepEqual(await snapshot(),beforeField);
 await pointer('pointerdown',fl,fy,'touch');await page.waitForFunction(()=>document.querySelector('#exercisePicker').hasAttribute('data-syntaxis-field-glint'));
 await pointer('pointercancel',fl,fy,'touch');await page.waitForFunction(()=>!document.querySelector('[data-syntaxis-field-glint]'));
 await field.blur();
 {
  // The reading group has the native selection contour, not a WebGL host.
  // Check the actual reflected shadow without changing the current reading.
  const command=page.locator('#sentenceMode');
  await command.scrollIntoViewIfNeeded();
  await page.waitForFunction(()=>{const n=document.querySelector('.readingModes [data-syntaxis-rim-ring]');return n&&!n.getAnimations().length;});
  await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  const inspect=()=>command.evaluate(n=>{const s=getComputedStyle(n),r=n.getBoundingClientRect();return {geometry:[r.x,r.y,r.width,r.height],fill:s.backgroundColor,image:s.backgroundImage,ink:s.color,selected:n.getAttribute('aria-pressed'),shadow:s.boxShadow};});
  const initial=await inspect(),box=await command.boundingBox();assert.ok(box&&box.width>12&&box.height>12);
  const event=(type,x,y,pointerType='mouse')=>command.dispatchEvent(type,{pointerType,isPrimary:true,pointerId:11,button:0,clientX:x,clientY:y,bubbles:true});
  const waitLight=sign=>page.waitForFunction(sign=>{
   const n=document.querySelector('#sentenceMode');
   if(!n?.hasAttribute('data-syntaxis-command-glint'))return false;
   const offset=getComputedStyle(n).boxShadow.match(/(-?\d+(?:\.\d+)?)px\s+(-?\d+(?:\.\d+)?)px/);
   return parseFloat(n.style.getPropertyValue('--sy-command-rim-x'))*sign>3&&offset&&Number(offset[1])*sign>2;
  },sign);
  await event('pointermove',box.x+4,box.y+4);await waitLight(1);
  const firstLight=await inspect();assert.notEqual(firstLight.shadow,initial.shadow);assert.deepEqual({...firstLight,shadow:initial.shadow},initial);
  await event('pointermove',box.x+box.width-4,box.y+box.height-4);await waitLight(-1);
  const secondLight=await inspect();assert.notEqual(secondLight.shadow,firstLight.shadow);assert.deepEqual({...secondLight,shadow:initial.shadow},initial);
  await capture('reflejo-selector');
  await event('pointerout',box.x+box.width-4,box.y+box.height-4);
  await page.waitForFunction(()=>!document.querySelector('[data-syntaxis-command-glint]')&&!document.querySelector('#sentenceMode').style.getPropertyValue('--sy-command-rim-x'));
  await event('pointerdown',box.x+4,box.y+4,'touch');
  await page.waitForFunction(()=>document.querySelector('#sentenceMode').hasAttribute('data-syntaxis-command-glint'));
  await event('pointercancel',box.x+4,box.y+4,'touch');
  await page.waitForFunction(()=>!document.querySelector('[data-syntaxis-command-glint]'));
  await event('pointermove',box.x+box.width-4,box.y+box.height-4,'touch');
  await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  assert.equal(await page.locator('[data-syntaxis-command-glint]').count(),0);
 }
 await page.locator('.courseSwitcher').scrollIntoViewIfNeeded();
 if(optical){
  await page.waitForFunction(()=>document.querySelector('.courseSwitcher').dataset.scholaOpticsReady==='tabs');
  assert.ok(await page.locator('.courseSwitcher > canvas').evaluate(canvas=>canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data.some((v,i)=>i%4===3&&v>12)));
  const guards=await page.locator('.courseSwitcher > canvas').evaluate(canvas=>{
   const body=document.body,lang=body.dataset.lang,dark=body.classList.contains('dark');
   body.classList.toggle('dark',!dark);const staleTheme=getComputedStyle(canvas).visibility==='hidden';body.classList.toggle('dark',dark);
   body.dataset.lang=lang==='grc'?'la':'grc';const staleCourse=getComputedStyle(canvas).visibility==='hidden';body.dataset.lang=lang;
   return {staleTheme,staleCourse};
  });
  assert.deepEqual(guards,{staleTheme:true,staleCourse:true});
 }

 // Exercise the compiled surface's native pointer integration, including
 // cancellation, without clicking an academic command or moving its host.
 const pullAudit=await page.evaluate(async path=>{
  const {mountGlassSurface}=await import(path),api=await import(path.replace('surface.js','engine.js'));
  const button=document.createElement('button');button.textContent='Óptica';button.type='button';
  Object.assign(button.style,{position:'fixed',left:'60px',top:'60px',width:'44px',height:'44px',zIndex:'9999'});
  document.body.append(button);let view,wakes=0;
  const engine={resolveColor:()=>[245,245,245,1],add:v=>{view=v;},remove(){},wake(){wakes++;},light(){}};
  const painter={drawDom(){},drawAround(){}};
  const session=mountGlassSurface(button,'button',engine,api,painter,{opticalPull:true,captureRoot:button,theme:()=> 'light'});
  if(!session)throw Error('elastic button not mounted');
  const event=(type,id,x,y,buttons,pointerType='mouse')=>new PointerEvent(type,{bubbles:true,pointerType,pointerId:id,isPrimary:true,clientX:x,clientY:y,button:0,buttons});
  const run=()=>{for(let i=0;i<120;i++)view.step(1/60,false);};
  try{
   view.visible=true;
   // Let initial ResizeObserver measure settle before simulating a press.
   await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
   const rect=button.getBoundingClientRect(),initial=view.lens(true);
   const beforeIdle=wakes;
   for(let i=0;i<30;i++)window.dispatchEvent(event('pointermove',1,rect.left+i,rect.top,0));
   window.dispatchEvent(event('pointerup',8,rect.left,rect.top,0));
   const idle=wakes===beforeIdle;
   button.dispatchEvent(event('pointerdown',1,rect.left+22,rect.top+22,1));
   window.dispatchEvent(event('pointermove',1,rect.right+50,rect.top+22,1));run();
   const moved=view.lens(true),after=button.getBoundingClientRect();
   const beforeOther=wakes;
   window.dispatchEvent(event('pointercancel',8,rect.right+50,rect.top+22,0));
   window.dispatchEvent(event('pointermove',1,rect.right+50,rect.top+22,1));
   const otherIdle=wakes===beforeOther;
   const fixed=rect.left===after.left&&rect.top===after.top&&rect.width===after.width&&rect.height===after.height&&!button.style.translate&&!button.style.scale;
   window.dispatchEvent(event('pointercancel',1,rect.right+50,rect.top+22,0));run();
   const rest=view.lens(true);
   button.dispatchEvent(event('pointerdown',2,rect.left+22,rect.top+22,1,'touch'));
   window.dispatchEvent(event('pointermove',2,rect.right+50,rect.top+22,1,'touch'));run();
   const touch=view.lens(true);window.dispatchEvent(event('pointerup',2,rect.right+50,rect.top+22,0,'touch'));run();
   const restTouch=view.lens(true);
   const cx=rect.left+22,cy=rect.top+22;
   let clicks=0;button.addEventListener('click',()=>clicks++);
   const startTouch=id=>button.dispatchEvent(event('pointerdown',id,cx,cy,1,'touch'));
   const endTouch=id=>button.dispatchEvent(event('pointerup',id,cx,cy,0,'touch'));
   const sizeAfter=()=>{for(let i=0;i<5;i++)view.step(1/60,false);return view.lens(true);};
   startTouch(3);endTouch(3);const echoed=sizeAfter();
   const pulse=echoed.hx>restTouch.hx+.1&&Math.abs(echoed.cx-restTouch.cx)<.01;
   run();const echoRest=view.lens(true);
   const pulseSettled=Math.abs(echoRest.hx-restTouch.hx)<.01;
   startTouch(4);window.dispatchEvent(event('pointercancel',4,cx,cy,0,'touch'));
   const cancelled=Math.abs(sizeAfter().hx-restTouch.hx)<.01;run();
   startTouch(5);button.dispatchEvent(event('pointermove',5,cx+15,cy,1,'touch'));endTouch(5);
   const dragged=Math.abs(sizeAfter().hx-restTouch.hx)<.01;run();
   startTouch(6);window.dispatchEvent(new Event('scroll'));endTouch(6);
   const scrolled=Math.abs(sizeAfter().hx-restTouch.hx)<.01;run();
   startTouch(7);endTouch(7);view.step(1/60,true);
   const still=Math.abs(view.lens(true).hx-restTouch.hx)<.01;run();
   startTouch(8);button.disabled=true;endTouch(8);
   const disabled=Math.abs(sizeAfter().hx-restTouch.hx)<.01;button.disabled=false;run();
   const endRect=button.getBoundingClientRect();
   return {idle,otherIdle,pulled:moved.cx>initial.cx+1,fixed,settled:Math.abs(rest.cx-initial.cx)<.01,touchFixed:Math.abs(touch.cx-initial.cx)<.01,pulse,pulseSettled,cancelled,dragged,scrolled,still,disabled,native:button.textContent==='Óptica'&&clicks===0&&endRect.width===rect.width&&endRect.height===rect.height};
  }finally{session.dispose();button.remove();}
 },surfacePath);
 assert.deepEqual(pullAudit,{idle:true,otherIdle:true,pulled:true,fixed:true,settled:true,touchFixed:true,pulse:true,pulseSettled:true,cancelled:true,dragged:true,scrolled:true,still:true,disabled:true,native:true});
 // Audit actual help/legend opening and native update notice using only
 // existing controls and a synthetic availability flag, not network/update.
 const panelAudit=async(id,trigger,kind,seconds)=>{
  await page.evaluate(id=>{
   const n=document.getElementById(id),audit={kind:null,duration:null};
   window.__panelAudit=audit;
   const read=()=>{
    if(!n.dataset.syntaxisMotion)return;
    audit.kind=n.dataset.syntaxisMotion;
    const ring=n.querySelector(':scope > [data-syntaxis-popup-clip] > [data-syntaxis-popup-ring]');
    audit.duration=(ring||n).getAnimations().find(a=>a.effect?.target===(ring||n))?.effect.getTiming().duration;
    if(ring){const clip=ring.parentElement,s=getComputedStyle(n),r=n.getBoundingClientRect();
     audit.rim={inert:clip.inert,aria:clip.getAttribute('aria-hidden'),pointer:getComputedStyle(clip).pointerEvents,contained:getComputedStyle(clip).contain.includes('paint'),opacity:s.opacity,transform:s.transform,w:r.width,h:r.height};}
   };
   const observer=new MutationObserver(read);observer.observe(n,{attributes:true,attributeFilter:['data-syntaxis-motion']});read();
   window.__stopPanelAudit=()=>observer.disconnect();
  },id);
  await trigger();
  await page.waitForFunction(()=>window.__panelAudit?.kind);
  const audit=await page.evaluate(()=>window.__panelAudit),{rim,...timing}=audit;
  assert.deepEqual(timing,{kind,duration:seconds*1000});
  if(kind==='popup-rim'){
   assert.ok(rim);const {w,h,...rest}=rim;assert.ok(w>0&&h>0);
   assert.deepEqual(rest,{inert:true,aria:'true',pointer:'none',contained:true,opacity:'1',transform:'none'});
  }
  assert.equal(await page.locator('#'+id).evaluate(n=>!n.hidden&&getComputedStyle(n).transform==='none'),true);
  await page.waitForFunction(id=>!document.getElementById(id).hasAttribute('data-syntaxis-motion')&&!document.getElementById(id).querySelector('[data-syntaxis-popup-clip]'),id);
  if(rim)assert.deepEqual(await page.locator('#'+id).evaluate(n=>{const r=n.getBoundingClientRect();return [r.width,r.height];}),[rim.w,rim.h]);
  await page.evaluate(()=>{window.__stopPanelAudit();delete window.__stopPanelAudit;delete window.__panelAudit;});
 };
 await panelAudit('help',()=>page.locator('#helpToggle').tap(),'popup-rim',.65);
 await page.locator('#helpToggle').tap();
 assert.equal(await page.locator('#help').evaluate(n=>n.hidden),true);
 await page.locator('#legendToggle').scrollIntoViewIfNeeded();
 await panelAudit('legend',()=>page.locator('#legendToggle').tap(),'popup-rim',.65);
 await page.locator('#legendToggle').tap();
 assert.equal(await page.locator('#legend').evaluate(n=>n.hidden),true);
 // A genuine toggle must keep the original action, accessible label and
 // button geometry while its single existing text node animates.
 const tapButton=page.locator('#tapMode');
 await tapButton.scrollIntoViewIfNeeded();await tapButton.blur();
 await page.mouse.move(1,1);
 await page.waitForFunction(()=>!document.querySelector('[data-syntaxis-swap-label],[data-syntaxis-command-glint]'));
 {
  // Native utility button: it is not an optical host. Preserve the label
  // and its action until the existing real GlassSwap test below.
  const stable=await tapButton.evaluate(n=>new Promise(resolve=>{
   let last='',count=0,frames=0;
   const tick=()=>{const r=n.getBoundingClientRect(),v=visualViewport,key=[r.left,r.top,r.width,r.height,scrollX,scrollY,v?.offsetLeft,v?.offsetTop,v?.width,v?.height].map(x=>Number(x||0).toFixed(2)).join('/');
    count=last===key?count+1:0;last=key;
    if(count>=6||++frames>=180)resolve({stable:count>=6,w:r.width,h:r.height,visible:r.left<innerWidth&&r.right>0&&r.top<innerHeight&&r.bottom>0});else requestAnimationFrame(tick);
   };requestAnimationFrame(tick);
  }));
  assert.ok(stable.stable&&stable.visible&&stable.w>12&&stable.h>12,JSON.stringify(stable));
  const inspect=()=>tapButton.evaluate(n=>{const s=getComputedStyle(n),r=n.getBoundingClientRect(),range=document.createRange();range.selectNodeContents(n);const q=range.getBoundingClientRect();return {geometry:[r.x,r.y,r.width,r.height],label:[q.x-r.x,q.y-r.y,q.width,q.height],fill:s.backgroundColor,image:s.backgroundImage,ink:s.color,selected:n.getAttribute('aria-pressed'),name:n.getAttribute('aria-label'),text:n.textContent,shadow:s.boxShadow,canvas:!!n.querySelector('[data-schola-optics-canvas]')};});
  const pointer=(type,side,pointerType='mouse')=>tapButton.evaluate((n,{type,side,pointerType})=>{
   const r=n.getBoundingClientRect(),ratio=side==='left'?.1:.9;
   n.dispatchEvent(new PointerEvent(type,{bubbles:true,isPrimary:true,pointerType,pointerId:73,button:0,clientX:r.left+r.width*ratio,clientY:r.top+r.height*ratio}));
  },{type,side,pointerType});
  const waitLight=async sign=>{
   try{await page.waitForFunction(sign=>{
    const n=document.querySelector('#tapMode');if(!n?.hasAttribute('data-syntaxis-command-glint'))return false;
    const x=parseFloat(n.style.getPropertyValue('--sy-command-rim-x')),y=parseFloat(n.style.getPropertyValue('--sy-command-rim-y'));
    const offset=getComputedStyle(n).boxShadow.match(/(-?\d+(?:\.\d+)?)px\s+(-?\d+(?:\.\d+)?)px/);
    return x*sign>3&&y*sign>2&&offset&&Math.abs(Number(offset[1])-x)<.35&&Math.abs(Number(offset[2])-y)<.35;
   },sign,{timeout:10000});}
   catch(error){throw Error(engine+' native touch-mode reflection '+sign+': '+JSON.stringify(await inspect()),{cause:error});}
  };
  const initial=await inspect();assert.equal(initial.canvas,false);
  await pointer('pointermove','left');await waitLight(1);const left=await inspect();
  await pointer('pointermove','right');await waitLight(-1);const right=await inspect();
  assert.notEqual(left.shadow,initial.shadow);assert.notEqual(left.shadow,right.shadow);
  for(const sample of [left,right]){
   for(const key of ['geometry','label'])assert.ok(sample[key].every((v,i)=>Math.abs(v-initial[key][i])<.75),JSON.stringify({initial,sample}));
   for(const key of ['fill','image','ink','selected','name','text','canvas'])assert.equal(sample[key],initial[key]);
  }
  await capture('reflejo-toque');
  await tapButton.focus();await page.waitForFunction(()=>!document.querySelector('[data-syntaxis-command-glint]'));await tapButton.blur();
  await pointer('pointerdown','left','touch');await page.waitForFunction(()=>document.querySelector('#tapMode').hasAttribute('data-syntaxis-command-glint'));
  await pointer('pointercancel','left','touch');await page.waitForFunction(()=>!document.querySelector('[data-syntaxis-command-glint]'));
  await pointer('pointermove','right','touch');await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  assert.equal(await tapButton.getAttribute('data-syntaxis-command-glint'),null);
  assert.equal(await tapButton.getAttribute('aria-pressed'),initial.selected);
  assert.equal(await page.locator('textarea').first().inputValue(),'Traducción conservada');
 }
 const originalTap=await tapButton.getAttribute('aria-pressed');
 await page.evaluate(()=>{
  const button=document.querySelector('#tapMode');
  window.__swapAudit=null;
  const read=()=>{
   const label=button.querySelector(':scope > [data-syntaxis-swap-label]'),animation=label?.getAnimations()[0];
   if(!label||!animation)return;
   window.__swapAudit={text:button.textContent,label:label.textContent,children:button.childNodes.length,pressed:button.getAttribute('aria-pressed'),name:button.getAttribute('aria-label'),duration:animation.effect.getTiming().duration,width:button.offsetWidth,height:button.offsetHeight,pointer:getComputedStyle(label).pointerEvents};
  };
  const observer=new MutationObserver(read);observer.observe(button,{childList:true,subtree:true});
  window.__stopSwapAudit=()=>observer.disconnect();
 });
 await tapButton.tap();
 await page.waitForFunction(()=>window.__swapAudit!==null);
 const audit=await page.evaluate(()=>window.__swapAudit);
 const changedTap=originalTap==='true'?'false':'true';
 assert.equal(audit.pressed,changedTap);
 assert.equal(audit.text,changedTap==='true'?'Toque: analizar':'Toque: vocabulario');
 assert.equal(audit.text,audit.label);assert.equal(audit.children,1);
 assert.equal(audit.name,'Cambiar acción al tocar una palabra');assert.equal(audit.duration,380);assert.equal(audit.pointer,'none');
 await page.waitForFunction(()=>!document.querySelector('[data-syntaxis-swap-label]'));
 assert.deepEqual(await tapButton.evaluate(n=>[n.offsetWidth,n.offsetHeight,n.textContent,n.childNodes.length]),[audit.width,audit.height,audit.text,1]);
 await page.evaluate(()=>{window.__stopSwapAudit();delete window.__swapAudit;delete window.__stopSwapAudit;});
 // Reduced motion still performs the real toggle without an animated label.
 await page.emulateMedia({reducedMotion:'reduce'});
 await tapButton.tap();assert.equal(await tapButton.getAttribute('aria-pressed'),originalTap);
 await page.waitForFunction(()=>!document.querySelector('[data-syntaxis-swap-label]')&&!document.querySelector('[data-schola-optics-canvas]'));
 await page.emulateMedia({reducedMotion:'no-preference'});
 const notice=page.locator('#updateNotice');
 const wasHidden=await notice.evaluate(n=>n.hidden);
 if(wasHidden){
  // Make the existing public status visible, without changing its text or
  // invoking the real update/reload action.
  await page.locator('#helpToggle').scrollIntoViewIfNeeded();
  await page.evaluate(()=>window.scrollTo(0,0));
  await panelAudit('updateNotice',()=>notice.evaluate(n=>{n.hidden=false;}),'notice',.50);
  await notice.evaluate(n=>{n.hidden=true;});
 }
 await page.locator('.courseSwitcher').scrollIntoViewIfNeeded();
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
 await page.setViewportSize({width:834,height:1194});await page.locator('.courseSwitcher').scrollIntoViewIfNeeded();await verifyRims();
 // Interrupt a real native selection at a deterministic point of its
 // first spring. The next animation must begin from the actual painted
 // geometry (not from the old destination, which would visibly jump).
 await page.locator('.readingModes').scrollIntoViewIfNeeded();
 await page.waitForFunction(()=>{const ring=document.querySelector('.readingModes [data-syntaxis-rim-ring]');return ring&&!ring.getAnimations().length&&document.querySelector('#fullMode').getAttribute('aria-pressed')==='true';});
 await page.evaluate(()=>{
  const group=document.querySelector('.readingModes');
  const box=node=>{const r=node.getBoundingClientRect(),g=group.getBoundingClientRect();return [r.left-g.left,r.top-g.top,r.width,r.height];};
  const seen=new WeakSet();window.__rimAudit={initial:box(group.querySelector('[data-syntaxis-rim-ring]')),samples:[]};
  const observer=new MutationObserver(()=>{
   const ring=group.querySelector('[data-syntaxis-rim-ring]'),a=ring?.getAnimations()[0];
   if(!a||seen.has(a)||window.__rimAudit.samples.length>=2)return;
   seen.add(a);a.pause();a.currentTime=window.__rimAudit.samples.length===0?110:0;
   const selected=group.querySelector('#autoMode[aria-pressed="true"]')||group.querySelector('button[aria-pressed="true"]');
   window.__rimAudit.samples.push({actual:box(ring),target:box(selected),selected:selected.id,duration:a.effect.getTiming().duration,inert:ring.parentNode.inert,pointer:getComputedStyle(ring).pointerEvents});
  });observer.observe(group,{attributes:true,attributeFilter:['style']});
  window.__stopRimAudit=()=>observer.disconnect();
 });
 await page.locator('#sentenceMode').tap();
 await page.waitForFunction(()=>window.__rimAudit.samples.length===1);
 await page.locator('#fullMode').tap();
 await page.waitForFunction(()=>window.__rimAudit.samples.length===2);
 const continuity=await page.evaluate(()=>window.__rimAudit),[first,second]=continuity.samples;
 assert.equal(first.selected,'sentenceMode');assert.equal(second.selected,'fullMode');
 assert.equal(first.duration,440);assert.equal(second.duration,440);
 assert.ok(first.inert&&second.inert&&first.pointer==='none'&&second.pointer==='none');
 const diff=(a,b)=>Math.max(...a.map((v,i)=>Math.abs(v-b[i])));
 assert.ok(diff(first.actual,continuity.initial)>1&&diff(first.actual,first.target)>1,JSON.stringify(continuity));
 assert.ok(diff(first.actual,second.actual)<1.5,'Selection rim jumped: '+JSON.stringify(continuity));
 assert.equal(await page.locator('#fullMode').getAttribute('aria-pressed'),'true');
 await page.evaluate(()=>{
  window.__stopRimAudit();delete window.__stopRimAudit;delete window.__rimAudit;
  document.querySelector('.readingModes [data-syntaxis-rim-ring]').getAnimations()[0]?.play();
 });
 await page.waitForFunction(()=>{const ring=document.querySelector('.readingModes [data-syntaxis-rim-ring]'),button=document.querySelector('#fullMode'),a=ring.getBoundingClientRect(),b=button.getBoundingClientRect();return !ring.getAnimations().length&&Math.abs(a.x-b.x)<1&&Math.abs(a.width-b.width)<1;});
 assert.equal(await page.locator('textarea').first().inputValue(),'Traducción conservada');
 await capture('latino-ipad');
 await page.setViewportSize({width:320,height:760});await verifyRims();
 await page.locator('#course-grc').tap();assert.equal(await page.locator('body').getAttribute('data-lang'),'grc');
 await verifyRims();
 if(optical)await page.waitForFunction(()=>document.querySelector('.courseSwitcher[data-syntaxis-optical-language="grc"][data-schola-optics-ready="tabs"]')&&[...document.querySelectorAll('[data-syntaxis-optical-language]')].every(n=>n.dataset.syntaxisOpticalLanguage==='grc'));
 await capture('griego-movil');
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
 // The renderer intentionally allocates no lenses to off-screen hosts.
 // Bring the course group into view after the inspector/editing workflow.
 await page.locator('.courseSwitcher').scrollIntoViewIfNeeded();
 await verifyRims();
 assert.ok(await page.locator('.courseSwitcher button').evaluateAll(nodes=>nodes.every(n=>!getComputedStyle(n).transitionProperty.split(',').map(s=>s.trim()).some(s=>s==='background-color'||s==='all'))));
 if(optical){
  try{
   await page.waitForFunction(()=>document.querySelector('.courseSwitcher[data-syntaxis-optical-theme="dark"][data-schola-optics-ready="tabs"]')&&[...document.querySelectorAll('[data-syntaxis-optical-theme]')].every(n=>n.dataset.syntaxisOpticalTheme==='dark'));
  }catch(error){
   const state=await page.evaluate(()=>{
    const host=document.querySelector('.courseSwitcher'),r=host.getBoundingClientRect();
    return {optics:document.documentElement.dataset.syntaxisOptics,theme:host.dataset.syntaxisOpticalTheme,ready:host.dataset.scholaOpticsReady,viewport:[innerWidth,innerHeight],rect:[r.left,r.top,r.right,r.bottom],editorHidden:document.querySelector('#editor').hidden,writing:document.body.matches('.writingTranslation,.writingNote'),buttons:[...host.querySelectorAll('button')].map(n=>({ink:getComputedStyle(n).color,fill:getComputedStyle(n).backgroundColor})),background:getComputedStyle(host).backgroundColor};
   });throw Error('Dark course lens not rebuilt: '+JSON.stringify(state),{cause:error});
  }
 }
 await capture('oscuro-movil');
 await page.reload();await page.waitForFunction(()=>document.documentElement.dataset.syntaxisStyleChoice==='glass');
 assert.match(await page.locator('#status').textContent(),/2 de 50/);
 await page.locator('#helpToggle').tap();
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.waitForFunction(()=>document.querySelectorAll('[data-schola-optics-canvas]').length===0);
 await picker.selectOption('auto');assert.equal(await page.locator('html').getAttribute('data-syntaxis-style'),'classic');
 await picker.selectOption('classic');
 await page.waitForFunction(()=>!document.querySelector('[data-schola-glass-active],[data-syntaxis-rim-clip],[data-syntaxis-motion],[data-syntaxis-gleam],[data-syntaxis-swap-label],[data-syntaxis-field-glint],[data-syntaxis-command-glint],[data-syntaxis-popup-clip],[data-syntaxis-popup-static],[data-syntaxis-touch-clip],[data-syntaxis-touch-static]'));
 assert.equal(await page.locator('textarea').first().inputValue(),'Traducción conservada');
 assert.deepEqual(errors,[]);
 await context.close();
 // Real no-WebGL browser context, without overriding the adapter or
 // disabling motion. The existing native theme button must receive the
 // same reflection in the fallback and retain its genuine theme action.
 const fallback=await browser.newContext({viewport:{width:820,height:1180},hasTouch:true});
 try{
  await fallback.addInitScript(()=>{
   const native=HTMLCanvasElement.prototype.getContext;
   HTMLCanvasElement.prototype.getContext=function(type,...args){if(/^webgl|experimental-webgl/.test(type))return null;return native.call(this,type,...args);};
  });
  const plain=await fallback.newPage(),fallbackErrors=[];plain.on('pageerror',err=>fallbackErrors.push(err.message));
  await plain.goto('http://127.0.0.1:8080/');
  await plain.waitForFunction(()=>document.documentElement.dataset.syntaxisStyle==='classic');
  await plain.locator('#helpToggle').tap();await plain.locator('#glassStyle').selectOption('glass');
  await plain.waitForFunction(()=>document.documentElement.dataset.syntaxisOptics==='fallback',{},{timeout:20000});
  await plain.locator('#helpToggle').tap();
  const button=plain.locator('#theme');await button.scrollIntoViewIfNeeded();await button.blur();await plain.mouse.move(1,1);
  await plain.waitForFunction(()=>!document.querySelector('[data-syntaxis-command-glint],[data-syntaxis-popup-clip]'));
  await plain.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  const get=()=>button.evaluate(n=>{const s=getComputedStyle(n),r=n.getBoundingClientRect();return {geometry:[r.x,r.y,r.width,r.height],fill:s.backgroundColor,image:s.backgroundImage,ink:s.color,label:n.textContent,shadow:s.boxShadow,dark:document.body.classList.contains('dark'),optics:n.dataset.scholaOpticsReady||null};});
  const original=await get();
  assert.equal(original.optics,null);
  await button.evaluate(n=>{const r=n.getBoundingClientRect();n.dispatchEvent(new PointerEvent('pointermove',{pointerType:'mouse',isPrimary:true,pointerId:88,bubbles:true,clientX:r.x+r.width*.1,clientY:r.y+r.height*.1}));});
  await plain.waitForFunction(()=>{const n=document.querySelector('#theme');const x=parseFloat(n.style.getPropertyValue('--sy-command-rim-x')),m=getComputedStyle(n).boxShadow.match(/(-?\d+(?:\.\d+)?)px\s+(-?\d+(?:\.\d+)?)px/);return n.hasAttribute('data-syntaxis-command-glint')&&x>3&&m&&Math.abs(Number(m[1])-x)<.35;});
  const lit=await get();assert.notEqual(lit.shadow,original.shadow);assert.deepEqual({...lit,shadow:original.shadow},original);
  await plain.screenshot({path:'../glass-screenshots/'+engine+'-reflejo-sin-webgl.png',animations:'disabled'});
  // A full touch between rendering frames must still produce a visible
  // inert echo, without calling the real theme button's click handler.
  const touchAudit=await button.evaluate(n=>{
   const r=n.getBoundingClientRect(),box=()=>{const q=n.getBoundingClientRect(),s=getComputedStyle(n);return {geometry:[q.x,q.y,q.width,q.height],fill:s.backgroundColor,ink:s.color,label:n.textContent,transform:s.transform,opacity:s.opacity,dark:document.body.classList.contains('dark')};};
   const before=box(),event=(type,id,x=r.left+r.width/2,y=r.top+r.height/2,primary=true,target=n)=>target.dispatchEvent(new PointerEvent(type,{bubbles:true,pointerType:'touch',pointerId:id,isPrimary:primary,button:0,clientX:x,clientY:y}));
   let clicks=0;const listener=()=>clicks++;n.addEventListener('click',listener);
   try{
    event('pointerdown',91);event('pointerup',91);
    const clip=n.querySelector(':scope>[data-syntaxis-touch-clip]'),ring=clip?.firstElementChild,a=ring?.getAnimations()[0];
    if(!a)return {missing:true,before,style:document.documentElement.dataset.syntaxisStyle,optics:document.documentElement.dataset.syntaxisOptics,focus:document.activeElement?.tagName};
    a.pause();a.currentTime=55;
    return {before,after:box(),duration:a.effect.getTiming().duration,opacity:Number(getComputedStyle(ring).opacity),transform:getComputedStyle(ring).transform,inert:clip.inert,aria:clip.getAttribute('aria-hidden'),pointer:getComputedStyle(clip).pointerEvents,contained:getComputedStyle(clip).contain.includes('paint'),clicks,count:document.querySelectorAll('[data-syntaxis-touch-clip]').length};
   }finally{n.removeEventListener('click',listener);}
  });
  assert.ok(!touchAudit.missing,JSON.stringify(touchAudit));assert.deepEqual(touchAudit.after,touchAudit.before);
  assert.equal(touchAudit.duration,160);assert.ok(touchAudit.opacity>.2&&touchAudit.transform!=='none');
  assert.equal(touchAudit.inert,true);assert.equal(touchAudit.aria,'true');assert.equal(touchAudit.pointer,'none');assert.equal(touchAudit.contained,true);assert.equal(touchAudit.clicks,0);assert.equal(touchAudit.count,1);
  await plain.screenshot({path:'../glass-screenshots/'+engine+'-eco-tactil-css.png',animations:'allow'});
  await button.evaluate(n=>n.querySelector('[data-syntaxis-touch-ring]')?.getAnimations()[0]?.play());
  await plain.waitForFunction(()=>!document.querySelector('[data-syntaxis-touch-clip],[data-syntaxis-touch-static]'));
  const rejected=await button.evaluate(n=>{
   const r=n.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,counts=[];
   const event=(type,id,dx=0,primary=true,target=n)=>target.dispatchEvent(new PointerEvent(type,{bubbles:true,pointerType:'touch',pointerId:id,isPrimary:primary,button:0,clientX:x+dx,clientY:y}));
   const check=()=>counts.push(document.querySelectorAll('[data-syntaxis-touch-clip]').length);
   event('pointerdown',92);event('pointermove',92,15);event('pointermove',92);event('pointerup',92);check();
   event('pointerdown',93);event('pointercancel',93);event('pointerup',93);check();
   event('pointerdown',94);event('pointerdown',95,0,false);event('pointerup',94);check();
   event('pointerdown',96);event('pointerup',96,r.width,true,document.body);check();
   event('pointerdown',97);window.dispatchEvent(new Event('scroll'));event('pointerup',97);check();
   return counts;
  });
  assert.deepEqual(rejected,[0,0,0,0,0]);
  await plain.emulateMedia({reducedMotion:'reduce'});
  await plain.waitForFunction(()=>matchMedia('(prefers-reduced-motion: reduce)').matches&&!document.querySelector('[data-syntaxis-touch-clip]'));
  const reduced=await button.evaluate(n=>{
   const r=n.getBoundingClientRect();
   for(const type of ['pointerdown','pointerup'])n.dispatchEvent(new PointerEvent(type,{bubbles:true,pointerType:'touch',pointerId:98,isPrimary:true,button:0,clientX:r.left+r.width/2,clientY:r.top+r.height/2}));
   return {motion:matchMedia('(prefers-reduced-motion: reduce)').matches,count:document.querySelectorAll('[data-syntaxis-touch-clip]').length};
  });
  assert.deepEqual(reduced,{motion:true,count:0});
  await plain.emulateMedia({reducedMotion:'no-preference'});
  await plain.waitForFunction(()=>!matchMedia('(prefers-reduced-motion: reduce)').matches&&document.documentElement.dataset.syntaxisOptics==='fallback');
  await button.tap();await plain.waitForFunction(dark=>document.body.classList.contains('dark')!==dark,original.dark);
  await plain.waitForFunction(()=>!document.querySelector('[data-syntaxis-touch-clip]'));
  await plain.waitForFunction(()=>!document.querySelector('[data-syntaxis-command-glint]'));
  assert.equal((await get()).dark,!original.dark);
  assert.deepEqual(fallbackErrors,[]);
 }finally{await fallback.close();}
 console.log('PASS: '+engine+' Cristal, optical lens, native CSS fallback, language switch, manual analysis, preserved work and reversible preference.');
}finally{await browser.close();}
