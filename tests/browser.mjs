import { chromium, webkit } from 'playwright';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { createHash } from 'node:crypto';
const corpusSource=readFileSync(new URL('../corpus.js',import.meta.url),'utf8');
const sandbox={window:{}};vm.runInNewContext(corpusSource,sandbox);
const {CORPUS,CORPUS_RESERVE,CORPUS_LEGACY}=sandbox.window;
assert.equal(CORPUS.length,44);
assert.equal(CORPUS_RESERVE.length,1);
for(let unit=1;unit<=8;unit++)assert.equal(CORPUS.filter(d=>d.lang==='la'&&d.unit===unit).length,2,'UD'+unit);
for(let unit=1;unit<=14;unit++)assert.equal(CORPUS.filter(d=>d.lang==='grc'&&d.unit===unit).length,2,'Griego UD'+unit);
assert.equal(new Set([...CORPUS,...CORPUS_RESERVE].map(d=>d.id)).size,45);
assert.equal(CORPUS[0].id,'lat4');assert.equal(CORPUS[1].id,'gr6');
assert.equal(CORPUS_LEGACY.length,5);
assert.equal(new Set([...CORPUS,...CORPUS_RESERVE,...CORPUS_LEGACY].map(d=>d.id)).size,50);
for(const old of CORPUS_LEGACY){const revised=CORPUS.find(d=>d.id===old.replacedBy);assert(revised&&revised.lang===old.lang&&revised.unit===old.unit,old.id);}
// Validate function labels before launching either browser. These are the editor's admitted labels.
const clauseFunctions=new Set(["Suj.","CD","CI","CN","Atr.","CC","CAdj."]);
const segmentFunctions=new Set(["Suj.","CD","V","Atr.","CI","CN","CC","CPred. Suj.","CPred. CD","CRV","CAdj.","CAg.","Apos.","Apel.","Nx.","Part.","Dat. pos.","CInf."]);
for(const d of [...CORPUS,...CORPUS_RESERVE,...CORPUS_LEGACY]){
  assert.equal(d.sentenceTranslations.length,d.sentences.length,d.id);
  assert.equal(d.translation,d.sentenceTranslations.join(' '),d.id);
  let count=0;const keys=new Set();
  for(const sentence of d.sentences)for(const a of sentence){
    assert.equal(a.length,5,d.id);assert(a.every(x=>typeof x==='string'&&x.trim()),d.id);
    assert(segmentFunctions.has(a[2]),d.id+': invalid segment function '+a[2]);
    const lemmas=a[4].split(' ');assert.equal(a[0].split(/\s+/).length,lemmas.length,d.id+': '+a[0]);count+=lemmas.length;
    for(const k of lemmas){keys.add(k);const l=d.lexicon[k];assert(l&&l[0]&&typeof l[2]==='boolean',d.id+': '+k);assert(l[2]||l[3]&&l[3]!=='PENDIENTE DE REVISIÓN',d.id+': '+k);}
    if(d.lang==='la'&&d.unit<3){assert(!/ pas\.| act\.| imper\./.test(a[1]));assert(!a[1].startsWith('Inf. '));}
    if(d.lang==='la'&&d.unit<4)assert(!/ perf\.| plusc\./.test(a[1]));
    if(d.lang==='la'&&d.unit<7)assert(!/ fut\./.test(a[1]));
    if(d.lang==='grc'){
      if(d.unit<4)assert(!a[1].startsWith('Prep.'),d.id);
      if(d.unit<5)assert(!['Nx.','Part.'].includes(a[1]),d.id);
      if(d.unit<6)assert(!a[1].startsWith('Inf.')&&!/ (med|pas|med.-pas)\./.test(a[1]),d.id);
      if(d.unit<10)assert(!a[1].startsWith('Partic.'),d.id);
      if(d.unit<11)assert(!/ (impf|fut)\./.test(a[1]),d.id);
      if(d.unit<12)assert(!/ aor\./.test(a[1]),d.id);
      if(d.unit<13)assert(!/ (perf|plusc)\./.test(a[1]),d.id);
    }
  }
  assert.equal(count,d.wordCount,d.id);assert(count>=40&&count<=60,d.id);
  assert.equal(keys.size,Object.keys(d.lexicon).length,d.id);
  for(const [si,first,last,m,f,tr,note] of d.clauses||[]){
    assert(d.lang==='la'?d.unit>=6:d.unit>=9);assert(first>=0&&last>=first&&last<d.sentences[si].length);
    if(d.lang==='la'){assert(['Rel.','Inf. no conc.','Causal'].includes(m));assert(m==='Rel.'||d.unit>=8);}
    else {assert(['Rel.','Gen. abs.'].includes(m));assert(m==='Rel.'||d.unit>=10);}
    assert(tr&&note&&clauseFunctions.has(f),d.id+': invalid clause function '+f);
    if(m==='Rel.')assert(d.sentences[si].slice(first,last+1).some(a=>a[4].split(' ').includes(d.lang==='la'?'qui':'rel')));
    if(m==='Gen. abs.')assert(d.sentences[si].slice(first,last+1).some(a=>a[1].startsWith('Partic.')&&a[1].includes('Gen.')));
    if(m==='Causal')assert.equal(d.sentences[si][first][4],'quod');
    if(m==='Inf. no conc.')assert(d.sentences[si].slice(first,last+1).some(a=>a[1].startsWith('Inf.')&&a[2]==='V'));
  }
  for(const [si,first,last,m,f,tr,note] of d.alternatives||[]){
    assert(d.sentences[si]&&first>=0&&last>=first&&last<d.sentences[si].length,d.id);
    assert(m&&segmentFunctions.has(f)&&tr&&note,d.id+': invalid alternative function '+f);
    assert(first!==last||m!==d.sentences[si][first][1]||f!==d.sentences[si][first][2],d.id);
  }
  assert(d.vocabularyChecked,d.id);
}
// Focused regressions for the philological corrections.
const audited=id=>CORPUS.find(d=>d.id===id);
assert.equal(audited('lat4b').sentences[0][0][1],'Abl. s. f.');
assert(audited('lat4b').alternatives.some(a=>a[0]===0&&a[1]===0&&a[3]==='Adv.'));
assert.equal(audited('gr8b').sentences[2][1][0],'τὰ πλοῖά');
assert.equal(audited('gr8b').sentences[2][2][0],'ἐστιν;');
assert.equal(audited('gr8b').sentences[3][2][0],'τῆς πόλεώς');
assert.equal(audited('gr11b').sentences[3][1][1],'Nom. pl. n.');
assert.equal(audited('gr11b').sentences[3][3][1],'3.ª s. pres. ind. act.');
assert.equal(audited('gr13a').sentences[3][3][0],'ἔλαβεν');
assert.deepEqual(Array.from(audited('gr13a').clauses[0].slice(0,6)),[3,1,3,'Rel.','CN','que recibió el libro']);
assert.equal(audited('gr13b').sentences[0][2][0],'κατεσκευάκασιν.');
assert(audited('gr6b').alternatives.some(a=>a[0]===3&&a[1]===2&&a[3]==='Inf. med.-pas.'&&a[4]==='CInf.'));
const standalone=readFileSync(new URL('../Syntaxis.html',import.meta.url),'utf8');
assert(standalone.includes(corpusSource));
const pwaHTML=readFileSync(new URL('../index.html',import.meta.url),'utf8'),sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
const version=sw.match(/VERSION="([^"]+)"/)?.[1];assert(version);
for(const file of ['style.css','app.js','corpus.js'])assert(pwaHTML.includes(file+'?v='+version));
const blobs=JSON.parse(sw.match(/const BLOBS=(\{[^\n]+\});/)[1]);
const opticalNames=Object.keys(blobs).filter(name=>/^glass-[a-f0-9]{16}\//.test(name));
assert.equal(Object.keys(blobs).length,7+opticalNames.length);
if(pwaHTML.includes('id="glassStyle"')){
 for(const suffix of ['adapter.js','runtime.js','surface.js','engine.js','dom-snapshot.js','styles.css','syntaxis.css','LICENSE.txt','upstream.json'])
  assert.ok(opticalNames.some(name=>name.endsWith('/'+suffix)),suffix);
}
for(const [file,expected] of Object.entries(blobs)){const data=readFileSync(new URL('../'+file,import.meta.url));assert.equal(createHash('sha1').update('blob '+data.length+'\0').update(data).digest('hex'),expected,'Release asset '+file)}
assert(standalone.includes(readFileSync(new URL('../app.js',import.meta.url),'utf8')));
console.log('PASS: corpus integrity, lexical alignment, progression, clause ranges, standalone parity.');
const engine=process.env.SYNTAXIS_ENGINE||'chromium';
assert(['chromium','webkit'].includes(engine));
const browser=await ({chromium,webkit}[engine]).launch({headless:true});
try {
const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
const page=await context.newPage();const errors=[];page.on('pageerror',e=>{errors.push(String(e));console.error('PAGE ERROR',e.stack)});
await page.goto('http://127.0.0.1:8080/');
await page.locator('#title').waitFor();
assert.equal(await page.locator('#title').textContent(),'El regreso de los soldados');
await page.locator('#fullMode').tap();
const word=n=>page.locator('[data-word="'+n+'"]');
await word(0).tap();assert.match(await page.locator('#lemma').textContent(),/miles, militis/);
await page.locator('#note').fill('soldado');
await page.locator('#select').tap();await word(0).tap();await word(1).tap();
assert.equal(await page.locator('#selectedText').textContent(),'Milites Romani');
for(const [k,v] of Object.entries({case:'Nom.',number:'pl.',gender:'m.',function:'Suj.'})){const b=page.locator('[data-field="'+k+'"][data-value="'+v+'"]');await b.tap();assert.equal(await page.locator('#field-'+k).inputValue(),v,'touch did not choose '+k+' '+v);}
await page.locator('#save').tap();assert.match(await page.locator('#status').textContent(),/2 de 50/,'save failed; '+await page.locator('#error').textContent()+'; fields '+JSON.stringify(await page.locator('#fields select').evaluateAll(es=>es.map(e=>[e.id,e.value])))+'; errors '+JSON.stringify(errors));
await page.locator('#select').tap();await word(2).tap();await word(3).tap();
await page.locator('[data-field="type"][data-value="prep"]').tap();await page.locator('[data-field="case"][data-value="ac."]').tap();await page.locator('[data-field="number"][data-value="s."]').tap();await page.locator('[data-field="function"][data-value="CC"]').tap();await page.locator('#save').tap();
await page.locator('textarea').first().fill('Los soldados romanos llegaron a la ciudad.');
page.once('dialog',d=>d.accept());await page.locator('#finish').tap();assert.match(await page.locator('#score').textContent(),/^2 de 39/);
await word(0).tap();assert.match(await page.locator('#detailText').textContent(),/Los soldados romanos/);
assert.equal(await page.locator('.reference').count(),7);
await page.reload();assert.match(await page.locator('#status').textContent(),/Solución interactiva/);
await page.locator('#course-grc').click();assert.equal(await page.locator('#course-grc').getAttribute('aria-pressed'),'true');assert.equal(await page.locator('body').getAttribute('data-lang'),'grc');assert.equal(await page.locator('#exercisePicker option[value^="lat"]').count(),0);await page.locator('#exercisePicker').selectOption('gr6');assert.match(await page.locator('#status').textContent(),/0 de 51/);
assert.equal(await word(0).textContent(),'ὁ');assert.equal(await page.locator('#exercisePicker option').count(),28);await page.reload();assert.equal(await page.locator('#exercisePicker').inputValue(),'gr6');
await page.locator('#course-la').click();assert.equal(await page.locator('#course-la').getAttribute('aria-pressed'),'true');assert.equal(await page.locator('body').getAttribute('data-lang'),'la');assert.equal(await page.locator('#exercisePicker').inputValue(),'lat4');assert.equal(await page.locator('#exercisePicker option[value^="gr"]').count(),0);await page.locator('#exercisePicker').selectOption('lat4');assert.match(await page.locator('#score').textContent(),/^2 de 39/);
assert.equal(await page.locator('textarea').first().inputValue(),'Los soldados romanos llegaron a la ciudad.');assert.equal(await page.locator('#exercisePicker option').count(),16);await page.locator('#course-grc').click();assert.equal(await page.locator('#exercisePicker').inputValue(),'gr6');await page.locator('#course-la').click();assert.equal(await page.locator('#exercisePicker').inputValue(),'lat4');
await page.evaluate(()=>navigator.serviceWorker.ready);await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
await context.setOffline(true);await page.reload();assert.match(await page.locator('#title').textContent(),/El regreso/);
assert.deepEqual(errors,[]);console.log('PASS: mobile touch, morphology, solution, persistence, offline.');
await context.setOffline(false);
const full=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
const p=await full.newPage();const fullErrors=[];p.on('pageerror',e=>fullErrors.push(String(e)));
await p.goto('http://127.0.0.1:8080/');
await p.locator('#exercisePicker').selectOption('lat6a');await p.locator('#fullMode').tap();
const w=n=>p.locator('[data-word="'+n+'"]');
await p.locator('#clauseLevel').tap();await p.locator('#select').tap();await w(5).tap();await w(8).tap();
await p.locator('[data-field="type"][data-value="Rel."]').tap();await p.locator('[data-field="function"][data-value="CN"]').tap();await p.locator('#save').tap();
assert.equal(await p.locator('.clauseChip').count(),1);
await p.locator('#segmentLevel').tap();await p.locator('#select').tap();await w(5).tap();await w(5).tap();
for(const [k,v] of Object.entries({case:'Ac.',number:'s.',gender:'n.',function:'CD'}))await p.locator('[data-field="'+k+'"][data-value="'+v+'"]').tap();
await p.locator('#save').tap();assert.match(await p.locator('#status').textContent(),/1 de .* · 1 subordinadas/);
await p.reload();assert.equal(await p.locator('.clauseChip').count(),1);
p.once('dialog',d=>d.accept());await p.locator('#finish').tap();assert.match(await p.locator('#score').textContent(),/^2 de /);
await w(5).tap();assert.match(await p.locator('#detailText').textContent(),/Ac\. s\. n\. · CD/);assert.match(await p.locator('#detailText').textContent(),/Subordinada · Rel\. · CN/);
await full.close();
const exhaustive=await browser.newContext();
const ep=await exhaustive.newPage();const exhaustiveErrors=[];ep.on('pageerror',e=>exhaustiveErrors.push(String(e)));
await ep.goto('http://127.0.0.1:8080/');
const counts=await ep.evaluate(()=>{
  const $=id=>document.getElementById(id);
  const check=(c,msg)=>{if(!c)throw Error(msg)};
  const select=(name,value)=>{const b=document.querySelector('[data-field="'+name+'"][data-value="'+value+'"]');check(b,'missing '+name+': '+value);b.click();const e=$('field-'+name);check(e&&e.value===value,'unrepresentable '+name+': '+value)};
  const choose=(from,to)=>{$('select').click();document.querySelector('[data-word="'+from+'"]').click();document.querySelector('[data-word="'+to+'"]').click()};
  const save=()=>{$('save').click();check($('editor').hidden,$('error').textContent)};
  window.confirm=()=>true;
  const report=[];
  for(const d of window.CORPUS){
    $('course-'+d.lang).click();const picker=$('exercisePicker');picker.value=d.id;picker.dispatchEvent(new Event('change'));
    let offset=0,groups=0;const spans=[];
    for(const sentence of d.sentences){let row=[];for(const a of sentence){
      const size=a[0].split(/\s+/).length,from=offset,to=offset+size-1;offset+=size;row.push([from,to]);choose(from,to);
      const m=a[1].split(' ');let type=m[0]==='Prep.'?'prep':m[0]==='Inf.'?'inf':/^[123]\.ª$/.test(m[0])?'verb':m[0]==='Adv.'?'adv':m[0]==='Nx.'?'nx':m[0]==='Part.'?'part':m[0]==='Partic.'?'ptc':'nominal';
      select('type',type);
      if(type==='nominal'){select('case',m[0]);select('number',m[1]||'none');select('gender',m[2]||'none')}
      if(type==='prep'){select('case',m[2]);select('number',m[3])}
      if(type==='verb'){select('person',m[0]);select('number',m[1]);select('tense',m[2]);select('mood',m[3]);if($('field-voice'))select('voice',m[4])}
      if(type==='inf'){if($('field-tense'))select('tense',m[1]);if($('field-voice'))select('voice',m[$('field-tense')?2:1])}
      if(type==='ptc'){select('tense',m[1]);select('voice',m[2]);select('case',m[3]);select('number',m[4]);select('gender',m[5])}
      select('function',a[2]);save();groups++;
    }spans.push(row)}
    if(d.clauses?.length){$('clauseLevel').click();for(const [si,first,last,m,f] of d.clauses){choose(spans[si][first][0],spans[si][last][1]);select('type',m);select('function',f);save();groups++}}
    document.querySelectorAll('#translations textarea').forEach((el,i)=>{el.value=d.sentenceTranslations[i];el.dispatchEvent(new Event('input'))});
    $('finish').click();check($('score').textContent.startsWith(groups+' de '+groups+' '),d.id+': '+$('score').textContent);report.push([d.id,groups]);
  }
  return report;
});
assert.equal(counts.length,44);assert.deepEqual(fullErrors,[]);assert.deepEqual(exhaustiveErrors,[]);
console.log('PASS: overlapping syntagms/clauses, persistence, and full editor roundtrip for '+counts.length+' exercises / '+counts.reduce((s,x)=>s+x[1],0)+' reference units.');
await exhaustive.close();
const tablet=await browser.newContext({viewport:{width:820,height:1180},hasTouch:true,isMobile:true,deviceScaleFactor:2});
const tp=await tablet.newPage();const tabletErrors=[];tp.on('pageerror',e=>tabletErrors.push(String(e)));
await tp.goto('http://127.0.0.1:8080/');await tp.locator('#fullMode').tap();
for(const viewport of [{width:820,height:1180},{width:1180,height:820}]){
 await tp.setViewportSize(viewport);
 for(const id of ['lat1a','lat6a','lat8a','gr1a','gr10a','gr13b']){
  await tp.locator(id.startsWith('lat')?'#course-la':'#course-grc').click();await tp.locator('#exercisePicker').selectOption(id);
  assert(await tp.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'horizontal overflow '+id+' '+JSON.stringify(viewport));
  await tp.locator('#select').tap();await tp.locator('[data-word="0"]').tap();await tp.locator('[data-word="0"]').tap();
  assert(await tp.locator('#editor').isVisible());if(viewport.width<=900)await tp.locator('#sheetClose').tap();else await tp.locator('#editorClose').tap();
 }
}
const results=await tp.evaluate(()=>{
 const $=id=>document.getElementById(id);
 const check=(c,msg)=>{if(!c)throw Error(msg)};
 const select=(name,value)=>{const b=document.querySelector('[data-field="'+name+'"][data-value="'+value+'"]');check(b,'missing '+name+': '+value);b.click();const e=$('field-'+name);check(e&&e.value===value,'unrepresentable '+name+': '+value)};
 const choose=(from,to)=>{$('select').click();document.querySelector('[data-word="'+from+'"]').click();document.querySelector('[data-word="'+to+'"]').click()};
 const save=()=>{$('save').click();check($('editor').hidden,$('error').textContent)};
 const open=id=>{$('course-'+window.CORPUS.find(d=>d.id===id).lang).click();const picker=$('exercisePicker');picker.value=id;picker.dispatchEvent(new Event('change'));$('reset').click()};
 window.confirm=()=>true;
 const enter=(m,f,from,to)=>{
  choose(from,to);const p=m.split(' ');const type=p[0]==='Prep.'?'prep':p[0]==='Inf.'?'inf':/^[123]\.ª$/.test(p[0])?'verb':p[0]==='Adv.'?'adv':p[0]==='Nx.'?'nx':p[0]==='Part.'?'part':p[0]==='Partic.'?'ptc':'nominal';
  select('type',type);
  if(type==='nominal'){select('case',p[0]);select('number',p[1]||'none');select('gender',p[2]||'none')}
  if(type==='prep'){select('case',p[2]);select('number',p[3])}
  if(type==='verb'){select('person',p[0]);select('number',p[1]);select('tense',p[2]);select('mood',p[3]);if($('field-voice'))select('voice',p[4])}
  if(type==='inf'){if($('field-tense'))select('tense',p[1]);if($('field-voice'))select('voice',p[$('field-tense')?2:1])}
      if(type==='ptc'){select('tense',p[1]);select('voice',p[2]);select('case',p[3]);select('number',p[4]);select('gender',p[5])}
  select('function',f);save();
 };
 const offsets=d=>{let n=0;return d.sentences.map(s=>s.map(a=>{const from=n;n+=a[0].split(/\s+/).length;return [from,n-1]}))};
 let total=0,weighted=0;
 for(const d of window.CORPUS)for(const [si,first,last,m,f] of d.alternatives||[]){
  open(d.id);const spans=offsets(d);enter(m,f,spans[si][first][0],spans[si][last][1]);
  $('finish').click();const expected=last-first+1;check($('score').textContent.startsWith(expected+' de '),d.id+' '+m+' '+f+' '+$('score').textContent);
  check(document.querySelectorAll('.acceptedAlternative').length===1,d.id+' alternative report');
  $('back').click();check(document.querySelector('.cluster.right'),d.id+' alternate color');
  total++;weighted+=expected;
 }
 // Incorrect label on an otherwise acceptable coordinated span must not receive complete credit.
 const d=window.CORPUS.find(d=>d.id==='lat1a');open(d.id);
 const spans=offsets(d);enter('Nom. pl. m.','CD',spans[6][1][0],spans[6][3][1]);$('finish').click();
 check($('score').textContent.startsWith('0 de '),'wrong coordination label');check(!document.querySelector('.acceptedAlternative'),'wrong alternative accepted');
 // A true passive is not a deponent and cannot receive the deponent alternative.
 const dp=window.CORPUS.find(d=>d.id==='lat8a');open(dp.id);
 const ds=offsets(dp);enter('Inf. pres. dep.','CD',ds[3][4][0],ds[3][4][1]);$('finish').click();
 check($('score').textContent.startsWith('0 de '),'false deponent accepted');
 // One complete exercise with alternative grouping and canonical analysis for every other unit.
 open(d.id);let totalRef=0;
 for(let si=0;si<d.sentences.length;si++)for(let gi=0;gi<d.sentences[si].length;gi++){
  const a=d.sentences[si][gi];
  if(si===6&&gi===1){enter('Nom. pl. m.','Suj.',spans[si][1][0],spans[si][3][1]);totalRef+=3;gi=3;continue}
  enter(a[1],a[2],spans[si][gi][0],spans[si][gi][1]);totalRef++;
 }
 document.querySelectorAll('#translations textarea').forEach((el,i)=>{el.value=d.sentenceTranslations[i];el.dispatchEvent(new Event('input'))});
 $('finish').click();check($('score').textContent.startsWith(totalRef+' de '+totalRef+' '),'weighted full score '+$('score').textContent);
 return {total,weighted};
});
assert(results.total>20);assert(results.weighted>=results.total);assert.deepEqual(tabletErrors,[]);
console.log('PASS: '+engine+' iPad viewport portrait/landscape, '+results.total+' explicit alternatives, negative controls and stable weighted score.');
await tablet.close();

const legacyContext=await browser.newContext();
await legacyContext.addInitScript(()=>{if(!sessionStorage.getItem('legacy-seed')){
 localStorage.setItem('syntaxis-v1',JSON.stringify({current:'lat3b',exercises:{lat3b:{groups:[{id:'old',level:'segment',ids:[0],m:'Nom. s. n.',f:'Suj.'}],notes:{oppidum:'ciudad'},translations:['Mi traducción antigua'],finished:false,self:{}}}}));
 sessionStorage.setItem('legacy-seed','1');
}});
const lp=await legacyContext.newPage();await lp.goto('http://127.0.0.1:8080/');
assert.equal(await lp.locator('#exercisePicker').inputValue(),'lat3b');
assert.match(await lp.locator('#title').textContent(),/versión anterior/);
assert.match(await lp.locator('#status').textContent(),/1 de 46/);
assert.equal(await lp.locator('#exercisePicker option[value="lat3b-r2"]').count(),1);
await lp.locator('#exercisePicker').selectOption('lat3b-r2');assert.match(await lp.locator('#title').textContent(),/construcción de un templo/);assert.match(await lp.locator('#status').textContent(),/0 de 40/);
await lp.locator('#exercisePicker').selectOption('lat3b');await lp.reload();assert.equal(await lp.locator('#exercisePicker').inputValue(),'lat3b');
assert.equal(await lp.locator('textarea').first().inputValue(),'Mi traducción antigua');
lp.once('dialog',d=>d.accept());await lp.locator('#reset').click();assert.equal(await lp.locator('#exercisePicker').inputValue(),'lat3b-r2');
assert.equal(await lp.locator('#exercisePicker option[value="lat3b"]').count(),0);
await legacyContext.close();
console.log('PASS: prior editions preserve saved work and remain hidden in new sessions.');
const standaloneContext=await browser.newContext();
const sp=await standaloneContext.newPage();const standaloneErrors=[];sp.on('pageerror',e=>standaloneErrors.push(String(e)));
await sp.goto(new URL('../Syntaxis.html',import.meta.url).href);
await sp.locator('#exercisePicker').selectOption('lat8b');await sp.locator('[data-word="0"]').click();
assert.match(await sp.locator('#lemma').textContent(),/magister/);assert.deepEqual(standaloneErrors,[]);
await standaloneContext.close();
console.log('PASS: standalone local HTML on '+engine+'.');
}finally{await browser.close()}