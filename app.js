"use strict";
(() => {
const $=id=>document.getElementById(id);
const COLORS={"Suj.":"#36794a","CD":"#b4473f","V":"#315dad","Atr.":"#8551a3","CI":"#c07929","CN":"#936844","CC":"#278c91","CPred. Suj.":"#b44c86","CPred. CD":"#bb795f","CRV":"#6565a0","CAdj.":"#80852c","CAg.":"#547a9c","Apos.":"#87715f","Apel.":"#9c5469","Nx.":"#777777","Part.":"#969696"};
const DARK={"Suj.":"#95cf9a","CD":"#f5a097","V":"#9ebdff","Atr.":"#d6a6f1","CI":"#f4be78","CN":"#d5a77e","CC":"#83d8da","CPred. Suj.":"#f4a8d1","CPred. CD":"#e7aa94","CRV":"#b9b8ec","CAdj.":"#c7ca7b","CAg.":"#9bc7e4","Apos.":"#c9b3a0","Apel.":"#e6a3b5","Nx.":"#c0c0c0","Part.":"#969696"};
const FUN={"Suj.":"Sujeto","CD":"Complemento directo","V":"Verbo","Atr.":"Atributo","CI":"Complemento indirecto","CN":"Complemento del nombre","CC":"Complemento circunstancial","CPred. Suj.":"Predicativo del sujeto","CPred. CD":"Predicativo del CD","CRV":"Régimen verbal","CAdj.":"Complemento del adjetivo","CAg.":"Complemento agente","Apos.":"Aposición","Apel.":"Apelación","Nx.":"Nexo","Part.":"Partícula"};
COLORS["Dat. pos."]="#82622f";DARK["Dat. pos."]="#e2bb7b";FUN["Dat. pos."]="Dativo posesivo";COLORS["CInf."]="#5c748a";DARK["CInf."]="#a8c8e6";FUN["CInf."]="Complemento de infinitivo concertado";
const CLAUSE_TYPES={"Rel.":"Oración de relativo","Inf. no conc.":"Infinitivo no concertado","Causal":"Oración causal","Gen. abs.":"Genitivo absoluto"};
const KEY="syntaxis-v1";let db={};try{db=JSON.parse(localStorage.getItem(KEY)||"{}")||{}}catch{};let storageOK=true;
function persist(){try{localStorage.setItem(KEY,JSON.stringify(db));return true}catch{storageOK=false;return false}}
const fresh=()=>({groups:[],notes:{},translations:[],finished:false,self:{}});
let d,st,words,truth,alternatives,mode="work",selecting=false,anchor=null,selected=[],editId=null,lexId=null,uid=0,analysisLevel="segment",selectionAction="range";
let activeSentence=0,lexOpen=false,editorDirty=false,reviewIndex=-1,reviewIds=[],braceFrame=0,revealFrame=0,focusFrame=0,sheetExpanded=false,lexCollapsed=false;
const mobile=matchMedia("(max-width: 900px)"),shortWide=matchMedia("(min-width:620px) and (max-width:900px) and (orientation:landscape) and (max-height:540px)"),histories=new Map(),zooms=[.85,1,1.15,1.3,1.45];
const isSheet=()=>mobile.matches&&!shortWide.matches;
db.ui={view:"auto",zoom:1,focus:false,tapAnalysis:false,...(db.ui||{})};
 db.ui.tapAnalysis=db.ui.tapAnalysis===true;
if(!db.ui.lastExercises||typeof db.ui.lastExercises!=="object"||Array.isArray(db.ui.lastExercises))db.ui.lastExercises={};
if(!["auto","sentence","full"].includes(db.ui.view))db.ui.view="auto";
if(!zooms.includes(db.ui.zoom))db.ui.zoom=1;
const sentenceOnly=()=>db.ui.view==="sentence"||(db.ui.view==="auto"&&mobile.matches);
const history=()=>{if(!histories.has(d.id))histories.set(d.id,{undo:[],redo:[]});return histories.get(d.id)};
const snapshot=()=>({groups:JSON.parse(JSON.stringify(st.groups)),finished:!!st.finished});
function remember(){const h=history();h.undo.push(snapshot());if(h.undo.length>100)h.undo.shift();h.redo=[]}
function guardDraft(){return !editorDirty||confirm("Hay cambios en el análisis sin guardar. ¿Descartarlos?")}
const draftKey=id=>KEY+"::draft::"+encodeURIComponent(id);
function readDraft(id){try{return JSON.parse(localStorage.getItem(draftKey(id))||"null")}catch{return null}}
let draftMessage="";
function dropDraft(){if(!d)return;try{localStorage.removeItem(draftKey(d.id))}catch{}draftMessage=""}
function wordSignature(id){const w=words[id];return w?[w.text,w.lemma]:null}
function saveDraft(){
 if(!d||!editorDirty||$("editor").hidden||!selected.length)return true;
 try{
  const data={schema:1,exercise:d.id,level:analysisLevel,ids:selected.slice(),signature:selected.map(wordSignature),editId,values:formValues()};
  localStorage.setItem(draftKey(d.id),JSON.stringify(data));draftMessage="Borrador local";renderEditorProgress();return true
 }catch{draftMessage="Borrador sin copia local";renderEditorProgress();return false}
}
function restoreDraft(){
 const draft=readDraft(d.id);if(!draft)return;
 const ids=draft.ids,level=draft.level,values=draft.values,g=draft.editId?st.groups.find(x=>x.id===draft.editId):null;
 const valid=draft.schema===1&&draft.exercise===d.id&&["segment","clause"].includes(level)&&(level!=="clause"||clauseEnabled())&&Array.isArray(ids)&&ids.length&&ids.every((id,i)=>Number.isInteger(id)&&id>=0&&id<words.length&&(!i||id>ids[i-1])&&words[id].si===words[ids[0]].si&&(level!=="clause"||!i||id===ids[i-1]+1))&&JSON.stringify(ids.map(wordSignature))===JSON.stringify(draft.signature)&&(!draft.editId||(g&&levelOf(g)===level))&&values&&typeof values==="object"&&!Array.isArray(values)&&typeof values.type==="string";
 if(!valid){dropDraft();$("status").textContent+=" · Borrador incompatible; análisis guardados intactos.";return}
 const wasSolution=mode==="solution";mode="work";analysisLevel=level;selected=ids.slice();editId=g?.id||null;setSentence(words[ids[0]].si);if(wasSolution)renderAll();
 showLex(ids[0]);showEditor(g,false,true);createFields(values.type,g);
 if(!fields.type?.value){createFields(detect(g?.m),g)}
 let adjusted=false;
 for(const [name,value] of Object.entries(values)){
  const f=fields[name];if(!f||typeof value!=="string"||![...f.options].some(o=>o.value===value)){adjusted=true;continue}
  f.value=value;f.syncChoices()
 }
 editorDirty=true;const copied=saveDraft();draftMessage=(adjusted?"Borrador recuperado parcialmente":"Borrador recuperado")+(copied?"":" · sin copia local");renderEditorProgress();renderPassage();updateControls();revealWord(ids[0]);
}
function setSentence(si){activeSentence=Math.max(0,Math.min(d.sentences.length-1,si));st.sentenceIndex=activeSentence;persist()}
function syncInspector(){const editing=!$("editor").hidden,opened=isSheet()&&!selecting&&(editing||lexOpen||!$("details").hidden);$("inspector").classList.toggle("editing",editing&&!selecting);document.body.classList.toggle("inspectorOpen",opened);document.body.classList.toggle("sheetExpanded",opened&&sheetExpanded);$("sheetExpand").textContent=sheetExpanded?"Reducir":"Ampliar";$("sheetExpand").setAttribute("aria-expanded",String(sheetExpanded));$("lexToggle").hidden=!editing||lexId===null;$("lexToggle").textContent=lexCollapsed?"Mostrar":"Ocultar";$("lexToggle").setAttribute("aria-expanded",String(!lexCollapsed));$("lex").classList.toggle("lexCollapsed",editing&&lexCollapsed);if(!opened)document.body.style.removeProperty("--sheet-height")}
function applyPreferences(){document.body.style.setProperty("--text-scale",String(db.ui.zoom));document.body.classList.toggle("concentrated",!!db.ui.focus);$("concentrate").setAttribute("aria-pressed",String(!!db.ui.focus));$("zoomOut").disabled=db.ui.zoom===zooms[0];$("zoomIn").disabled=db.ui.zoom===zooms.at(-1);$("sentenceMode").setAttribute("aria-pressed",String(sentenceOnly()));$("fullMode").setAttribute("aria-pressed",String(!sentenceOnly()));$("autoMode").setAttribute("aria-pressed",String(db.ui.view==="auto"))}
function refreshSentenceView(){
 const one=sentenceOnly();
 $("passage").querySelectorAll(".sentenceBlock").forEach(s=>s.hidden=one&&Number(s.dataset.sentence)!==activeSentence);
 $("translations").querySelectorAll(".translationRow").forEach(s=>s.hidden=one&&Number(s.dataset.sentence)!==activeSentence);
 const tokens=words.filter(w=>w.si===activeSentence),covered=new Set(st.groups.filter(g=>levelOf(g)==="segment").flatMap(g=>g.ids)),n=tokens.filter(w=>covered.has(w.id)).length;
 $("sentenceCounter").textContent="Oración "+(activeSentence+1)+" de "+d.sentences.length;
 $("sentenceCoverage").textContent=n+"/"+tokens.length+" palabras analizadas";
 $("sentenceProgress").max=tokens.length||1;$("sentenceProgress").value=n;
 $("prevSentence").disabled=activeSentence===0;$("nextSentence").disabled=activeSentence===d.sentences.length-1;
 applyPreferences();scheduleBraces();
}
function revealWord(id,focus=false){
 cancelAnimationFrame(revealFrame);const doc=d.id;
 const b=$("passage").querySelector('[data-word="'+id+'"]');if(!b||!b.getClientRects().length)return;
 // Focus synchronously: a delayed frame must not steal a subsequent keyboard focus.
 if(focus)b.focus({preventScroll:true});
 const focused=document.activeElement;
 revealFrame=requestAnimationFrame(()=>{if(d.id!==doc||!b.isConnected||!b.getClientRects().length||(focus&&document.activeElement!==focused))return;
 const r=b.getBoundingClientRect(),bottom=isSheet()&&document.body.classList.contains("inspectorOpen")?$("inspector").getBoundingClientRect().top:window.innerHeight;
 const top=!isSheet()&&!$("tools").hidden?Math.max(14,$("tools").getBoundingClientRect().bottom+8):14;
 if(r.top<top||r.bottom>bottom-14){window.scrollBy({top:r.top-(top+Math.max(0,(bottom-top-r.height)/3)),behavior:"instant"})}
 })}
function closePanel(){if(document.activeElement===$("note")){$("note").blur();return}if(abortSelectionStep())return;if(!guardDraft())return;const id=selected[0]??lexId;cancel();lexOpen=false;$("details").hidden=true;syncInspector();if(id!==null)revealWord(id,!isSheet())}

function elem(tag,cls,txt){let e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}
function color(f){return (document.body.classList.contains("dark")?DARK:COLORS)[f]||"var(--muted)"}
function key(ids){return ids.slice().sort((a,b)=>a-b).join(",")}
const levelOf=g=>g.level==="clause"?"clause":"segment";
const groupKey=g=>levelOf(g)+":"+key(g.ids);
const clauseEnabled=()=>d.lang==="la"?d.unit>=6:d.unit>=9;
const voiceEnabled=()=>d.lang==="grc"||d.unit>=3;
const infTenseEnabled=()=>d.lang==="la"&&d.unit>=8;
function availableFunctions(){return Object.entries(FUN).filter(([f])=>{if(d.lang==="grc"){if(f==="Dat. pos.")return false;if(f==="CInf."||f==="CAg.")return d.unit>=6;if(f==="CRV")return d.unit>=4;if(f==="Part."||f==="Nx.")return d.unit>=5;if(f.startsWith("CPred."))return d.unit>=10;return true}if(f==="Part."||f==="CRV")return false;if(f==="CAg.")return d.unit>=3;if(f==="CAdj."||f==="Apos.")return d.unit>=4;if(f.startsWith("CPred."))return d.unit>=5;if(f==="Dat. pos.")return d.unit>=7;return true})}
function build(doc){
 const tokens=[],groups=[],bySentence=[];
 doc.sentences.forEach((s,si)=>{const sentenceGroups=[];s.forEach((a,gi)=>{const ids=[],surface=a[0].split(/\s+/),lemmas=a[4].split(" ");if(surface.length!==lemmas.length)throw Error("Corpus desalineado: "+doc.id);surface.forEach((w,i)=>{if(!doc.lexicon[lemmas[i]])throw Error("Lema ausente: "+lemmas[i]);ids.push(tokens.length);tokens.push({id:tokens.length,text:w,lemma:lemmas[i],si})});const g={id:"t"+si+"-"+gi,level:"segment",ids,m:a[1],f:a[2],translation:a[3],note:doc.notes?.[si+":"+gi]||""};groups.push(g);sentenceGroups.push(g)});bySentence.push(sentenceGroups)});
 (doc.clauses||[]).forEach(([si,first,last,m,f,translation,note],i)=>{const gs=bySentence[si];if(!gs||first<0||last<first||last>=gs.length)throw Error("Subordinada desalineada: "+doc.id);groups.push({id:"c"+i,level:"clause",ids:gs.slice(first,last+1).flatMap(g=>g.ids),m,f,translation,note:note||""})});
 const alternatives=(doc.alternatives||[]).map(([si,first,last,m,f,translation,note],i)=>{
 const gs=bySentence[si];if(!gs||first<0||last<first||last>=gs.length||!note)throw Error("Alternativa desalineada: "+doc.id);
 const replaced=gs.slice(first,last+1);return {id:"a"+i,level:"segment",ids:replaced.flatMap(g=>g.ids),reference:replaced.map(g=>g.id),m,f,translation,note};
 });
 return {tokens,groups,alternatives};
}
function hasSavedWork(id){
 const v=db.exercises?.[id];if(!v||typeof v!=="object")return !!readDraft(id);
 return !!(readDraft(id)||v.finished||v.groups?.length||Object.keys(v.notes||{}).length||Object.keys(v.self||{}).length||Number(v.sentenceIndex)>0||(Array.isArray(v.translations)&&v.translations.some(t=>typeof t==="string"&&t.trim())));
}
function legacyTexts(lang){return (window.CORPUS_LEGACY||[]).filter(x=>x.lang===lang&&hasSavedWork(x.id))}
function resolveExercise(id){
 const active=CORPUS.find(x=>x.id===id);if(active)return active;
 const previous=(window.CORPUS_LEGACY||[]).find(x=>x.id===id);
 if(previous)return hasSavedWork(id)?previous:CORPUS.find(x=>x.id===previous.replacedBy);
 return null;
}
function open(id){
 if(d&&editorDirty)dropDraft();
 d=resolveExercise(id)||CORPUS[0];db.exercises??={};st=db.exercises[d.id]??=fresh();st.groups??=[];st.notes??={};st.translations??=[];st.self??={};uid=Date.now();analysisLevel="segment";({tokens:words,groups:truth,alternatives}=build(d));db.current=d.id;db.ui.lastExercises[d.lang]=d.id;mode=st.finished?"solution":"work";selecting=false;anchor=null;selectionAction="range";selected=[];editId=null;lexId=null;lexOpen=false;editorDirty=false;sheetExpanded=false;lexCollapsed=false;reviewIndex=-1;reviewIds=[];activeSentence=Math.min(d.sentences.length-1,Math.max(0,Number(st.sentenceIndex)||0));$("editor").hidden=true;$("error").textContent="";document.body.dataset.lang=d.lang;$("unit").textContent=(d.lang==="la"?"Latín I":"Griego I")+" · Unidad "+d.unit+" · "+d.wordCount+" palabras";$("title").textContent=d.title+(d.replacedBy?" (versión anterior)":"");$("lexBody").hidden=true;$("lexEmpty").hidden=false;$("details").hidden=true;persist();renderAll();syncInspector();restoreDraft()
}
function assess(){
 const actual=new Map(st.groups.map(g=>[groupKey(g),g]));
 const claimed=new Set(),used=new Set(),rows=[];
 const add=(t,a,weight=1,alternative=false)=>{const row={t,a,weight,alternative,span:!!a,m:!!a&&a.m===t.m,f:!!a&&a.f===t.f};rows.push(row);if(a)used.add(a.id);return row};
 // A variant only replaces reference units when the learner has selected precisely
 // its complete span. It cannot cover a clause, or overlap a separately scored unit.
 const candidates=alternatives.filter(t=>actual.has(groupKey(t))).sort((a,b)=>b.reference.length-a.reference.length);
 for(const t of candidates){
   if(t.reference.some(id=>claimed.has(id)))continue;
   const a=actual.get(groupKey(t));
   const score=x=>Number(x.m===a.m)+Number(x.f===a.f);
   const canonical=t.reference.length===1?truth.find(g=>g.id===t.reference[0]):null;
   if(canonical&&groupKey(canonical)===groupKey(t)&&score(canonical)>=score(t))continue;
   const best=candidates.filter(x=>groupKey(x)===groupKey(t)&&x.reference.join(",")===t.reference.join(",")).reduce((x,y)=>score(y)>score(x)?y:x,t);
   add(best,a,best.reference.length,true);best.reference.forEach(id=>claimed.add(id));
 }
 for(const t of truth)if(!claimed.has(t.id))add(t,actual.get(groupKey(t)));
 const count=fn=>rows.filter(fn).reduce((n,r)=>n+r.weight,0);
 return {rows,extra:st.groups.filter(g=>!used.has(g.id)),correct:count(r=>r.span&&r.m&&r.f),span:count(r=>r.span),morph:count(r=>r.m),func:count(r=>r.f),accepted:rows.filter(r=>r.alternative&&r.span&&r.m&&r.f)};
}
function courseTexts(lang){return CORPUS.filter(x=>x.lang===lang).sort((a,b)=>a.unit-b.unit||a.id.localeCompare(b.id))}
function renderNav(){
 const root=$("courses");root.replaceChildren();
 const switcher=elem("div","courseSwitcher");switcher.setAttribute("role","group");switcher.setAttribute("aria-label","Asignatura");
 for(const [lang,label] of [["la","Latín I"],["grc","Griego I"]]){
   const texts=courseTexts(lang),button=elem("button","courseButton",label);
   button.type="button";button.id="course-"+lang;button.dataset.course=lang;button.setAttribute("aria-pressed",String(d.lang===lang));button.disabled=!texts.length;
   button.onclick=()=>{if(d.lang===lang||!guardDraft())return;const last=resolveExercise(db.ui.lastExercises[lang]);const remembered=last?.lang===lang?last:null;open((remembered||texts[0]).id);$("course-"+lang).focus({preventScroll:true})};
   switcher.append(button);
 }
 const picker=elem("select");picker.id="exercisePicker";picker.setAttribute("aria-label","Elegir texto de "+(d.lang==="la"?"Latín I":"Griego I"));
 const units=new Map(),texts=courseTexts(d.lang);
 texts.forEach(x=>{const label="UD"+x.unit;let group=units.get(label);if(!group){group=elem("optgroup");group.label=label;units.set(label,group);picker.append(group)}group.append(new Option(x.title,x.id))});
 const previous=legacyTexts(d.lang);
 if(previous.length){const group=elem("optgroup");group.label="Versiones anteriores con progreso";previous.sort((a,b)=>a.unit-b.unit||a.id.localeCompare(b.id)).forEach(x=>group.append(new Option("UD"+x.unit+" · "+x.title,x.id)));picker.append(group)}
 picker.value=d.id;picker.onchange=()=>{if(picker.value&&guardDraft()){open(picker.value);$("exercisePicker").focus({preventScroll:true})}else picker.value=d.id};
 const pickerRow=elem("div","coursePicker"),pickerLabel=elem("label","","Texto");pickerLabel.htmlFor=picker.id;
 pickerRow.append(pickerLabel,picker);
 const count=elem("span","courseCount",texts.length+" "+(texts.length===1?"texto":"textos")+" · "+units.size+" "+(units.size===1?"unidad":"unidades")+(previous.length?" · "+previous.length+" "+(previous.length===1?"versión anterior":"versiones anteriores"):""));count.setAttribute("aria-live","polite");
 root.append(switcher,pickerRow,count);
}
function renderLegend(){$("legend").replaceChildren();availableFunctions().forEach(([f,n])=>{let s=elem("span","",f+" · "+n);s.style.setProperty("--syn",color(f));$("legend").append(s)})}
function groupAction(g,fieldName){
 if(mode==="solution"){setSentence(words[g.ids[0]].si);showLex(g.ids[0]);showDetails([g]);refreshSentenceView();revealWord(g.ids[0]);return}
 if(g.id===editId&&!$("editor").hidden){focusField(fieldName);return}
 if(!guardDraft())return;
 setSentence(words[g.ids[0]].si);analysisLevel=levelOf(g);selecting=false;anchor=null;selectionAction="range";selected=g.ids.slice();editId=g.id;showLex(g.ids[0]);showEditor(g);renderPassage();updateControls();focusField(fieldName);revealWord(g.ids[0]);
}
function annotation(g,kind,text){
 const e=elem(g?"button":"span",kind,text);if(g){e.type="button";e.dataset.group=g.id;e.setAttribute("aria-label",(kind==="morph"?"Editar morfología: ":"Editar función: ")+text+" de "+g.ids.map(id=>words[id].text).join(" "));e.title=kind==="morph"?"Editar morfología":"Editar función";e.onclick=()=>groupAction(g,kind==="func"?"function":null)}
 return e
}
function renderPassage(){
 const root=$("passage");root.replaceChildren();
 const gs=mode==="solution"?truth:st.groups,segments=gs.filter(g=>levelOf(g)==="segment"),clauses=gs.filter(g=>levelOf(g)==="clause");
 const byId=new Map(),clauseById=new Map();
 segments.forEach(g=>g.ids.forEach(id=>byId.set(id,g)));
 clauses.forEach(g=>g.ids.forEach(id=>{if(!clauseById.has(id))clauseById.set(id,[]);clauseById.get(id).push(g)}));
 const evaluated=st.finished&&mode==="work",graded=evaluated?assess():null;const isRight=g=>!!graded?.rows.some(r=>r.a?.id===g.id&&r.m&&r.f&&r.span);
 const covered=new Set(st.groups.filter(g=>levelOf(g)==="segment").flatMap(g=>g.ids));
 for(let si=0;si<d.sentences.length;si++){
   const section=elem("div","sentenceBlock"),line=elem("div","sentence");section.dataset.sentence=si;line.setAttribute("aria-label","Oración "+(si+1));
   const tokens=words.filter(w=>w.si===si),head=elem("div","sentenceHeading"),number=elem("span","sentenceNumber",String(si+1)),progress=elem("span","sentenceMini",tokens.filter(w=>covered.has(w.id)).length+"/"+tokens.length);
   head.append(number,progress);section.append(head);
   const scoped=clauses.filter(g=>words[g.ids[0]]?.si===si).sort((a,b)=>a.ids[0]-b.ids[0]||b.ids.length-a.ids.length);
   // Inner clauses get the rail nearest the words; containing clauses occupy higher lanes.
   const lane=g=>Math.max(0,...scoped.filter(h=>h!==g&&h.ids.length<g.ids.length&&h.ids.every(id=>g.ids.includes(id))).map(h=>lane(h)+1));
   line.style.setProperty("--rail-space",scoped.length?(Math.max(...scoped.map(lane))+1)*26+"px":"0px");
   for(let i=0;i<tokens.length;){
     let w=tokens[i],g=byId.get(w.id),run=[w];i++;
     if(g)while(i<tokens.length&&byId.get(tokens[i].id)===g)run.push(tokens[i++]);
     let c=elem("span","cluster"+(g?" annotated":""));if(g)c.style.setProperty("--syn",color(g.f));if(g&&evaluated)c.classList.add(isRight(g)?"right":"wrong");
     let m=annotation(g,"morph",g?.m||""),f=annotation(g,"func",(g?.f||"")+(g&&g.ids.length!==run.length?" · "+(segments.indexOf(g)+1):""));
     let row=elem("span","words");run.forEach(t=>{
       let b=elem("button","word",t.text);b.type="button";b.dataset.word=t.id;b.lang=d.lang;
       const enclosed=clauseById.get(t.id)||[];if(enclosed.length){b.classList.add("clauseWord");b.style.setProperty("--clause",color(enclosed.slice().sort((a,b)=>a.ids.length-b.ids.length)[0].f))}
       b.setAttribute("aria-label",t.text+(g?", "+g.m+", "+g.f:"")+(enclosed.length?", dentro de subordinada":""));
       b.setAttribute("aria-pressed",String(selected.includes(t.id)));
       if(selected.includes(t.id))b.classList.add("selected");if(anchor===t.id)b.classList.add("anchor");if(reviewIds.includes(t.id))b.classList.add("reviewWord");if(lexId===t.id)b.classList.add("lexWord");
       b.onclick=e=>{if(!suppressClick)tap(t.id,e)};row.append(b);
     });c.append(m,row,f);line.append(c);
   }
   section.append(line);
   if(scoped.length){
     const layer=elem("div","clauseLayer");layer.setAttribute("aria-label","Subordinadas de la oración "+(si+1));
     scoped.forEach(g=>{const source=g.ids.map(id=>words[id].text).join(" ");const chip=elem("button","clauseChip"+(evaluated?(isRight(g)?" clauseRight":" clauseWrong"):""),g.m+" · "+g.f+" — "+source);chip.type="button";chip.dataset.clause=g.id;chip.style.setProperty("--clause",color(g.f));chip.onclick=()=>groupAction(g,"function");layer.append(chip)});
     section.append(layer);
     // Keep a full labelled control below each clause as an accessible fallback for very narrow lines.
     line._clauseRails=scoped.map(g=>({g,lane:lane(g),right:!evaluated||isRight(g),evaluated}));
   }
   root.append(section);
 }
 refreshSentenceView();
}
function scheduleBraces(){cancelAnimationFrame(braceFrame);braceFrame=requestAnimationFrame(drawBraces)}
function drawBraces(){
 $("passage").querySelectorAll(".sentence").forEach(line=>{
   line.querySelector(".braceOverlay")?.remove();const rails=line._clauseRails;if(!rails?.length||!line.getClientRects().length)return;
   const box=line.getBoundingClientRect(),rows=[];
   for(const b of line.querySelectorAll(".word")){
     const r=b.getBoundingClientRect(),c=b.closest(".cluster").getBoundingClientRect();
     let row=rows.find(x=>Math.abs(x.y-r.top)<5);if(!row){row={y:r.top,bottom:r.bottom,items:[],wrapped:false};rows.push(row)}
     row.bottom=Math.max(row.bottom,c.bottom);row.wrapped||=c.bottom-r.bottom>45;
     row.items.push({id:Number(b.dataset.word),left:r.left-box.left,right:r.right-box.left});
   }
   const layer=elem("div","braceOverlay");
   for(const {g,lane,right,evaluated} of rails){
     for(const row of rows){
       if(row.wrapped)continue;
       const included=row.items.filter(x=>g.ids.includes(x.id));if(!included.length)continue;
       const left=Math.min(...included.map(x=>x.left)),end=Math.max(...included.map(x=>x.right)),width=Math.max(16,end-left);
       const b=elem("button","clauseBrace"+(evaluated?(right?" braceRight":" braceWrong"):""));b.type="button";b.tabIndex=-1;b.dataset.clause=g.id;b.title=g.m+" · "+g.f;b.setAttribute("aria-label",g.m+" · "+g.f+"; editar subordinada");
       b.style.setProperty("--clause",color(g.f));b.style.left=left+"px";b.style.top=(row.bottom-box.top+lane*26+2)+"px";b.style.width=width+"px";
       b.classList.toggle("continuesLeft",included[0].id!==g.ids[0]);b.classList.toggle("continuesRight",included.at(-1).id!==g.ids.at(-1));
       if(width>=72)b.append(elem("span","braceLabel",g.m+" · "+g.f));
       b.onclick=()=>groupAction(g,"function");layer.append(b);
     }
   }
   line.append(layer);
 })
}

function showDetails(gs){
 $("details").hidden=false;lexOpen=true;syncInspector();
 const ids=new Set(gs.filter(g=>levelOf(g)==="segment").flatMap(g=>g.ids));
 const variants=alternatives.filter(g=>g.ids.some(id=>ids.has(id)));
 $("detailText").textContent=gs.map(g=>(levelOf(g)==="clause"?"Subordinada · ":"")+g.m+" · "+g.f+" — "+g.translation).join("\n");
 $("detailNote").textContent=[...gs.map(g=>g.note).filter(Boolean),...variants.map(g=>"Alternativa admitida: "+g.ids.map(id=>words[id].text).join(" ")+" · "+g.m+" · "+g.f+" — "+g.note)].join("\n");
}
function rangeIds(from,to){return words.filter(w=>w.si===words[from].si&&w.id>=Math.min(from,to)&&w.id<=Math.max(from,to)).map(w=>w.id)}
function openSelection(ids,{extend=false,prior=null}={}){
 if(!ids.length)return;
 if(ids.some(id=>words[id].si!==words[ids[0]].si)){$("instruction").textContent="Selecciona dentro de la misma oración.";return}
 if(!extend&&!guardDraft())return;
 const reuse=extend&&!$("editor").hidden,next=[...new Set(ids)].sort((x,y)=>x-y);
 if(reuse&&key(selected)!==key(next))editorDirty=true;
 setSentence(words[ids[0]].si);selected=next;selecting=false;anchor=null;selectionAction="range";
 if(!reuse)editId=prior?.id||null;
 showLex(selected[0]);showEditor(prior,reuse);if(reuse&&editorDirty)saveDraft();renderPassage();updateControls();revealWord(selected[0]);
}
function beginSelection(from=null,extend=false){
 if(mode!=="work")return;
 if(!extend){if(!guardDraft())return;cancel()}
 if(extend&&!selected.length)return;
 selecting=true;anchor=from;selectionAction="range";
 if(from!==null)setSentence(words[from].si);
 renderPassage();updateControls();syncInspector();if(from!==null)revealWord(from,true)
}
function beginTrim(){
 if(mode!=="work"||selecting||$("editor").hidden||selected.length<2)return;
 selecting=true;anchor=null;selectionAction="trim";renderPassage();updateControls();revealWord(selected[0],true)
}
function abortSelectionStep(){
 if(!selecting||$("editor").hidden||!selected.length)return false;
 selecting=false;anchor=null;selectionAction="range";
 renderPassage();updateControls();revealWord(selected[0]);return true
}
function tap(id,e={}){
 if(mode==="solution"){setSentence(words[id].si);showLex(id);showDetails(truth.filter(g=>g.ids.includes(id)));refreshSentenceView();revealWord(id);return}
 if(selecting){
   if(selectionAction==="trim"){
     if(!selected.includes(id)){$("instruction").textContent="Toca una palabra del análisis seleccionado.";return}
     if(analysisLevel==="clause"&&id!==selected[0]&&id!==selected.at(-1)){$("instruction").textContent="Quita solo una palabra de un extremo de la subordinada.";return}
     if(selected.length<2)return;
     openSelection(selected.filter(x=>x!==id),{extend:true});return
   }
   if(anchor===null){if(selected.length&&words[selected[0]].si!==words[id].si){$("instruction").textContent="Añade tramos de la misma oración.";return}anchor=id;setSentence(words[id].si);renderPassage();updateControls();if(e.detail===0)revealWord(id,true);return}
   if(words[anchor].si!==words[id].si){$("instruction").textContent="Selecciona dentro de la misma oración.";return}
   openSelection([...selected,...rangeIds(anchor,id)],{extend:!!selected.length});return;
 }
 if(e.ctrlKey||e.metaKey){
   if(analysisLevel==="clause"){$("instruction").textContent="Las subordinadas deben ser tramos continuos.";return}
   if(selected.length&&words[selected[0]].si!==words[id].si){$("instruction").textContent="Añade palabras de la misma oración.";return}
   const ids=selected.includes(id)?selected.filter(x=>x!==id):[...selected,id];
   if(!ids.length){if(guardDraft())cancel();return}
   openSelection(ids,{extend:!!selected.length});return
 }
 if(e.shiftKey){
   const start=selected[0]??lexId??id;
   if(words[start].si!==words[id].si){$("instruction").textContent="Amplía dentro de una sola oración.";return}
   openSelection([...selected,...rangeIds(start,id)],{extend:!!selected.length});return
 }
 if(db.ui.tapAnalysis){
    if(analysisLevel==="clause"){beginSelection(id);return}
    analyseWord(id);return
  }
  if($("editor").hidden||words[id].si===words[selected[0]]?.si)setSentence(words[id].si);lexCollapsed=false;showLex(id);refreshSentenceView();
 $("passage").querySelectorAll(".lexWord").forEach(b=>b.classList.remove("lexWord"));
 $("passage").querySelector('[data-word="'+id+'"]')?.classList.add("lexWord");
 revealWord(id);
}

function showLex(id){lexId=id;lexOpen=true;let w=words[id],entry=d.lexicon[w.lemma];$("lexBody").hidden=false;$("lexEmpty").hidden=true;$("lemma").replaceChildren(elem("span","lemmaText",entry[0]),document.createTextNode(entry[1]?" "+entry[1]:""));$("gloss").textContent=entry[2]?(mode==="solution"?"Vocabulario del cuaderno. Traducción contextual del sintagma en la solución.":"Consulta el vocabulario de tu cuaderno."):entry[3];$("note").value=st.notes[w.lemma]||"";$("lexActions").hidden=mode==="solution";$("lexAnalyse").textContent=st.groups.some(g=>levelOf(g)===analysisLevel&&g.ids.includes(id))?"Editar análisis":"Analizar palabra";syncInspector()}
$("note").oninput=()=>{if(lexId!==null){st.notes[words[lexId].lemma]=$("note").value;persist()}};
const cases=()=>d.lang==="la"?["Nom.","Voc.","Ac.","Gen.","Dat.","Abl.",...(d.unit>=2?["Loc."]:[])]:["Nom.","Voc.","Ac.","Gen.","Dat."];
const numbers=["s.","pl."],genders=["m.","f.","n."],persons=["1.ª","2.ª","3.ª"],voices=()=>d.lang==="la"?["act.","pas.",...(d.unit>=7?[["dep.","dep. · deponente"]]:[])]:d.unit<6?["act."]:["act.","med.","pas.","med.-pas."],times=()=>d.lang==="la"?["pres.",...(d.unit>=2?["impf."]:[]),...(d.unit>=4?["perf.","plusc."]:[]),...(d.unit>=7?["fut."]:[])]:["pres.",...(d.unit>=11?["impf.","fut."]:[]),...(d.unit>=12?["aor."]:[]),...(d.unit>=13?["perf.","plusc."]:[])];
let drag=null,suppressClick=false,fields={};const passage=$("passage");
function clearDrag(){drag=null;passage.querySelectorAll(".dragPreview").forEach(b=>b.classList.remove("dragPreview"))}
passage.addEventListener("pointerdown",e=>{
 const b=e.target.closest?.("[data-word]");if(mode!=="work"||selectionAction==="trim"||!b||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey)return;
 const id=Number(b.dataset.word);drag={pointer:e.pointerId,start:id,end:id,x:e.clientX,y:e.clientY,moved:false,wasSelecting:selecting};
 if(e.pointerType==="mouse"&&e.cancelable)e.preventDefault();
});
window.addEventListener("pointermove",e=>{
 if(!drag||drag.pointer!==e.pointerId)return;
 const b=document.elementFromPoint(e.clientX,e.clientY)?.closest?.("[data-word]");if(!b)return;
 const id=Number(b.dataset.word);if(words[id].si!==words[drag.start].si)return;
 if(id!==drag.start&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>6)drag.moved=true;
 if(!drag.moved)return;drag.end=id;try{if(!passage.hasPointerCapture(e.pointerId))passage.setPointerCapture(e.pointerId)}catch{}
 const preview=new Set(rangeIds(drag.start,id));
 passage.querySelectorAll(".word").forEach(b=>b.classList.toggle("dragPreview",preview.has(Number(b.dataset.word))));
 if(e.cancelable)e.preventDefault()
},{passive:false});
window.addEventListener("pointerup",e=>{
 if(!drag||drag.pointer!==e.pointerId)return;
 const gesture=drag;clearDrag();try{if(passage.hasPointerCapture(e.pointerId))passage.releasePointerCapture(e.pointerId)}catch{}if(!gesture.moved)return;
 suppressClick=true;setTimeout(()=>suppressClick=false,220);
 const adding=gesture.wasSelecting&&selected.length>0;
 if(adding&&words[selected[0]].si!==words[gesture.start].si){$("instruction").textContent="Añade tramos de la misma oración.";return}
 openSelection([...(adding?selected:[]),...rangeIds(gesture.start,gesture.end)],{extend:adding})
});
window.addEventListener("pointercancel",clearDrag);
window.addEventListener("blur",clearDrag);passage.addEventListener("dragstart",e=>e.preventDefault());
function field(name,title,opts,val){
 const wrap=elem("div","choiceField"),l=elem("div","choiceLabel",title),choices=elem("div","choices"),s=elem("select");
 l.id="label-"+name;choices.setAttribute("role","group");choices.setAttribute("aria-labelledby",l.id);
 s.id="field-"+name;s.hidden=true;s.tabIndex=-1;s.setAttribute("aria-label",title);s.append(new Option("—",""));
 const buttons=[];
 opts.forEach(o=>{
   const value=typeof o==="string"?o:o[0],label=typeof o==="string"?o:o[1];
   const shown=name==="function"?value:name==="number"?({"s.":"Singular","pl.":"Plural"}[value]||label):name==="gender"?({"m.":"Masc.","f.":"Fem.","n.":"Neutro"}[value]||label):name==="voice"?value:label;
   const b=elem("button","choice",shown);b.type="button";b.dataset.field=name;b.dataset.value=value;b.title=label;b.setAttribute("aria-label",title+": "+label);
   b.onclick=()=>{if(s.value===value)return;s.value=value;s.dispatchEvent(new Event("change",{bubbles:true}));if(name==="type"){cancelAnimationFrame(focusFrame);if(!$("editor").hidden)$("fields").querySelector('[data-field="type"][data-value="'+value+'"]')?.focus({preventScroll:true})}};
   s.append(new Option(label,value));choices.append(b);buttons.push(b);
 });
 const sync=()=>{buttons.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.value===s.value)));updatePreview()};
 s.value=val||"";s.addEventListener("change",()=>{editorDirty=true;sync();if(name!=="type"||analysisLevel==="clause")saveDraft()});s.syncChoices=sync;
 wrap.append(l,choices,s);$("fields").append(wrap);fields[name]=s;sync();return s
}
function focusField(name){
 cancelAnimationFrame(focusFrame);const doc=d.id,focused=document.activeElement;focusFrame=requestAnimationFrame(()=>{if(d.id!==doc||$("editor").hidden||document.activeElement!==focused)return;const root=$("fields");const b=(name&&root.querySelector('[data-field="'+name+'"][aria-pressed="true"]'))||(name&&root.querySelector('[data-field="'+name+'"]'))||root.querySelector(".choice");if(b){const panel=$("editorScroll"),r=b.getBoundingClientRect(),p=panel.getBoundingClientRect();const top=p.top+4,bottom=p.bottom-4;if(r.bottom>bottom)panel.scrollTop+=r.bottom-bottom+6;else if(r.top<top)panel.scrollTop-=top-r.top+6;b.focus({preventScroll:true})}})
}

