import { chromium, webkit } from 'playwright';
import assert from 'node:assert/strict';
const engine=process.env.SYNTAXIS_ENGINE||'chromium';
const browser=await ({chromium,webkit}[engine]).launch({headless:true});
const URL='http://127.0.0.1:8080/';
const errors=[];
const connect=async ctx=>{const p=await ctx.newPage();p.on('pageerror',e=>errors.push(String(e)));p.setDefaultTimeout(10000);await p.goto(URL);return p};
const word=(p,n)=>p.locator('[data-word="'+n+'"]');
const choice=(p,k,v)=>p.locator('[data-field="'+k+'"][data-value="'+v+'"]');
async function choose(p,values,touch=false){for(const [k,v] of Object.entries(values)){const b=choice(p,k,v);await (touch?b.tap():b.click());assert.equal(await p.locator('#field-'+k).inputValue(),v,k)}}
async function status(p,n){assert.match(await p.locator('#status').textContent(),new RegExp('^'+n+' de '))}
async function checkOverflow(p){assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'horizontal overflow')}
async function clickRange(p,from,to){await p.locator('#select').click();await word(p,from).click();await word(p,to).click()}
const nom={case:'Nom.',number:'pl.',gender:'m.',function:'Suj.'};
try{
 const ctx=await browser.newContext({viewport:{width:1366,height:900}});
 await ctx.addInitScript(()=>{if(location.origin==='http://127.0.0.1:8080'&&!localStorage.getItem('syntaxis-v1')){
  localStorage.setItem('syntaxis-v1',JSON.stringify({current:'lat4',exercises:{lat4:{groups:[{id:'legacy',ids:[0,1],m:'Nom. pl. m.',f:'Suj.'}],notes:{miles:'soldado'},translations:['Mi traducción original'],finished:false,self:{}}}}));
 }});
 const p=await connect(ctx);
 await status(p,2);assert.equal(await p.locator('.sentenceBlock:visible').count(),7);
 assert.equal(await p.locator('#inspector').evaluate(e=>getComputedStyle(e).position),'sticky');
 await word(p,0).click();assert.equal(await p.locator('#note').inputValue(),'soldado');
 await p.locator('button.func[data-group="legacy"]').click();assert.equal(await p.locator('#selectedText').textContent(),'Milites Romani');
 await choose(p,{function:'CD'});assert.equal(await p.locator('#previewFunc').textContent(),'CD');
 await p.locator('#save').click();assert.equal(await p.locator('button.func[data-group="legacy"]').textContent(),'CD');
 await p.keyboard.press('Control+z');assert.equal(await p.locator('button.func[data-group="legacy"]').textContent(),'Suj.');
 await p.keyboard.press('Control+Shift+z');assert.equal(await p.locator('button.func[data-group="legacy"]').textContent(),'CD');
 await p.locator('#undo').click();assert.equal(await p.locator('button.func[data-group="legacy"]').textContent(),'Suj.');
 assert.equal(await p.locator('textarea').first().inputValue(),'Mi traducción original');
 // Mouse drag directly, without activating selection mode.
 await word(p,2).evaluate(e=>e.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'}));
 // Wait for pending UI frames and ensure a sticky control is not covering either end.
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const x=await word(p,2).boundingBox(),y=await word(p,3).boundingBox();
 assert(x&&y);
 const hits=await p.evaluate(([x,y])=>[x,y].map(r=>document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('[data-word]')?.dataset.word),[x,y]);
 assert.deepEqual(hits,['2','3'],'drag endpoints must be visible and unobstructed');
 await p.evaluate(()=>{window._pointerTrace=[];for(const type of ['pointerdown','pointermove','pointerup','pointercancel'])document.addEventListener(type,e=>window._pointerTrace.push([type,e.pointerId,e.button,e.target.closest?.('[data-word]')?.dataset.word,document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-word]')?.dataset.word]),true)});
 await p.mouse.move(x.x+x.width/2,x.y+x.height/2);await p.mouse.down();await p.mouse.move(y.x+y.width/2,y.y+y.height/2,{steps:10});await p.mouse.up();
 await p.locator('#editor').waitFor({state:'visible'}).catch(async e=>{throw Error('Drag did not open the editor: '+JSON.stringify(await p.evaluate(()=>window._pointerTrace))+'; '+errors.join('; '),{cause:e})});assert.equal(await p.locator('#selectedText').textContent(),'ad oppidum');
 await choose(p,{type:'prep',case:'ac.',number:'s.',function:'CC'});await p.locator('#save').click();await status(p,4);
 // Keyboard analysis, including a non-default verb type and keyboard save.
 await word(p,4).focus();await p.keyboard.press('a');assert.equal(await p.locator('#selectedText').textContent(),'venerunt.');
 await choose(p,{type:'verb',person:'3.ª',number:'pl.',tense:'perf.',mood:'ind.',voice:'act.',function:'V'});
 await p.keyboard.press('Control+Enter');await status(p,5);
 await p.locator('#nextWord').click();assert.match(await p.locator('#lemma').textContent(),/dux, ducis/);
 // Discontinuous selection with modifiers, with a retained partial draft.
 await word(p,5).click({modifiers:['Control']});await choose(p,{case:'Nom.'});
 await word(p,7).click({modifiers:['Control']});
 assert.equal(await p.locator('#selectedText').textContent(),'Dux … Marcus,');assert.equal(await p.locator('#field-case').inputValue(),'Nom.');
 await word(p,6).click({modifiers:['Control']});assert.equal(await p.locator('#selectedText').textContent(),'Dux militum, Marcus,');
 await word(p,6).click({modifiers:['Control']});assert.match(await p.locator('#selectedText').textContent(),/…/);
 // Cancel must request confirmation on a draft and respect dismissal.
 p.once('dialog',d=>d.dismiss());await p.locator('#editorClose').click();assert(await p.locator('#editor').isVisible());
 p.once('dialog',d=>d.accept());await p.keyboard.press('Escape');assert(await p.locator('#editor').isHidden());
 await p.locator('#sentenceMode').click();assert.equal(await p.locator('.sentenceBlock:visible').count(),1);
 await p.locator('#nextSentence').click();assert.match(await p.locator('#sentenceCounter').textContent(),/Oración 3 de 7/);
 await p.locator('#concentrate').click();assert(await p.locator('#translation').isHidden());await p.locator('#concentrate').click();
 assert(await p.locator('#translation').isVisible());
 const font=await p.locator('#passage').evaluate(e=>parseFloat(getComputedStyle(e).fontSize));await p.locator('#zoomIn').click();assert(await p.locator('#passage').evaluate(e=>parseFloat(getComputedStyle(e).fontSize))>font);
 await checkOverflow(p);await p.reload();assert.equal(await p.locator('.sentenceBlock:visible').count(),1);assert.match(await p.locator('#sentenceCounter').textContent(),/Oración 3 de 7/);await status(p,5);
 await p.locator('#fullMode').click();assert.equal(await p.locator('textarea').first().inputValue(),'Mi traducción original');
 // Review navigation is available only after finishing and targets the expected span.
 p.once('dialog',d=>d.accept());await p.locator('#finish').click();assert(await p.locator('#errorNav').isVisible());
 await p.locator('#nextError').click();assert.match(await p.locator('#errorCounter').textContent(),/^Error 1 de /);assert(await p.locator('.reviewWord:visible').count()>0);assert(await p.locator('#details').isVisible());
 await p.locator('#nextError').click();assert.match(await p.locator('#errorCounter').textContent(),/^Error 2 de /);
 await p.locator('#back').click();await p.locator('#exercisePicker').selectOption('lat6a');
 await p.locator('#clauseLevel').click();await clickRange(p,5,8);await choose(p,{type:'Rel.',function:'CN'});await p.locator('#save').click();
 await clickRange(p,6,7);await choose(p,{type:'Rel.',function:'CN'});await p.locator('#save').click();
 await p.waitForFunction(()=>document.querySelectorAll('.clauseBrace').length>=2);
 const rails=await p.locator('.clauseBrace').evaluateAll(es=>es.map(e=>({id:e.dataset.clause,y:e.getBoundingClientRect().top})));
 assert.equal(new Set(rails.map(x=>x.id)).size,2);assert(new Set(rails.map(x=>Math.round(x.y))).size>=2,'nested clause lanes');
 const rail=p.locator('.clauseBrace').first();await rail.click();assert(await p.locator('#editor').isVisible());assert.match(await p.locator('#editorTitle').textContent(),/subordinada/i);await p.locator('#editorClose').click();
 console.log('PASS: '+engine+' desktop mouse drag, keyboard, modifiers, direct labels, draft protection, undo/redo, preferences, legacy data, error navigation and nested clause rails.');
 await ctx.close();
 const mobile=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 const m=await connect(mobile);
 assert.equal(await m.locator('.sentenceBlock:visible').count(),1);
 assert.match(await m.locator('#sentenceCounter').textContent(),/Oración 1 de 7/);
 await word(m,0).tap();assert.equal(await m.locator('#inspector').evaluate(e=>getComputedStyle(e).position),'fixed');
 await m.locator('#lexAnalyse').tap();assert.equal(await m.locator('#selectedText').textContent(),'Milites');assert.match(await m.locator('#selectedEntries').textContent(),/miles, militis/);
 await choose(m,{case:'Nom.',number:'pl.',gender:'m.'},true);
 await m.locator('#editorExtend').tap();assert(await m.locator('#inspector').isHidden());
 await word(m,1).tap();await word(m,1).tap();
 assert.equal(await m.locator('#selectedText').textContent(),'Milites Romani');assert.match(await m.locator('#selectedEntries').textContent(),/miles, militis/);assert.match(await m.locator('#selectedEntries').textContent(),/Romanus|romanus/);assert.equal(await m.locator('#field-case').inputValue(),'Nom.');
 await choose(m,{function:'Suj.'},true);await m.locator('#save').tap();await status(m,2);
 assert(await m.locator('#inspector').isHidden());assert.match(await m.locator('#sentenceCoverage').textContent(),/^2\/5/);
 await m.locator('#nextSentence').tap();assert.match(await m.locator('#sentenceCounter').textContent(),/Oración 2 de 7/);
 await word(m,5).tap();await m.locator('#lexRange').tap();await word(m,6).tap();
 assert.equal(await m.locator('#selectedText').textContent(),'Dux militum,');
 await choose(m,{case:'Nom.'},true);
 await m.setViewportSize({width:820,height:1180});
 assert.equal(await m.locator('#field-case').inputValue(),'Nom.');assert.equal(await m.locator('.sentenceBlock:visible').count(),1);
 await m.setViewportSize({width:1180,height:820});
 await m.waitForFunction(()=>document.querySelectorAll('.sentenceBlock:not([hidden])').length===7);
 assert.equal(await m.locator('#inspector').evaluate(e=>getComputedStyle(e).position),'sticky');assert.equal(await m.locator('#field-case').inputValue(),'Nom.');
 await checkOverflow(m);
 m.once('dialog',d=>d.accept());await m.locator('#editorClose').tap();await m.setViewportSize({width:390,height:844});await m.waitForFunction(()=>document.querySelectorAll('.sentenceBlock:not([hidden])').length===1);
 await m.locator('#zoomIn').tap();await m.locator('#zoomIn').tap();await m.locator('#zoomIn').tap();await checkOverflow(m);
 await m.locator('#fullMode').tap();assert.equal(await m.locator('.sentenceBlock:visible').count(),7);await m.locator('#autoMode').tap();assert.equal(await m.locator('.sentenceBlock:visible').count(),1);
 await m.locator('#exercisePicker').selectOption('lat6a');
 // Use the ordinary touch path to create a relative clause, then inspect its wrapped rails.
 await m.locator('#clauseLevel').tap();await m.locator('#select').tap();await word(m,5).tap();await word(m,8).tap();
 await choose(m,{type:'Rel.',function:'CN'},true);await m.locator('#save').tap();
 await m.waitForFunction(()=>document.querySelectorAll('.clauseBrace').length>0);
 assert(await m.locator('.clauseChip').first().isVisible());await checkOverflow(m);
 // A 320 px viewport at maximum zoom, with a large verb editor.
 await m.setViewportSize({width:320,height:568});
 await m.locator('#exercisePicker').selectOption('lat4');
 // The previous sentence is intentionally remembered by the exercise.
 while(await m.locator('#prevSentence').isEnabled())await m.locator('#prevSentence').tap();
 await word(m,4).tap();await m.locator('#lexAnalyse').tap();
 assert(await m.locator('#lexToggle').isVisible());assert.equal(await m.locator('#lexToggle').getAttribute('aria-expanded'),'false');
 const oldHeight=await m.locator('#inspector').evaluate(e=>e.getBoundingClientRect().height);
 await m.locator('#sheetExpand').tap();
 assert.equal(await m.locator('#sheetExpand').getAttribute('aria-expanded'),'true');
 assert(await m.locator('#inspector').evaluate(e=>e.getBoundingClientRect().height)>=oldHeight);
 assert.match(await m.locator('#selectedEntries').textContent(),/venio/);
 await choose(m,{type:'verb',person:'3.ª',number:'pl.',tense:'perf.',mood:'ind.',voice:'act.',function:'V'},true);
 const pinned=async p=>await p.evaluate(()=>{const box=document.getElementById('inspector').getBoundingClientRect(),word=document.getElementById('selectedText').getBoundingClientRect(),lemma=document.getElementById('selectedEntriesBox').getBoundingClientRect(),fields=document.getElementById('editorScroll');return {visible:word.top>=box.top-1&&lemma.bottom<=box.bottom+1&&word.height>0&&lemma.height>0,scroll:fields.scrollTop,canScroll:fields.scrollHeight>fields.clientHeight}});
 await m.locator('#editorScroll').evaluate(e=>e.scrollTop=e.scrollHeight);
 assert((await pinned(m)).visible,'word and headword must remain visible after scrolling');
 assert((await pinned(m)).canScroll,'fields must remain independently scrollable');
 assert((await pinned(m)).scroll>0,'fields must actually have scrolled');
 await checkOverflow(m);
 // Rotation to landscape preserves both selection and grammatical fields.
 await m.setViewportSize({width:844,height:390});
 await m.waitForFunction(()=>getComputedStyle(document.getElementById('inspector')).position==='sticky');
 assert.equal(await m.locator('.sentenceBlock:visible').count(),1);
 assert.equal(await m.locator('#field-tense').inputValue(),'perf.');
 assert.equal(await m.locator('#selectedText').textContent(),'venerunt.');
 assert.match(await m.locator('#selectedEntries').textContent(),/venio/);
 assert((await pinned(m)).visible,'word and headword after rotation');
 await checkOverflow(m);
 await m.locator('#save').tap();await status(m,3);
 // Extending an already saved span without changing fields is still a draft.
 await m.setViewportSize({width:390,height:844});
 await m.locator('button.func').filter({hasText:'Suj.'}).first().tap();
 await m.locator('#editorExtend').tap();await word(m,2).tap();await word(m,2).tap();
 assert.equal(await m.locator('#selectedText').textContent(),'Milites Romani ad');
 m.once('dialog',d=>d.dismiss());await m.locator('#sheetClose').tap();assert(await m.locator('#editor').isVisible());
 m.once('dialog',d=>d.accept());await m.locator('#sheetClose').tap();assert(await m.locator('#editor').isHidden());
 await status(m,3);
 console.log('PASS: '+engine+' small 320 px screen, expandable sheet, collapsible vocabulary, phone landscape, and extent-only draft protection.');
 console.log('PASS: '+engine+' mobile sheet, one-tap analysis, retained extended draft, sentence navigation, portrait/landscape, wrapped clause rails and max zoom.');
 // Fast analysis: explicit opt-in, one-endpoint extension, and save + next.
 await m.locator('#tapMode').tap();assert.equal(await m.locator('#tapMode').getAttribute('aria-pressed'),'true');
 await word(m,2).tap();assert.equal(await m.locator('#selectedText').textContent(),'ad');
 await choose(m,{type:'prep',case:'ac.'},true);
 await m.locator('#editorGrow').tap();assert(await m.locator('#inspector').isHidden());
 await word(m,3).tap();assert.equal(await m.locator('#selectedText').textContent(),'ad oppidum');assert.equal(await m.locator('#field-case').inputValue(),'ac.');
 await choose(m,{number:'s.',function:'CC'},true);await m.locator('#saveNext').tap();await status(m,5);
 assert.equal(await m.locator('#selectedText').textContent(),'Dux');await m.locator('#sheetClose').tap();
 await m.reload();assert.equal(await m.locator('#tapMode').getAttribute('aria-pressed'),'true');await status(m,5);
 await m.goto(URL+'?course=grc');assert.equal(await m.locator('#course-grc').getAttribute('aria-pressed'),'true');
 assert.equal(await m.evaluate(()=>new URL(location.href).searchParams.has('course')),false);
 await m.goto(URL+'?course=la');assert.equal(await m.locator('#course-la').getAttribute('aria-pressed'),'true');await status(m,5);
 await checkOverflow(m);
 console.log('PASS: direct analysis, single endpoint, save and continue, course deep links and persistent preference.');
 // Touch-only correction of existing ranges; an aborted adjustment retains dirty fields.
 while(await m.locator('#prevSentence').isEnabled())await m.locator('#prevSentence').tap();
 await word(m,0).tap();assert.equal(await m.locator('#selectedText').textContent(),'Milites Romani');
 await choose(m,{function:'CD'},true);
 await m.locator('#editorTrim').tap();assert(await m.locator('#inspector').isHidden());
 assert.equal(await m.locator('#clear').textContent(),'Volver');
 await word(m,2).tap();assert.match(await m.locator('#instruction').textContent(),/del análisis seleccionado/);
 await m.locator('#clear').tap();assert.equal(await m.locator('#selectedText').textContent(),'Milites Romani');assert.equal(await m.locator('#field-function').inputValue(),'CD');
 await m.locator('#editorTrim').tap();await word(m,1).tap();assert.equal(await m.locator('#selectedText').textContent(),'Milites');assert.equal(await m.locator('#field-function').inputValue(),'CD');
 assert(await m.locator('#editorTrim').isHidden());
 await m.locator('#save').tap();await status(m,4);
 await m.locator('#undo').tap();await status(m,5);
 await m.locator('#exercisePicker').selectOption('lat6a');
 await m.locator('.clauseChip:visible').first().tap();
 const originalClause=await m.locator('#selectedText').textContent();
 await m.locator('#editorTrim').tap();await word(m,6).tap();assert.match(await m.locator('#instruction').textContent(),/un extremo/);
 await word(m,8).tap();assert.equal(await m.locator('#selectedText').textContent(),originalClause.slice(0,originalClause.lastIndexOf(' ')));assert.equal(await m.locator('#field-function').inputValue(),'CN');
 await m.locator('#editorGrow').tap();await word(m,8).tap();assert.equal(await m.locator('#selectedText').textContent(),originalClause);
 m.once('dialog',d=>d.accept());await m.locator('#sheetClose').tap();assert(await m.locator('#editor').isHidden());
 await checkOverflow(m);
 console.log('PASS: touch-only range reduction, aborted adjustments, clause endpoints and undo.');
 // Drafts are separate from submitted analyses and survive mobile reload and explicit course links.
 await m.locator('#exercisePicker').selectOption('lat4');while(await m.locator('#prevSentence').isEnabled())await m.locator('#prevSentence').tap();
 await word(m,0).tap();await choose(m,{function:'CD'},true);
 await m.locator('#editorTrim').tap();await word(m,1).tap();assert.equal(await m.locator('#selectedText').textContent(),'Milites');
 await m.reload();assert.equal(await m.locator('#selectedText').textContent(),'Milites');assert.equal(await m.locator('#field-function').inputValue(),'CD');
 assert.match(await m.locator('#editorProgress').textContent(),/Borrador recuperado/);await status(m,5);
 await m.goto(URL+'?course=grc');await m.goto(URL+'?course=la');
 assert.equal(await m.locator('#selectedText').textContent(),'Milites');assert.equal(await m.locator('#field-function').inputValue(),'CD');
 m.once('dialog',d=>d.accept());await m.locator('#sheetClose').tap();await m.reload();assert(await m.locator('#editor').isHidden());await status(m,5);
 // Incomplete analysis identifies the missing field without filling it for the learner.
 await m.locator('#nextSentence').tap();await word(m,5).tap();
 await m.locator('#save').tap();assert.match(await m.locator('#error').textContent(),/Completa: Caso/);
 await m.waitForFunction(()=>document.activeElement?.dataset.field==='case');
 assert.equal(await m.locator('#field-case').inputValue(),'');
 await choose(m,{type:'verb',person:'3.ª',number:'pl.'},true);
 await m.reload();assert.equal(await m.locator('#field-type').inputValue(),'verb');assert.equal(await m.locator('#field-person').inputValue(),'3.ª');assert.equal(await m.locator('#field-number').inputValue(),'pl.');assert.equal(await m.locator('#field-tense').inputValue(),'');
 m.once('dialog',d=>d.accept());await m.locator('#sheetClose').tap();
 await checkOverflow(m);
 console.log('PASS: independent recoverable drafts, course navigation, cancellation and missing-field focus.');
 // Writing notes temporarily releases the editor space, without changing analysis fields.
 await m.locator('#tapMode').tap();assert.equal(await m.locator('#tapMode').getAttribute('aria-pressed'),'false');
 await word(m,5).tap();await m.locator('#lexAnalyse').tap();await choose(m,{case:'Nom.'},true);
 await m.locator('#lexToggle').tap();await m.locator('#note').fill('Nota móvil conservada');
 await m.waitForFunction(()=>document.body.classList.contains('writingNote'));
 assert(await m.locator('#editor').isHidden());assert(await m.locator('#note').isVisible());
 await m.locator('#note').press('Enter');
 await m.waitForFunction(()=>!document.body.classList.contains('writingNote'));
 assert(await m.locator('#editor').isVisible());assert.equal(await m.locator('#field-case').inputValue(),'Nom.');
 m.once('dialog',d=>d.accept());await m.locator('#sheetClose').tap();
 // A translation must remain reachable even if the lexical sheet was open.
 await word(m,5).tap();assert(await m.locator('#inspector').isVisible());
 const translation=m.locator('#translations textarea:visible');
 await translation.focus();await translation.fill('Traducción escrita en el móvil');
 await m.waitForFunction(()=>document.body.classList.contains('writingTranslation'));
 assert(await m.locator('#inspector').isHidden());
 await translation.blur();await m.waitForFunction(()=>!document.body.classList.contains('writingTranslation'));
 assert(await m.locator('#inspector').isVisible());assert.equal(await m.locator('#note').inputValue(),'Nota móvil conservada');
 await m.locator('#sheetClose').tap();await m.reload();
 assert.equal(await m.locator('#translations textarea:visible').inputValue(),'Traducción escrita en el móvil');
 await word(m,5).tap();assert.equal(await m.locator('#note').inputValue(),'Nota móvil conservada');
 await m.locator('#sheetClose').tap();await checkOverflow(m);
 console.log('PASS: mobile note focus, preserved grammatical fields, translation focus and writing persistence.');
 await mobile.close();
 assert.deepEqual(errors,[]);
}finally{await browser.close()}
