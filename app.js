"use strict";
(() => {
const $=id=>document.getElementById(id);
const COLORS={"Suj.":"#36794a","CD":"#b4473f","V":"#315dad","Atr.":"#8551a3","CI":"#c07929","CN":"#936844","CC":"#278c91","CPred. Suj.":"#b44c86","CPred. CD":"#bb795f","CRV":"#6565a0","CAdj.":"#80852c","CAg.":"#547a9c","Apos.":"#87715f","Apel.":"#9c5469","Nx.":"#777777","Part.":"#969696"};
const DARK={"Suj.":"#95cf9a","CD":"#f5a097","V":"#9ebdff","Atr.":"#d6a6f1","CI":"#f4be78","CN":"#d5a77e","CC":"#83d8da","CPred. Suj.":"#f4a8d1","CPred. CD":"#e7aa94","CRV":"#b9b8ec","CAdj.":"#c7ca7b","CAg.":"#9bc7e4","Apos.":"#c9b3a0","Apel.":"#e6a3b5","Nx.":"#c0c0c0","Part.":"#969696"};
const FUN={"Suj.":"Sujeto","CD":"Complemento directo","V":"Verbo","Atr.":"Atributo","CI":"Complemento indirecto","CN":"Complemento del nombre","CC":"Complemento circunstancial","CPred. Suj.":"Predicativo del sujeto","CPred. CD":"Predicativo del CD","CRV":"Régimen verbal","CAdj.":"Complemento del adjetivo","CAg.":"Complemento agente","Apos.":"Aposición","Apel.":"Apelación","Nx.":"Nexo","Part.":"Partícula"};
COLORS["Dat. pos."]="#82622f";DARK["Dat. pos."]="#e2bb7b";FUN["Dat. pos."]="Dativo posesivo";COLORS["CInf."]="#5c748a";DARK["CInf."]="#a8c8e6";FUN["CInf."]="Complemento de infinitivo concertado";
const CLAUSE_TYPES={"Rel.":"Oración de relativo","Inf. no conc.":"Infinitivo no concertado","Causal":"Oración causal"};
const KEY="syntaxis-v1";let db={};try{db=JSON.parse(localStorage.getItem(KEY)||"{}")||{}}catch{};let storageOK=true;
function persist(){try{localStorage.setItem(KEY,JSON.stringify(db))}catch{storageOK=false}}
const fresh=()=>({groups:[],notes:{},translations:[],finished:false,self:{}});
let d,st,words,truth,alternatives,mode="work",selecting=false,anchor=null,selected=[],editId=null,lexId=null,uid=0,analysisLevel="segment";
function elem(tag,cls,txt){let e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}
function color(f){return (document.body.classList.contains("dark")?DARK:COLORS)[f]||"var(--muted)"}
function key(ids){return ids.slice().sort((a,b)=>a-b).join(",")}
const levelOf=g=>g.level==="clause"?"clause":"segment";
const groupKey=g=>levelOf(g)+":"+key(g.ids);
const clauseEnabled=()=>d.lang==="la"&&d.unit>=6;
const voiceEnabled=()=>d.lang==="grc"||d.unit>=3;
const infTenseEnabled=()=>d.lang==="la"&&d.unit>=8;
function availableFunctions(){return Object.entries(FUN).filter(([f])=>{if(d.lang==="grc")return !["Dat. pos.","CInf."].includes(f);if(f==="Part."||f==="CRV")return false;if(f==="CAg.")return d.unit>=3;if(f==="CAdj."||f==="Apos.")return d.unit>=4;if(f.startsWith("CPred."))return d.unit>=5;if(f==="Dat. pos.")return d.unit>=7;return true})}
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
function open(id){d=CORPUS.find(x=>x.id===id)||CORPUS[0];db.exercises??={};st=db.exercises[d.id]??=fresh();st.groups??=[];st.notes??={};st.translations??=[];st.self??={};uid=Date.now();analysisLevel="segment";({tokens:words,groups:truth,alternatives}=build(d));db.current=d.id;mode=st.finished?"solution":"work";selecting=false;anchor=null;selected=[];editId=null;lexId=null;$("editor").hidden=true;$("error").textContent="";document.body.dataset.lang=d.lang;$("unit").textContent=(d.lang==="la"?"Latín I":"Griego I")+" · Unidad "+d.unit+" · "+d.wordCount+" palabras";$("title").textContent=d.title;$("lexBody").hidden=true;$("lexEmpty").hidden=false;$("details").hidden=true;persist();renderAll()}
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
function renderNav(){
 const root=$("courses");root.replaceChildren();const picker=elem("select");picker.id="exercisePicker";picker.setAttribute("aria-label","Elegir ejercicio");
 const courses=[...CORPUS].sort((a,b)=>(a.lang===b.lang?a.unit-b.unit:a.lang==="la"?-1:1)||a.id.localeCompare(b.id));
 const units=new Map();
 courses.forEach(x=>{const label=(x.lang==="la"?"Latín I":"Griego I")+" · UD"+x.unit;let group=units.get(label);if(!group){group=elem("optgroup");group.label=label;units.set(label,group);picker.append(group)}group.append(new Option(x.title,x.id))});
 picker.value=d.id;picker.onchange=()=>open(picker.value);root.append(picker);
}
function renderLegend(){$("legend").replaceChildren();availableFunctions().forEach(([f,n])=>{let s=elem("span","",f+" · "+n);s.style.setProperty("--syn",color(f));$("legend").append(s)})}
function renderPassage(){
 const root=$("passage");root.replaceChildren();
 const gs=mode==="solution"?truth:st.groups,segments=gs.filter(g=>levelOf(g)==="segment"),clauses=gs.filter(g=>levelOf(g)==="clause");
 const byId=new Map(),clauseById=new Map();
 segments.forEach(g=>g.ids.forEach(id=>byId.set(id,g)));
 clauses.forEach(g=>g.ids.forEach(id=>{if(!clauseById.has(id))clauseById.set(id,[]);clauseById.get(id).push(g)}));
 let evaluated=st.finished&&mode==="work";
 const graded=evaluated?assess():null;const isRight=g=>!!graded?.rows.some(r=>r.a?.id===g.id&&r.m&&r.f&&r.span);
 for(let si=0;si<d.sentences.length;si++){
   let section=elem("div","sentenceBlock"),line=elem("div","sentence");line.setAttribute("aria-label","Oración "+(si+1));
   let tokens=words.filter(w=>w.si===si);
   for(let i=0;i<tokens.length;){
     let w=tokens[i],g=byId.get(w.id),run=[w];i++;
     if(g)while(i<tokens.length&&byId.get(tokens[i].id)===g)run.push(tokens[i++]);
     let c=elem("span","cluster"+(g?" annotated":""));if(g)c.style.setProperty("--syn",color(g.f));if(g&&evaluated)c.classList.add(isRight(g)?"right":"wrong");
     let m=elem("span","morph",g?.m||""),f=elem("span","func",g?.f||"");
     if(g&&g.ids.length!==run.length)f.textContent+=" · "+(segments.indexOf(g)+1);
     let row=elem("span","words");run.forEach(t=>{
       let b=elem("button","word",t.text);b.type="button";b.dataset.word=t.id;b.lang=d.lang;
       const enclosed=clauseById.get(t.id)||[];if(enclosed.length){b.classList.add("clauseWord");b.style.setProperty("--clause",color(enclosed.slice().sort((a,b)=>a.ids.length-b.ids.length)[0].f))}
       b.setAttribute("aria-label",t.text+(g?", "+g.m+", "+g.f:"")+(enclosed.length?", dentro de subordinada":""));
       if(selected.includes(t.id))b.classList.add("selected");if(anchor===t.id)b.classList.add("anchor");b.onclick=()=>{if(!suppressClick)tap(t.id)};row.append(b);
     });c.append(m,row,f);line.append(c);
   }
   section.append(line);
   const scoped=clauses.filter(g=>words[g.ids[0]]?.si===si).sort((a,b)=>a.ids[0]-b.ids[0]||b.ids.length-a.ids.length);
   if(scoped.length){
     const layer=elem("div","clauseLayer");layer.setAttribute("aria-label","Subordinadas de la oración "+(si+1));
     scoped.forEach(g=>{const source=g.ids.map(id=>words[id].text).join(" ");const chip=elem("button","clauseChip"+(evaluated?(isRight(g)?" clauseRight":" clauseWrong"):""),g.m+" · "+g.f+" — "+source);chip.type="button";chip.style.setProperty("--clause",color(g.f));chip.onclick=()=>{if(mode==="solution"){showLex(g.ids[0]);showDetails([g])}else{analysisLevel="clause";selecting=false;anchor=null;selected=g.ids.slice();editId=g.id;showEditor(g);renderPassage();updateControls()}};layer.append(chip)});
     section.append(layer);
   }
   root.append(section);
 }
}
function showDetails(gs){
 $("details").hidden=false;
 const ids=new Set(gs.filter(g=>levelOf(g)==="segment").flatMap(g=>g.ids));
 const variants=alternatives.filter(g=>g.ids.some(id=>ids.has(id)));
 $("detailText").textContent=gs.map(g=>(levelOf(g)==="clause"?"Subordinada · ":"")+g.m+" · "+g.f+" — "+g.translation).join("\n");
 $("detailNote").textContent=[...gs.map(g=>g.note).filter(Boolean),...variants.map(g=>"Alternativa admitida: "+g.ids.map(id=>words[id].text).join(" ")+" · "+g.m+" · "+g.f+" — "+g.note)].join("\n");
}
function tap(id){
 if(mode==="solution"){showLex(id);showDetails(truth.filter(g=>g.ids.includes(id)));return}
 if(selecting){
   if(anchor===null){if(selected.length&&words[selected[0]].si!==words[id].si){$("instruction").textContent="Añade tramos de la misma oración.";return}anchor=id;renderPassage();$("instruction").textContent="Ahora toca la última palabra del tramo.";return}
   if(words[anchor].si!==words[id].si){$("instruction").textContent="Selecciona dentro de la misma oración.";return}
   const range=words.filter(w=>w.id>=Math.min(anchor,id)&&w.id<=Math.max(anchor,id)).map(w=>w.id);
   selected=[...new Set([...selected,...range])].sort((a,b)=>a-b);anchor=null;selecting=false;const prior=editId?st.groups.find(g=>g.id===editId):null;showEditor(prior);renderPassage();updateControls();return;
 }
 showLex(id);let g=st.groups.filter(g=>levelOf(g)===analysisLevel&&g.ids.includes(id)).sort((a,b)=>a.ids.length-b.ids.length)[0];if(g){selected=g.ids.slice();editId=g.id;showEditor(g);renderPassage();updateControls()}
}
function showLex(id){lexId=id;let w=words[id],entry=d.lexicon[w.lemma];$("lexBody").hidden=false;$("lexEmpty").hidden=true;$("lemma").replaceChildren(elem("span","lemmaText",entry[0]),document.createTextNode(entry[1]?" "+entry[1]:""));$("gloss").textContent=entry[2]?(mode==="solution"?"Vocabulario del cuaderno. Traducción contextual del sintagma en la solución.":"Consulta el vocabulario de tu cuaderno."):entry[3];$("note").value=st.notes[w.lemma]||""}
$("note").oninput=()=>{if(lexId!==null){st.notes[words[lexId].lemma]=$("note").value;persist()}};
const cases=()=>d.lang==="la"?["Nom.","Voc.","Ac.","Gen.","Dat.","Abl.",...(d.unit>=2?["Loc."]:[])]:["Nom.","Voc.","Ac.","Gen.","Dat."];
const numbers=["s.","pl."],genders=["m.","f.","n."],persons=["1.ª","2.ª","3.ª"],voices=()=>d.lang==="la"?["act.","pas.",...(d.unit>=7?[["dep.","dep. · deponente"]]:[])]:["act.","med.","pas.","med.-pas."],times=()=>d.lang==="la"?["pres.",...(d.unit>=2?["impf."]:[]),...(d.unit>=4?["perf.","plusc."]:[]),...(d.unit>=7?["fut."]:[])]:["pres."];
let dragStart=null,dragEnd=null,dragMoved=false,suppressClick=false;const passage=$("passage");passage.addEventListener("pointerdown",e=>{let b=e.target.closest?.("[data-word]");if(!selecting||!b)return;dragStart=Number(b.dataset.word);dragEnd=dragStart;dragMoved=false;});passage.addEventListener("pointermove",e=>{if(dragStart===null||!selecting)return;let b=document.elementFromPoint(e.clientX,e.clientY)?.closest?.("[data-word]");if(b&&words[Number(b.dataset.word)].si===words[dragStart].si){dragEnd=Number(b.dataset.word);if(dragEnd!==dragStart){dragMoved=true;if(e.cancelable)e.preventDefault()}}});passage.addEventListener("pointerup",e=>{if(dragStart!==null&&dragMoved&&selecting){anchor=dragStart;tap(dragEnd);suppressClick=true;setTimeout(()=>suppressClick=false,250)}dragStart=null;dragEnd=null;dragMoved=false});passage.addEventListener("pointercancel",()=>{dragStart=null;dragEnd=null;dragMoved=false});let fields={};function field(name,title,opts,val){let l=elem("label","",title),s=elem("select");s.id="field-"+name;s.setAttribute("aria-label",title);s.append(new Option("—",""));opts.forEach(o=>s.append(new Option(typeof o==="string"?o:o[1],typeof o==="string"?o:o[0])));s.value=val||"";l.append(s);$("fields").append(l);fields[name]=s;return s}
function detect(m){if(!m)return "nominal";if(m.startsWith("Prep."))return "prep";if(m.startsWith("Inf."))return "inf";if(persons.some(p=>m.startsWith(p)))return "verb";if(m==="Adv.")return "adv";if(m==="Nx.")return "nx";if(m==="Part.")return "part";return "nominal"}
function createFields(type="nominal",g=null){
 let p=g?.m.split(" ")||[];fields={};$("fields").replaceChildren();
 if(analysisLevel==="clause"){
   const kinds=Object.entries(CLAUSE_TYPES).filter(([k])=>k==="Rel."||d.unit>=8);
   field("type","Tipo de subordinada",kinds,g?.m);
   field("function","Función de la subordinada",availableFunctions().filter(([f])=>["Suj.","CD","CI","CN","Atr.","CC","CAdj."].includes(f)).map(([f,n])=>[f,f+" · "+n]),g?.f);return;
 }
 let kinds=[["nominal","Nominal"],["verb","Verbo personal"],["inf","Infinitivo"],["adv","Adverbio"],["nx","Nexo"]];
 if(d.lang==="grc"||d.unit>=2)kinds.splice(1,0,["prep","Preposición + régimen"]);if(d.lang==="grc")kinds.push(["part","Partícula"]);
 let cat=field("type","Tipo de unidad",kinds,type);cat.onchange=()=>createFields(cat.value||"nominal");
 if(type==="nominal"){
   field("case","Caso",cases(),p[0]);
   field("number","Número",[...numbers,["none","No marcado"]],g?(p[1]||"none"):undefined);
   field("gender","Género",[...genders,["none","No marcado"]],g?(p[2]||"none"):undefined);
 }
 if(type==="prep"){field("case","Caso del régimen",cases().filter(x=>!["Nom.","Voc.","Loc."].includes(x)).map(x=>x.toLowerCase()),p[2]);field("number","Número",numbers,p[3])}
 if(type==="verb"){field("person","Persona",persons,p[0]);field("number","Número",numbers,p[1]);field("tense","Tiempo",times(),p[2]);field("mood","Modo",d.lang==="la"&&d.unit>=3?["ind.","imper."]:["ind."],p[3]);if(voiceEnabled())field("voice","Voz",voices(),p[4])}
 if(type==="inf"){if(infTenseEnabled())field("tense","Tiempo",["pres.","perf."],p[1]);if(voiceEnabled())field("voice","Voz",voices(),p[infTenseEnabled()?2:1])}
 let options=availableFunctions();
 if(type==="prep")options=options.filter(([f])=>["CC","CAg."].includes(f));
 if(type==="verb")options=options.filter(([f])=>f==="V");
 if(type==="adv")options=options.filter(([f])=>f==="CC");
 if(type==="nx")options=options.filter(([f])=>f==="Nx.");
 if(type==="part")options=options.filter(([f])=>f==="Part.");
 if(type==="nominal"||type==="inf")options=options.filter(([f])=>!["Nx.","Part."].includes(f));if(type!=="inf")options=options.filter(([f])=>f!=="CInf.");
 let f=field("function","Función",options.map(([a,b])=>[a,a+" · "+b]),g?.f);if(options.length===1)f.value=options[0][0];
}
function showEditor(g=null){$("editor").hidden=false;$("selectedText").textContent=selected.map(id=>words[id].text).join(" ");$("remove").hidden=!editId;$("error").textContent="";createFields(detect(g?.m),g)}
function cancel(){selecting=false;anchor=null;selected=[];editId=null;$("editor").hidden=true;$("error").textContent="";renderPassage();updateControls()}
function updateControls(){
 let sol=mode==="solution";$("passage").classList.toggle("selecting",selecting);$("tools").hidden=sol;$("instruction").hidden=sol;$("finish").hidden=st.finished||sol;$("review").hidden=!st.finished||sol;$("back").hidden=!sol;$("results").hidden=!st.finished;
 $("levels").hidden=!clauseEnabled();$("segmentLevel").setAttribute("aria-pressed",String(analysisLevel==="segment"));$("clauseLevel").setAttribute("aria-pressed",String(analysisLevel==="clause"));
 $("extend").disabled=!selected.length||selecting||analysisLevel==="clause";$("select").setAttribute("aria-pressed",String(selecting));
 const unit=analysisLevel==="clause"?"subordinada":"sintagma";$("select").textContent=selecting?"Seleccionando…":"Seleccionar "+unit;
 $("instruction").textContent=selecting?(anchor===null?"Toca la primera palabra del tramo o arrastra sobre las palabras.":"Toca la última palabra del tramo."):(analysisLevel==="clause"?"Selecciona toda la subordinada y asigna su tipo y función; sus componentes se analizan en el nivel Sintagmas.":"Toca una palabra para consultar su enunciado. Para analizar, activa «Seleccionar sintagma» y toca la primera y la última palabra (dos veces la misma para una sola).");
 let n=new Set(st.groups.filter(g=>levelOf(g)==="segment").flatMap(g=>g.ids)).size,c=st.groups.filter(g=>levelOf(g)==="clause").length;
 $("status").textContent=(sol?"Solución interactiva · toca cualquier palabra para ver su análisis y traducción":n+" de "+words.length+" palabras analizadas"+(clauseEnabled()?" · "+c+" subordinadas señaladas":""))+(storageOK?"":" · almacenamiento local no disponible");
}
$("segmentLevel").onclick=()=>{analysisLevel="segment";cancel()};
$("clauseLevel").onclick=()=>{if(clauseEnabled()){analysisLevel="clause";cancel()}};
$("select").onclick=()=>{if(selecting){cancel();return}cancel();selecting=true;updateControls()};$("extend").onclick=()=>{selecting=true;anchor=null;updateControls()};$("clear").onclick=cancel;
$("save").onclick=()=>{
 const vals=Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,v.value]));
 if(Object.values(vals).some(v=>!v)){$("error").textContent="Completa todos los campos.";return}if(!selected.length)return;
 if(selected.some(id=>words[id].si!==words[selected[0]].si)){$("error").textContent="Selecciona dentro de una sola oración.";return}
 if(analysisLevel==="clause"&&selected.some((id,i)=>i>0&&id!==selected[i-1]+1)){$("error").textContent="La subordinada debe ser un tramo continuo.";return}
 const sameLevel=st.groups.filter(g=>g.id!==editId&&levelOf(g)===analysisLevel&&g.ids.some(id=>selected.includes(id)));
 const crossing=sameLevel.some(g=>{if(analysisLevel==="segment")return true;const contains=g.ids.every(id=>selected.includes(id)),inside=selected.every(id=>g.ids.includes(id));return contains===inside});
 if(crossing){$("error").textContent=analysisLevel==="segment"?"La selección coincide con otro análisis. Elimínalo antes de asignar uno nuevo.":"Las subordinadas pueden estar contenidas unas en otras, pero no duplicarse ni cruzarse.";return}
 const builders={nominal:()=>[vals.case,vals.number==="none"?null:vals.number,vals.gender==="none"?null:vals.gender].filter(Boolean).join(" "),prep:()=>"Prep. + "+vals.case+" "+vals.number,verb:()=>[vals.person,vals.number,vals.tense,vals.mood,vals.voice].filter(Boolean).join(" "),inf:()=>["Inf.",vals.tense,vals.voice].filter(Boolean).join(" "),adv:()=>"Adv.",nx:()=>"Nx.",part:()=>"Part."};
 const m=analysisLevel==="clause"?vals.type:builders[vals.type]();
 const newGroup={id:editId||"u"+(++uid),level:analysisLevel,ids:selected.slice(),m,f:vals.function};
 st.groups=st.groups.filter(g=>g.id!==editId);st.groups.push(newGroup);st.finished=false;persist();cancel();renderTranslations();renderResults();updateControls();
};
$("remove").onclick=()=>{st.groups=st.groups.filter(g=>g.id!==editId);st.finished=false;persist();cancel();renderTranslations();renderResults();updateControls()};
function renderTranslations(){let root=$("translations");root.replaceChildren();d.sentences.forEach((s,i)=>{let row=elem("div","translationRow"),source=elem("p","sourceSentence",s.map(a=>a[0]).join(" "));source.lang=d.lang;let l=elem("label","","Oración "+(i+1)),t=elem("textarea");t.setAttribute("aria-label","Traducción de la oración "+(i+1));t.value=st.translations[i]||"";t.readOnly=mode==="solution";t.oninput=()=>{st.translations[i]=t.value;persist()};l.append(t);row.append(source,l);if(st.finished){let ref=elem("div","reference",d.sentenceTranslations[i]);let self=elem("select");self.setAttribute("aria-label","Autoevaluación de la traducción "+(i+1));[["","Valora tu traducción"],["ok","Correcta o equivalente"],["partial","Parcialmente correcta"],["redo","Necesita revisión"]].forEach(([v,n])=>self.append(new Option(n,v)));self.value=st.self[i]||"";self.onchange=()=>{st.self[i]=self.value;persist()};row.append(ref,self)}root.append(row)})}
function renderResults(){
 if(!st.finished){$("results").hidden=true;return}
 const a=assess();$("score").textContent=a.correct+" de "+truth.length+" unidades completamente correctas · "+a.span+" selecciones exactas · "+a.morph+" análisis morfológicos correctos · "+a.func+" funciones correctas.";
 const root=$("mistakes");root.replaceChildren();
 a.rows.filter(r=>!r.span||!r.m||!r.f).forEach(r=>{const t=r.t;let row=elem("div","resultRow",(levelOf(t)==="clause"?"Subordinada · ":"")+t.ids.map(id=>words[id].text).join(" ")+": "+(!r.span?"selección ausente o distinta":[!r.m?"morfología":null,!r.f?"función":null].filter(Boolean).join(" y "))+" · Solución: "+t.m+" "+t.f);root.append(row)});
 if(a.extra.length)root.append(elem("p","muted",a.extra.length+" selecciones no coinciden con la segmentación de referencia ni con una alternativa admitida."));
 if(a.accepted.length){const label=elem("h3","alternativeHeading","Análisis alternativos aceptados");root.append(label);for(const r of a.accepted){const t=r.t;root.append(elem("div","resultRow acceptedAlternative",t.ids.map(id=>words[id].text).join(" ")+" · "+t.m+" "+t.f+" — "+t.note))}}
 $("results").hidden=false;
}
function renderAll(){renderNav();renderLegend();renderPassage();renderTranslations();renderResults();updateControls()}
$("finish").onclick=()=>{let n=new Set(st.groups.filter(g=>levelOf(g)==="segment").flatMap(g=>g.ids)).size;let missing=st.translations.filter(x=>x?.trim()).length<d.sentences.length;let missingClauses=st.groups.filter(g=>levelOf(g)==="clause").length<truth.filter(g=>levelOf(g)==="clause").length;if((n<words.length||missing||missingClauses)&&!confirm("Hay análisis, subordinadas o traducciones sin completar. ¿Finalizar igualmente?"))return;st.finished=true;mode="solution";persist();cancel();renderAll();$("details").hidden=true;$("passage").scrollIntoView({block:"start"})};
$("review").onclick=()=>{mode="solution";cancel();renderAll();$("details").hidden=true};$("back").onclick=()=>{mode="work";$("details").hidden=true;cancel();renderAll()};
$("reset").onclick=()=>{if(!confirm("¿Borrar todo el progreso de este ejercicio?"))return;db.exercises[d.id]=fresh();open(d.id)};
$("legendToggle").onclick=()=>{let el=$("legend");el.hidden=!el.hidden;$("legendToggle").setAttribute("aria-expanded",String(!el.hidden))};
$("theme").onclick=()=>{db.dark=!document.body.classList.contains("dark");document.body.classList.toggle("dark",db.dark);$("theme").textContent=db.dark?"Modo claro":"Modo oscuro";persist();renderLegend();renderPassage()};
document.body.classList.toggle("dark",!!db.dark);$("theme").textContent=db.dark?"Modo claro":"Modo oscuro";open(db.current);
if("serviceWorker"in navigator&&location.protocol!=="file:")navigator.serviceWorker.register("./sw.js").catch(()=>{});
})();