function detect(m){if(!m)return "nominal";if(m.startsWith("Prep."))return "prep";if(m.startsWith("Inf."))return "inf";if(m.startsWith("Partic."))return "ptc";if(persons.some(p=>m.startsWith(p)))return "verb";if(m==="Adv.")return "adv";if(m==="Nx.")return "nx";if(m==="Part.")return "part";return "nominal"}
function createFields(type="nominal",g=null){
 let p=g?.m.split(" ")||[];fields={};$("fields").replaceChildren();
 if(analysisLevel==="clause"){
   const kinds=Object.entries(CLAUSE_TYPES).filter(([k])=>k==="Rel."||(d.lang==="la"&&d.unit>=8&&["Inf. no conc.","Causal"].includes(k))||(d.lang==="grc"&&d.unit>=10&&k==="Gen. abs."));
   field("type",d.lang==="grc"?"Tipo de construcción":"Tipo de subordinada",kinds,g?.m);
   field("function",d.lang==="grc"?"Función de la construcción":"Función de la subordinada",availableFunctions().filter(([f])=>["Suj.","CD","CI","CN","Atr.","CC","CAdj."].includes(f)).map(([f,n])=>[f,f+" · "+n]),g?.f);return;
 }
 let kinds=[["nominal","Nominal"],["verb","Verbo personal"],["inf","Infinitivo"],["adv","Adverbio"],["nx","Nexo"]];
 if(d.lang==="la"?d.unit>=2:d.unit>=4)kinds.splice(1,0,["prep","Preposición + régimen"]);if(d.lang==="grc"){kinds=kinds.filter(([k])=>!(k==="inf"&&d.unit<6)&&!(k==="nx"&&d.unit<5));if(d.unit>=5)kinds.push(["part","Partícula"]);if(d.unit>=10)kinds.push(["ptc","Participio"])}
 let cat=field("type","Tipo de unidad",kinds,type);cat.onchange=()=>{createFields(cat.value||"nominal");saveDraft()};
 if(type==="nominal"){
   field("case","Caso",cases(),p[0]);
   field("number","Número",[...numbers,["none","No marcado"]],g?(p.find(x=>numbers.includes(x))||"none"):undefined);
   field("gender","Género",[...genders,["none","No marcado"]],g?(p.find(x=>genders.includes(x))||"none"):undefined);
 }
 if(type==="prep"){field("case","Caso del régimen",cases().filter(x=>!["Nom.","Voc.","Loc."].includes(x)).map(x=>x.toLowerCase()),p[2]);field("number","Número",numbers,p[3])}
 if(type==="verb"){field("person","Persona",persons,p[0]);field("number","Número",numbers,p[1]);field("tense","Tiempo",times(),p[2]);field("mood","Modo",d.lang==="la"&&d.unit>=3?["ind.","imper."]:["ind."],p[3]);if(voiceEnabled())field("voice","Voz",voices(),p[4])}
 if(type==="inf"){if(infTenseEnabled())field("tense","Tiempo",["pres.","perf."],p[1]);if(voiceEnabled())field("voice","Voz",voices(),p[infTenseEnabled()?2:1])}
 if(type==="ptc"){field("tense","Tiempo",["pres."],p[1]);field("voice","Voz",voices(),p[2]);field("case","Caso",cases(),p[3]);field("number","Número",numbers,p[4]);field("gender","Género",genders,p[5])}
 let options=availableFunctions();
 if(type==="prep")options=options.filter(([f])=>["CC","CAg."].includes(f));
 if(type==="verb")options=options.filter(([f])=>f==="V");
 if(type==="adv")options=options.filter(([f])=>f==="CC");
 if(type==="nx")options=options.filter(([f])=>f==="Nx.");
 if(type==="part")options=options.filter(([f])=>f==="Part.");
 if(type==="ptc")options=options.filter(([f])=>["CN","CPred. Suj.","CPred. CD","CC","V","Suj.","CD","Atr."].includes(f));
 if(type==="nominal"||type==="inf")options=options.filter(([f])=>!["Nx.","Part."].includes(f));if(type!=="inf")options=options.filter(([f])=>f!=="CInf.");
 let f=field("function","Función",options.map(([a,b])=>[a,a+" · "+b]),g?.f);if(options.length===1){f.value=options[0][0];f.syncChoices()}updatePreview();
}
const builders={nominal:v=>[v.case,v.number==="none"?null:v.number,v.gender==="none"?null:v.gender].filter(Boolean).join(" "),prep:v=>["Prep. +",v.case,v.number].filter(Boolean).join(" "),verb:v=>[v.person,v.number,v.tense,v.mood,v.voice].filter(Boolean).join(" "),inf:v=>["Inf.",v.tense,v.voice].filter(Boolean).join(" "),ptc:v=>["Partic.",v.tense,v.voice,v.case,v.number,v.gender].filter(Boolean).join(" "),adv:()=>"Adv.",nx:()=>"Nx.",part:()=>"Part."};
const formValues=()=>Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,v.value]));
function renderEditorProgress(){
 const values=Object.values(formValues()),done=values.filter(Boolean).length;
 $("editorProgress").textContent=done+"/"+values.length+" campos"+(draftMessage?" · "+draftMessage:"");
}
function updatePreview(){
 const v=formValues(),m=analysisLevel==="clause"?v.type:builders[v.type]?.(v);
 $("previewMorph").textContent=m||"";
 $("previewFunc").textContent=v.function||"";
 $("preview").style.setProperty("--syn",v.function?color(v.function):"var(--line)");renderEditorProgress();
}
function renderSelectedEntries(){
 const root=$("selectedEntries");root.replaceChildren();
 const seen=new Set();
 for(const id of selected){
  const w=words[id],entry=d.lexicon[w.lemma];if(!entry||seen.has(w.lemma))continue;
  seen.add(w.lemma);
  const line=elem("div","selectedEntry");
  if(selected.length>1){const surface=elem("span","selectedEntrySurface",w.text+" — ");surface.lang=d.lang;line.append(surface)}
  const lemma=elem("span","selectedEntryLemma",entry[0]);lemma.lang=d.lang;
  line.append(lemma);if(entry[1])line.append(document.createTextNode(" "+entry[1]));
  if(!entry[2]&&entry[3])line.append(elem("span","selectedEntryGloss"," · "+entry[3]));
  root.append(line)
 }
 $("selectedEntryLabel").textContent=seen.size===1?"Enunciado":"Enunciados";
 $("selectedEntriesBox").hidden=!seen.size;
}
function showEditor(g=null,reuse=false,restoring=false){
 if(!reuse&&!restoring)dropDraft();
 $("editor").hidden=false;$("editorTitle").textContent=analysisLevel==="clause"?(d.lang==="grc"?"Analizar construcción":"Analizar subordinada"):editId?"Editar análisis":selected.length===1?"Analizar palabra":"Analizar sintagma";
 $("selectedText").textContent=selected.map((id,i)=>(i>0&&id!==selected[i-1]+1?"… ":"")+words[id].text).join(" ");
 $("selectedText").lang=d.lang;renderSelectedEntries();
 $("remove").hidden=!editId;$("saveNext").hidden=!!editId||analysisLevel==="clause";$("error").textContent="";$("editorExtend").hidden=analysisLevel==="clause";$("editorGrow").hidden=false;$("editorTrim").hidden=selected.length<2;
 if(!reuse){createFields(detect(g?.m),g);editorDirty=false;lexCollapsed=isSheet();sheetExpanded=false;$("inspector").scrollTop=0;$("editorScroll").scrollTop=0}
 updatePreview();syncInspector()
}
function cancel({keepDraft=false}={}){
 if(!keepDraft)dropDraft();else draftMessage="";
 cancelAnimationFrame(focusFrame);cancelAnimationFrame(revealFrame);selecting=false;anchor=null;selectionAction="range";selected=[];editId=null;editorDirty=false;lexOpen=false;sheetExpanded=false;lexCollapsed=false;$("editor").hidden=true;$("error").textContent="";renderPassage();updateControls();syncInspector()
}
function updateControls(){
 const sol=mode==="solution",h=history();
 $("passage").classList.toggle("selecting",selecting);$("passage").classList.toggle("trimming",selecting&&selectionAction==="trim");$("tools").hidden=sol;$("finish").hidden=st.finished||sol;$("review").hidden=!st.finished||sol;$("back").hidden=!sol;$("results").hidden=!st.finished;
 $("levels").hidden=!clauseEnabled();$("clauseLevel").textContent=d.lang==="grc"&&d.unit>=10?"Relativas / gen. abs.":"Subordinadas";$("segmentLevel").setAttribute("aria-pressed",String(analysisLevel==="segment"));$("clauseLevel").setAttribute("aria-pressed",String(analysisLevel==="clause"));
 $("extend").disabled=!selected.length||selecting||analysisLevel==="clause";$("editorExtend").disabled=$("extend").disabled;$("editorGrow").disabled=!selected.length||selecting;$("editorTrim").disabled=selected.length<2||selecting;
 $("save").disabled=$("saveNext").disabled=$("remove").disabled=selecting;$("tapMode").disabled=selecting;
 $("tapMode").setAttribute("aria-pressed",String(db.ui.tapAnalysis));$("tapMode").textContent=db.ui.tapAnalysis?"Toque: analizar":"Toque: vocabulario";
 $("select").setAttribute("aria-pressed",String(selecting));$("clear").disabled=!selecting&&!selected.length;$("clear").textContent=selecting&&!$("editor").hidden&&selected.length?"Volver":"Cancelar";$("clear").setAttribute("aria-label",selecting&&!$("editor").hidden&&selected.length?"Volver al análisis sin modificar la selección":"Cancelar");
 $("undo").disabled=sol||!h.undo.length;$("redo").disabled=sol||!h.redo.length;
 $("lexActions").hidden=sol||selecting;
 const unit=analysisLevel==="clause"?(d.lang==="grc"?"construcción":"subordinada"):"sintagma";$("select").textContent=selecting?(selectionAction==="trim"?"Quitando…":"Seleccionando…"):"Seleccionar "+unit;
 $("instruction").textContent=selecting?(selectionAction==="trim"?(analysisLevel==="clause"?"Toca un extremo de la subordinada.":"Toca la palabra que quieres quitar."):(anchor===null?"Toca la primera palabra del tramo o arrastra sobre las palabras.":"Toca la última palabra del tramo.")):(analysisLevel==="clause"?(d.lang==="grc"?"Selecciona toda la relativa o el genitivo absoluto; analiza sus componentes en Sintagmas.":"Selecciona toda la subordinada; sus componentes se analizan en Sintagmas."):(db.ui.tapAnalysis?"Toca para analizar o editar; arrastra para seleccionar.":"Toca para consultar vocabulario; arrastra para analizar. Edita un análisis pulsando sus etiquetas."));
 const n=new Set(st.groups.filter(g=>levelOf(g)==="segment").flatMap(g=>g.ids)).size,c=st.groups.filter(g=>levelOf(g)==="clause").length;
 $("status").textContent=(sol?"Solución interactiva · toca cualquier palabra para ver su análisis y traducción":n+" de "+words.length+" palabras analizadas"+(clauseEnabled()?" · "+c+(d.lang==="grc"?" construcciones señaladas":" subordinadas señaladas"):""))+(storageOK?"":" · almacenamiento local no disponible");
 refreshSentenceView();updateErrorNav();syncInspector()
}
function switchLevel(level){if((level==="clause"&&!clauseEnabled())||analysisLevel===level)return;if(!guardDraft())return;analysisLevel=level;cancel()}
$("segmentLevel").onclick=()=>switchLevel("segment");$("clauseLevel").onclick=()=>switchLevel("clause");
$("select").onclick=()=>{if(selecting){if(!abortSelectionStep()&&guardDraft())cancel()}else beginSelection()};
$("extend").onclick=$("editorExtend").onclick=()=>{if(analysisLevel==="segment")beginSelection(null,true)};
$("editorGrow").onclick=()=>{if(selected.length&&!selecting)beginSelection(selected.at(-1),true)};
$("editorTrim").onclick=beginTrim;
$("tapMode").onclick=()=>{db.ui.tapAnalysis=!db.ui.tapAnalysis;persist();updateControls()};
$("clear").onclick=$("editorClose").onclick=$("sheetClose").onclick=closePanel;
$("sheetExpand").onclick=()=>{sheetExpanded=!sheetExpanded;syncInspector();if(selected.length)revealWord(selected[0]);else if(lexId!==null)revealWord(lexId)};
$("lexToggle").onclick=()=>{lexCollapsed=!lexCollapsed;syncInspector();if(!lexCollapsed)$("lex").scrollIntoView({block:"nearest",inline:"nearest"})};
function analyseWord(id){
 const g=st.groups.filter(g=>levelOf(g)===analysisLevel&&g.ids.includes(id)).sort((a,b)=>a.ids.length-b.ids.length)[0];
 if(g)groupAction(g,null);else openSelection([id])
}
$("lexAnalyse").onclick=()=>{if(lexId!==null&&mode==="work")analyseWord(lexId)};
$("lexRange").onclick=()=>{if(lexId!==null)beginSelection(lexId)};
function changeHistory(direction){
 if(mode!=="work"||!guardDraft())return;
 const h=history(),other=direction==="undo"?"redo":"undo";if(!h[direction].length)return;
 h[other].push(snapshot());const old=h[direction].pop();st.groups=old.groups;st.finished=old.finished;
 reviewIndex=-1;reviewIds=[];$("details").hidden=true;persist();cancel();renderTranslations();renderResults();updateControls()
}
$("undo").onclick=()=>changeHistory("undo");$("redo").onclick=()=>changeHistory("redo");
function afterMutation(){
 st.finished=false;editorDirty=false;reviewIndex=-1;reviewIds=[];$("details").hidden=true;const saved=persist();cancel({keepDraft:!saved});renderTranslations();renderResults();updateControls()
}
function saveAnalysis(advance=false){
 if(selecting)return;
 const vals=formValues();
 const missing=Object.keys(vals).find(name=>!vals[name]);if(missing){$("error").textContent="Completa: "+fields[missing].getAttribute("aria-label")+".";focusField(missing);return}if(!selected.length)return;
 if(selected.some(id=>words[id].si!==words[selected[0]].si)){$("error").textContent="Selecciona dentro de una sola oración.";return}
 if(analysisLevel==="clause"&&selected.some((id,i)=>i>0&&id!==selected[i-1]+1)){$("error").textContent="La subordinada debe ser un tramo continuo.";return}
 const sameLevel=st.groups.filter(g=>g.id!==editId&&levelOf(g)===analysisLevel&&g.ids.some(id=>selected.includes(id)));
 const crossing=sameLevel.some(g=>{if(analysisLevel==="segment")return true;const contains=g.ids.every(id=>selected.includes(id)),inside=selected.every(id=>g.ids.includes(id));return contains===inside});
 if(crossing){$("error").textContent=analysisLevel==="segment"?"La selección coincide con otro análisis. Elimínalo antes de asignar uno nuevo.":"Las subordinadas pueden estar contenidas unas en otras, pero no duplicarse ni cruzarse.";return}
 const m=analysisLevel==="clause"?vals.type:builders[vals.type](vals);
 const newGroup={id:editId||"u"+(++uid),level:analysisLevel,ids:selected.slice(),m,f:vals.function},last=selected.at(-1);
 remember();st.groups=st.groups.filter(g=>g.id!==editId);st.groups.push(newGroup);afterMutation();if(advance)nextUnanalysed(last,true);else revealWord(last,!isSheet());
};
$("save").onclick=()=>saveAnalysis();$("saveNext").onclick=()=>saveAnalysis(true);
$("remove").onclick=()=>{if(!editId)return;remember();st.groups=st.groups.filter(g=>g.id!==editId);afterMutation()};
function nextUnanalysed(after=null,forceAnalysis=false){
 if(mode!=="work"||!guardDraft())return;
 const covered=new Set(st.groups.filter(g=>levelOf(g)==="segment").flatMap(g=>g.ids)),from=after??selected.at(-1)??lexId??(words.find(w=>w.si===activeSentence)?.id??0)-1;
 const order=[...words.filter(w=>w.id>from),...words.filter(w=>w.id<=from)],w=order.find(w=>!covered.has(w.id));
 if(!w){$("instruction").textContent="Todas las palabras tienen un análisis asignado.";return}
 cancel();analysisLevel="segment";setSentence(w.si);if(forceAnalysis||db.ui.tapAnalysis){openSelection([w.id]);return}showLex(w.id);renderPassage();updateControls();revealWord(w.id,true)
}
$("nextWord").onclick=()=>nextUnanalysed();
function navigateSentence(si){
 if(!guardDraft())return;
 cancel();lexOpen=false;lexId=null;$("lexBody").hidden=true;$("lexEmpty").hidden=false;$("details").hidden=true;reviewIds=[];setSentence(si);renderPassage();updateControls();
 const w=words.find(w=>w.si===activeSentence);if(w)revealWord(w.id)
}
$("prevSentence").onclick=()=>navigateSentence(activeSentence-1);
$("nextSentence").onclick=()=>navigateSentence(activeSentence+1);
function viewPreference(view){if(selected.length)setSentence(words[selected[0]].si);db.ui.view=view;persist();refreshSentenceView();syncInspector()}
$("sentenceMode").onclick=()=>viewPreference("sentence");$("fullMode").onclick=()=>viewPreference("full");$("autoMode").onclick=()=>viewPreference("auto");
function zoom(delta){db.ui.zoom=zooms[Math.min(zooms.length-1,Math.max(0,zooms.indexOf(db.ui.zoom)+delta))];persist();applyPreferences();scheduleBraces()}
$("zoomIn").onclick=()=>zoom(1);$("zoomOut").onclick=()=>zoom(-1);
$("concentrate").onclick=()=>{db.ui.focus=!db.ui.focus;$("legend").hidden=true;$("legendToggle").setAttribute("aria-expanded","false");persist();applyPreferences();scheduleBraces()};
$("helpToggle").onclick=()=>{$("help").hidden=!$("help").hidden;$("helpToggle").setAttribute("aria-expanded",String(!$("help").hidden))};
function onViewport(){if(selected.length)setSentence(words[selected[0]].si);refreshSentenceView();syncInspector();if(selected.length&&!document.activeElement?.matches("textarea,input"))revealWord(selected[0])}
for(const query of [mobile,shortWide]){if(query.addEventListener)query.addEventListener("change",onViewport);else query.addListener(onViewport)}
window.addEventListener("resize",scheduleBraces);
if("ResizeObserver"in window){
 const ro=new ResizeObserver(()=>{if(document.body.classList.contains("inspectorOpen"))document.body.style.setProperty("--sheet-height",Math.ceil($("inspector").getBoundingClientRect().height)+"px");scheduleBraces()});
 ro.observe($("passage"));ro.observe($("inspector"));
}
// Use the visual viewport once: do not subtract the keyboard twice from a dynamic viewport.
let writingFrame=0,writingLayoutFrame=0;
function adjustViewport(){
 const v=window.visualViewport,normal=v&&Math.abs(v.scale-1)<.01,style=document.body.style;
 if(normal){
  style.setProperty("--visible-height",Math.round(v.height)+"px");
  style.setProperty("--keyboard-inset",Math.max(0,Math.round(window.innerHeight-v.height-v.offsetTop))+"px")
 }else{
  style.removeProperty("--visible-height");style.setProperty("--keyboard-inset","0px")
 }
}
function writingMode(){
 const field=document.activeElement,body=document.body;
 const note=isSheet()&&field===$("note")&&body.classList.contains("inspectorOpen");
 const translation=isSheet()&&field?.matches("#translations textarea:not([readonly])");
 body.classList.toggle("writingNote",note);body.classList.toggle("writingTranslation",!!translation);
}
function keepWritingVisible(){
 cancelAnimationFrame(writingLayoutFrame);
 writingLayoutFrame=requestAnimationFrame(()=>{
  if(!isSheet())return;
  const field=document.activeElement;
  if(field===$("note")&&document.body.classList.contains("writingNote")){
    const panel=$("inspector"),r=field.getBoundingClientRect(),p=panel.getBoundingClientRect(),h=panel.querySelector(".sheetHeader").getBoundingClientRect();
    const top=Math.max(p.top,h.bottom)+8,bottom=p.bottom-12;
    if(r.bottom>bottom)panel.scrollTop+=r.bottom-bottom;else if(r.top<top)panel.scrollTop-=top-r.top;
  }else if(field?.matches("#translations textarea:not([readonly])")){
    const v=window.visualViewport,normal=v&&Math.abs(v.scale-1)<.01;
    const top=normal?v.offsetTop:0,bottom=normal?v.offsetTop+v.height:window.innerHeight,r=field.getBoundingClientRect();
    if(r.bottom>bottom-14||r.top<top+8)field.scrollIntoView({block:"center",inline:"nearest",behavior:"instant"});
  }
 })
}
function updateWritingLayout(){adjustViewport();writingMode();keepWritingVisible()}
document.addEventListener("focusin",()=>{cancelAnimationFrame(writingFrame);updateWritingLayout()});
document.addEventListener("focusout",()=>{cancelAnimationFrame(writingFrame);writingFrame=requestAnimationFrame(updateWritingLayout)});
$("note").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.isComposing){e.preventDefault();$("note").blur()}});
window.addEventListener("resize",updateWritingLayout);
if(window.visualViewport){
 window.visualViewport.addEventListener("resize",updateWritingLayout);
 window.visualViewport.addEventListener("scroll",adjustViewport);
}
adjustViewport();
document.addEventListener("keydown",e=>{
 if(e.defaultPrevented||e.isComposing)return;
 const mod=e.ctrlKey||e.metaKey,k=e.key.toLowerCase(),writing=e.target.closest?.("input,textarea,select,[contenteditable=true]");
 if(writing){if(k==="escape"){e.preventDefault();e.target.blur()}return}
 if(k==="escape"){e.preventDefault();closePanel();return}
 if(mode!=="work")return;
 if(mod&&k==="z"){e.preventDefault();changeHistory(e.shiftKey?"redo":"undo");return}
 if(mod&&k==="y"){e.preventDefault();changeHistory("redo");return}
 if(mod&&k==="enter"&&!$("editor").hidden){e.preventDefault();$("save").click();return}
 if(mod||e.altKey||e.repeat)return;
 const id=e.target.dataset?.word!==undefined?Number(e.target.dataset.word):lexId;
 if(k==="delete"&&editId&&!selecting){e.preventDefault();$("remove").click()}
 if((k==="arrowleft"||k==="arrowright")&&e.target.dataset?.word!==undefined){const next=words[Number(e.target.dataset.word)+(k==="arrowleft"?-1:1)];if(next){e.preventDefault();if(e.shiftKey&&mode==="work"&&next.si===words[Number(e.target.dataset.word)].si){openSelection([...selected,...rangeIds(selected[0]??Number(e.target.dataset.word),next.id)],{extend:!!selected.length});revealWord(next.id,true)}else if(guardDraft()){if(!$("editor").hidden)cancel();setSentence(next.si);refreshSentenceView();revealWord(next.id,true)}}return}
 if(k==="a"&&id!==null){e.preventDefault();showLex(id);$("lexAnalyse").click()}
 if(k==="s"){e.preventDefault();if(selecting){if(!abortSelectionStep()&&guardDraft())cancel()}else beginSelection(id)}
 if(k==="n"){e.preventDefault();nextUnanalysed()}
});

function renderTranslations(){let root=$("translations");root.replaceChildren();d.sentences.forEach((s,i)=>{let row=elem("div","translationRow");row.dataset.sentence=i;let source=elem("p","sourceSentence",s.map(a=>a[0]).join(" "));source.lang=d.lang;let l=elem("label","","Oración "+(i+1)),t=elem("textarea");t.setAttribute("aria-label","Traducción de la oración "+(i+1));t.value=st.translations[i]||"";t.readOnly=mode==="solution";t.oninput=()=>{st.translations[i]=t.value;persist()};l.append(t);row.append(source,l);if(st.finished){let ref=elem("div","reference",d.sentenceTranslations[i]);let self=elem("select");self.setAttribute("aria-label","Autoevaluación de la traducción "+(i+1));[["","Valora tu traducción"],["ok","Correcta o equivalente"],["partial","Parcialmente correcta"],["redo","Necesita revisión"]].forEach(([v,n])=>self.append(new Option(n,v)));self.value=st.self[i]||"";self.onchange=()=>{st.self[i]=self.value;persist()};row.append(ref,self)}root.append(row)});refreshSentenceView()}
function reviewErrors(){if(!st.finished)return [];const a=assess();return [...a.rows.filter(r=>!r.span||!r.m||!r.f).map(r=>({g:r.t,r})),...a.extra.map(g=>({g,extra:true}))]}
function updateErrorNav(){const errors=reviewErrors();$("errorNav").hidden=!st.finished||!errors.length;$("prevError").disabled=!errors.length;$("nextError").disabled=!errors.length;$("errorCounter").textContent=reviewIndex>=0?"Error "+(reviewIndex+1)+" de "+errors.length:errors.length+" puntos para revisar"}
function goError(index){const errors=reviewErrors();if(!errors.length||!guardDraft())return;cancel();reviewIndex=(index+errors.length)%errors.length;const {g,extra}=errors[reviewIndex];reviewIds=g.ids.slice();setSentence(words[g.ids[0]].si);showLex(g.ids[0]);if(extra){$("details").hidden=false;$("detailText").textContent=g.m+" · "+g.f;$("detailNote").textContent="Selección adicional que no coincide con ninguna referencia admitida."}else showDetails([g]);renderPassage();updateControls();revealWord(g.ids[0])}
$("prevError").onclick=()=>goError(reviewIndex<0?-1:reviewIndex-1);$("nextError").onclick=()=>goError(reviewIndex+1);
function renderResults(){
 if(!st.finished){$("results").hidden=true;return}
 const a=assess();$("score").textContent=a.correct+" de "+truth.length+" unidades completamente correctas · "+a.span+" selecciones exactas · "+a.morph+" análisis morfológicos correctos · "+a.func+" funciones correctas.";
 const root=$("mistakes");root.replaceChildren();
 a.rows.filter(r=>!r.span||!r.m||!r.f).forEach((r,i)=>{const t=r.t;let row=elem("button","resultRow resultLink",(levelOf(t)==="clause"?"Subordinada · ":"")+t.ids.map(id=>words[id].text).join(" ")+": "+(!r.span?"selección ausente o distinta":[!r.m?"morfología":null,!r.f?"función":null].filter(Boolean).join(" y "))+" · Solución: "+t.m+" "+t.f);row.type="button";row.onclick=()=>goError(i);root.append(row)});
 if(a.extra.length)root.append(elem("p","muted",a.extra.length+" selecciones no coinciden con la segmentación de referencia ni con una alternativa admitida."));
 if(a.accepted.length){const label=elem("h3","alternativeHeading","Análisis alternativos aceptados");root.append(label);for(const r of a.accepted){const t=r.t;root.append(elem("div","resultRow acceptedAlternative",t.ids.map(id=>words[id].text).join(" ")+" · "+t.m+" "+t.f+" — "+t.note))}}
 $("results").hidden=false;
}
function renderAll(){applyPreferences();renderNav();renderLegend();renderPassage();renderTranslations();renderResults();updateControls()}
$("finish").onclick=()=>{if(!guardDraft())return;let n=new Set(st.groups.filter(g=>levelOf(g)==="segment").flatMap(g=>g.ids)).size;let missing=st.translations.filter(x=>x?.trim()).length<d.sentences.length;let missingClauses=st.groups.filter(g=>levelOf(g)==="clause").length<truth.filter(g=>levelOf(g)==="clause").length;if((n<words.length||missing||missingClauses)&&!confirm("Hay análisis, subordinadas o traducciones sin completar. ¿Finalizar igualmente?"))return;st.finished=true;mode="solution";reviewIndex=-1;reviewIds=[];persist();cancel();renderAll();$("details").hidden=true;syncInspector();$("passage").scrollIntoView({block:"start"})};
$("review").onclick=()=>{if(!guardDraft())return;mode="solution";reviewIndex=-1;reviewIds=[];cancel();renderAll();$("details").hidden=true;syncInspector()};$("back").onclick=()=>{mode="work";reviewIndex=-1;reviewIds=[];$("details").hidden=true;cancel();renderAll()};
$("reset").onclick=()=>{if(!confirm("¿Borrar todo el progreso de este ejercicio?"))return;dropDraft();histories.delete(d.id);db.exercises[d.id]=fresh();open(d.id)};
$("legendToggle").onclick=()=>{if(db.ui.focus){db.ui.focus=false;persist();applyPreferences()}let el=$("legend");el.hidden=!el.hidden;$("legendToggle").setAttribute("aria-expanded",String(!el.hidden))};
$("theme").onclick=()=>{db.dark=!document.body.classList.contains("dark");document.body.classList.toggle("dark",db.dark);$("theme").textContent=db.dark?"Modo claro":"Modo oscuro";persist();renderLegend();renderPassage();updatePreview()};
document.body.classList.toggle("dark",!!db.dark);$("theme").textContent=db.dark?"Modo claro":"Modo oscuro";const entryURL=new URL(location.href),entryCourse=entryURL.searchParams.get("course");
const entryLast=resolveExercise(db.ui.lastExercises[entryCourse]);
open(["la","grc"].includes(entryCourse)?(entryLast?.lang===entryCourse?entryLast:courseTexts(entryCourse)[0])?.id:db.current);
if(["la","grc"].includes(entryCourse)&&location.protocol!=="file:"){entryURL.searchParams.delete("course");try{window.history.replaceState(null,"",entryURL.href)}catch{}}
// The new service worker activates only after its full, matching shell is cached.
const manifestLink=document.querySelector('link[rel="manifest"]');
const appScope=manifestLink?new URL("./",manifestLink.href):null;
const canonicalHost=location.hostname.toLowerCase()==="archaiosmagister.github.io";
const appPage=appScope&&appScope.origin===location.origin&&(location.pathname===appScope.pathname||location.pathname===appScope.pathname+"index.html");
if("serviceWorker"in navigator&&location.protocol!=="file:"&&appPage&&(!canonicalHost||appScope.pathname==="/Syntaxis/")){
 const workerURL=new URL("sw.js",appScope).href;
 const version=document.querySelector('meta[name="syntaxis-version"]')?.content;
 const button=$("checkUpdate"),message=$("updateStatus");
 let registration=null,checking=false,availableVersion=null;
 button.hidden=false;
 const ownWorker=w=>w?.scriptURL===workerURL;
 const tellVersion=()=>{const c=navigator.serviceWorker.controller;if(ownWorker(c))c.postMessage({type:"SYNTAXIS_VERSION"})};
 function setUpdateStatus(text){message.textContent=text;message.hidden=!text}
 function announce(next){
  availableVersion=next;$("updateNotice").hidden=false;button.textContent="Actualizar PWA";button.classList.add("updateAvailable");
 }
 navigator.serviceWorker.addEventListener("message",e=>{
  if(ownWorker(e.source)&&e.data?.type==="SYNTAXIS_VERSION"&&e.data.version&&version&&e.data.version!==version)announce(e.data.version);
 });
 navigator.serviceWorker.addEventListener("controllerchange",tellVersion);
 function applyUpdate(){
  if(editorDirty){if(!confirm("Hay un análisis sin guardar. ¿Actualizar y recuperar el borrador después?"))return false;if(!saveDraft()){setUpdateStatus("No se ha podido guardar el borrador. No se recargará la aplicación.");return false}}
  persist();
  if(!storageOK){setUpdateStatus("No se ha podido guardar el progreso. No se recargará la aplicación.");return false}
  location.reload();return true
 }
 $("applyUpdate").onclick=applyUpdate;
 const queryVersion=()=>new Promise(resolve=>{
  const c=navigator.serviceWorker.controller;if(!ownWorker(c)){resolve(null);return}
  let timer;
  const done=value=>{clearTimeout(timer);navigator.serviceWorker.removeEventListener("message",receive);resolve(value)};
  const receive=e=>{if(ownWorker(e.source)&&e.data?.type==="SYNTAXIS_VERSION")done(e.data.version||null)};
  navigator.serviceWorker.addEventListener("message",receive);timer=setTimeout(()=>done(null),3500);c.postMessage({type:"SYNTAXIS_VERSION"})
 });
 function waitForWorker(worker){return new Promise(resolve=>{
  let timer;const finish=state=>{clearTimeout(timer);worker.removeEventListener("statechange",changed);resolve(state)};
  const changed=()=>{if(["activated","redundant"].includes(worker.state))finish(worker.state)};
  timer=setTimeout(()=>finish(worker.state),25000);worker.addEventListener("statechange",changed);changed()
 })}
 async function checkForUpdate(){
  if(checking)return;
  if(availableVersion){applyUpdate();return}
  checking=true;button.disabled=true;button.setAttribute("aria-busy","true");setUpdateStatus("Buscando actualizaciones…");
  try{
   if(!navigator.onLine)throw Error("offline");
   const reg=registration||await registrationReady;
   if(!reg||reg.scope!==appScope.href)throw Error("scope");
   await reg.update();
   const installing=reg.installing||reg.waiting||(reg.active?.state==="activating"?reg.active:null);
   if(installing){
    const state=await waitForWorker(installing);
    if(state==="redundant")throw Error("incomplete");
    if(state!=="activated"){setUpdateStatus("La actualización todavía se está preparando. Conservas la versión actual.");return}
   }
   const installed=await queryVersion();
   if(installed&&installed!==version)announce(installed);
   if(availableVersion){setUpdateStatus("Nueva versión disponible.");applyUpdate()}
   else if(installed===version)setUpdateStatus("Syntaxis está actualizado.");
   else setUpdateStatus("No se ha podido confirmar la versión. Puedes volver a comprobarla.")
  }catch{
   setUpdateStatus(!navigator.onLine?"Sin conexión. Puedes seguir utilizando Syntaxis.":"No se ha podido comprobar o preparar la actualización. Se conserva la versión actual.")
  }finally{checking=false;button.disabled=false;button.removeAttribute("aria-busy")}
 }
 button.onclick=checkForUpdate;
 const registrationReady=navigator.serviceWorker.register(workerURL,{scope:appScope.href,updateViaCache:"none"}).then(reg=>{
  if(reg.scope!==appScope.href)return null;
  registration=reg;tellVersion();reg.update().catch(()=>{});
  let lastCheck=Date.now();
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&Date.now()-lastCheck>60000){lastCheck=Date.now();reg.update().catch(()=>{})}});
  return reg
 }).catch(()=>null);
}
})();