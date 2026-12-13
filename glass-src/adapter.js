/* Syntaxis: optional visual layer only. Local copy of the validated
   procedural material and bounded spring helpers; no shared app dependency.
   Nothing in the passage, lexical content or editor is drawn into a texture. */
import {createGlassSession} from './runtime.js';
import {mountGlassSurface,createTouchTap,TOUCH_PULSE} from './surface.js';
export const STYLE_KEY='syntaxis-glass-style-v1';
export const STYLES=new Set(['classic','glass','auto']);
export function readStyle(storage){
 try{const value=storage?.getItem(STYLE_KEY);return STYLES.has(value)?value:'classic';}catch{return 'classic';}
}
export function wantsGlass(choice,{supported=true,motion=false,transparency=false,contrast=false,forced=false}={}){
 return STYLES.has(choice)&&choice!=='classic'&&supported&&!transparency&&!contrast&&!forced&&(choice==='glass'||!motion);
}
export const MAX_OPTICS=6,MAX_RIMS=3,MAX_MOTIONS=5;
const COMMANDS='#theme,#checkUpdate,#helpToggle,#concentrate,#zoomIn,#zoomOut,#prevSentence,#nextSentence,#legendToggle,#nextWord';
const ELASTIC_COMMANDS='#theme,#helpToggle,#concentrate,#zoomIn,#zoomOut,#legendToggle';
const BUTTONS=COMMANDS+',.courseSwitcher>button,.readingModes>button,#levels>button,#tapMode,#select,#extend,#clear,#prevError,#nextError,#sheetExpand,#sheetClose,#editorClose,#editorGrow,#editorExtend,#editorTrim,#lexToggle,#lexAnalyse,#lexRange,#back';
const GROUPS=[['course','.courseSwitcher'],['reading','.readingModes'],['level','#levels']];
const PANELS='#help,#legend,#updateNotice,#inspector,#editor,#lexBody,#results';
const VARS=['--syntaxis-rim-x','--syntaxis-rim-y','--syntaxis-rim-w','--syntaxis-rim-h','--syntaxis-rim-radius'];
const GLEAM=['--syntaxis-gleam-x','--syntaxis-gleam-y'];
const FIELD_GLEAM=['--sy-field-light-x','--sy-field-light-y'];
// Fixed public navigation, appearance and reading commands. Never words,
// answers, correction or editor controls; ready optical lenses own their light.
const COMMAND_GLEAM=['--sy-command-rim-x','--sy-command-rim-y'];
export const COMMAND_RIMS='.courseSwitcher>button,.readingModes>button,#levels>button,#theme,#checkUpdate,#helpToggle,#concentrate,#zoomIn,#zoomOut,#prevSentence,#nextSentence,#legendToggle,#tapMode';
export function isNativeCommandRim(node){
 return Boolean(node?.matches?.(COMMAND_RIMS)&&!node.matches(':disabled,[aria-disabled="true"]')&&!node.closest('[data-schola-optics-ready],[hidden],[inert],dialog')&&!node.querySelector('input,textarea,select,button,a[href],iframe,[contenteditable],[data-syntaxis-swap-label],canvas:not([data-schola-optics-canvas])'));
}
// The native reading/appearance commands only. Do not duplicate GlassSwap,
 // the course/level optical groups, the update action or academic controls.
export const TOUCH_RIMS='.readingModes>button,#theme,#concentrate,#zoomIn,#zoomOut,#prevSentence,#nextSentence';
export const CSS_TOUCH_PULSE_MS=Math.round(TOUCH_PULSE*1000);
export function touchRimFrames(){
 return [{offset:0,opacity:.72,transform:'scale(.985)'},{offset:.18,opacity:.85,transform:'scale(1.015)'},{offset:.50,opacity:.42,transform:'scale(1.005)'},{offset:1,opacity:0,transform:'none'}];
}
export function commandRimOffsets(rect,x,y){
 const light=fieldLightOffsets(rect,x,y);
 return light?{x:light.x/3*5,y:light.y*2}:null;
}
// Native configuration and text choice, never annotation or answer fields.
const FIELD_TARGETS='select:is(#exercisePicker,#glassStyle):not([multiple]):not([size])';
export function isNativeGlassField(node){
 return Boolean(node?.matches?.(FIELD_TARGETS)&&!node.matches(':disabled,[aria-disabled="true"]'));
}
export function fieldLightOffsets(rect,x,y){
  if(!rect||![rect.left,rect.top,rect.width,rect.height,x,y].every(Number.isFinite)||rect.width<2||rect.height<2||
    x<rect.left||x>rect.left+rect.width||y<rect.top||y>rect.top+rect.height)return null;
  return {x:3*(1-2*(x-rect.left)/rect.width),y:2*(1-2*(y-rect.top)/rect.height)};
}
// Same MORPH curve as the original bd3f621, validated in AppNotas #104.
// Only a clipped inert border expands; existing panel text never scales.
export function popoverRimFrames(step,morph,panel,anchor,count=40){
  const valid=[panel?.width,panel?.height,anchor?.width,anchor?.height].every(n=>Number.isFinite(n)&&n>0);
  if(!valid||!morph||![morph.openSpeed,morph.openDamping,morph.crossSpeed,morph.crossDamping,morph.calmSpeed,morph.openDelay].every(Number.isFinite)||count<2)return [];
  const tall=panel.height>=panel.width;
  const seedX=Math.min(1,anchor.width/panel.width),seedY=Math.min(1,anchor.height/panel.height);
  const lead={x:0,v:0},cross={x:0,v:0},calm={x:0,v:0},frames=[],seconds=.65,dt=seconds/(count-1);
  const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
  for(let i=0;i<count;i++){
    const t=i*dt;
    const x=Math.min(1,Math.max(0,tall?cross.x:lead.x)),y=Math.min(1,Math.max(0,tall?lead.x:cross.x));
    const a=seedX+(1-seedX)*x,b=seedY+(1-seedY)*y;
    frames.push({transform:'scale('+a.toFixed(5)+','+b.toFixed(5)+')',opacity:Math.max(0,Math.min(1,.8*smooth(lead.x)*(1-smooth(calm.x))))});
    if(t>=morph.openDelay){
      step(lead,1,{omega:morph.openSpeed,zeta:morph.openDamping},dt);
      step(cross,1,{omega:morph.crossSpeed,zeta:morph.crossDamping},dt);
      step(calm,1,{omega:morph.calmSpeed,zeta:1},dt);
    }
  }
  frames.push({transform:'scale(1,1)',opacity:0});return frames;
}
export function privateSnapshot(theme,language){
 function paint(ctx,box,reach=0){
  const w=box?.width,h=box?.height;
  if(!Number.isFinite(w)||!Number.isFinite(h)||w<=0||h<=0)return;
  const dark=theme()==='dark',grc=language()==='grc';
  const g=ctx.createLinearGradient(-reach,-reach,w+reach,h+reach);
  g.addColorStop(0,dark?'rgba(234,246,255,.15)':'rgba(255,255,255,.7)');
  g.addColorStop(.38,grc?'rgba(135,184,235,.16)':'rgba(138,190,154,.16)');
  g.addColorStop(.76,dark?'rgba(11,20,20,.05)':'rgba(114,146,153,.08)');
  g.addColorStop(1,dark?'rgba(229,247,237,.12)':'rgba(255,255,255,.45)');
  ctx.save();ctx.fillStyle=g;ctx.fillRect(-reach,-reach,w+2*reach,h+2*reach);ctx.restore();
 }
 return Object.freeze({
  drawDom(ctx,_root,{origin}){paint(ctx,origin);},
  drawAround(ctx,_root,box,reach){paint(ctx,box,Math.max(0,Number.isFinite(reach)?reach:0));}
 });
}
export function parseComputedColor(value){
 if(value==='transparent')return [0,0,0,0];
 const match=/^(rgba?|color)\(([^)]+)\)$/i.exec(String(value).trim());if(!match)return null;
 let body=match[2].trim(),scale=1;
 if(match[1].toLowerCase()==='color'){
  if(!/^srgb\s+/i.test(body))return null;
  body=body.replace(/^srgb\s+/i,'');scale=255;
 }
 const parts=body.split(/[\s,\/]+/).filter(Boolean);
 if(parts.length!==3&&parts.length!==4)return null;
 const component=(v,limit)=>v.endsWith('%')?Number(v.slice(0,-1))*limit/100:Number(v);
 const channels=parts.slice(0,3).map(v=>component(v,scale===255?1:255)*scale);
 const alpha=parts.length===4?component(parts[3],1):1;
 return channels.every(v=>Number.isFinite(v)&&v>=0&&v<=255)&&Number.isFinite(alpha)&&alpha>=0&&alpha<=1?[...channels,alpha]:null;
}
const rgb=parseComputedColor;
const luminance=color=>color.slice(0,3).map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
export function contrastRatio(a,b){const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
export function opticalAlpha(ink,background){
 if(!ink||!background||ink[3]!==1||background[3]!==1||contrastRatio(ink,background)<4.5)return 0;
 const lighter=luminance(ink)>luminance(background),extreme=lighter?255:0;
 const safe=t=>{
  const mix=background.slice(0,3).map(v=>v*(1-t)+extreme*t);
  return (lighter?luminance(mix)<luminance(ink):luminance(mix)>luminance(ink))&&contrastRatio(ink,mix)>=4.5;
 };
 let lo=0,hi=.65;for(let i=0;i<16;i++){const mid=(lo+hi)/2;if(safe(mid))lo=mid;else hi=mid;}
 return Math.floor(lo*100)/100;
}
export function springCurve(step,spring,count=26){
 const state={x:0,v:0},samples=[];
 for(let i=0;i<count;i++){samples.push(state.x.toFixed(5));step(state,1,spring,.44/(count-1));}
 samples.push('1');return 'linear('+samples.join(',')+')';
}
// GlassSwap entry profile, attenuated for a native, focused text button.
// Only the two authored public UI labels are valid; no academic text is read.
export function tapLabelState(text,pressed){
 if(text==='Toque: analizar'&&pressed==='true')return 'analysis';
 if(text==='Toque: vocabulario'&&pressed==='false')return 'vocabulary';
 return null;
}
export function glassSwapFrames(){return [{opacity:.93,transform:'translateY(2px)'},{opacity:1,transform:'none'}];}
export const TOAST_ARRIVE=Object.freeze({omega:16,zeta:.6});
export const DISCLOSURE_SPRING=Object.freeze({omega:Math.sqrt(300),zeta:20/(2*Math.sqrt(300))});
export function panelMotion(id,press){
 if(id==='updateNotice')return {kind:'notice',spring:TOAST_ARRIVE,seconds:.50};
 if(id==='help'||id==='legend')return {kind:'disclosure',spring:DISCLOSURE_SPRING,seconds:.65};
 return {kind:'panel',spring:press,seconds:.42};
}
export function arriveFrames(step,spring,{translate=false,seconds=.42}={}){
 const state={x:0,v:0},frames=[];
 for(let i=0;i<28;i++){
  const opacity=Math.min(1,.84+Math.max(0,state.x)*.16);
  frames.push(translate?{opacity,transform:'translateY('+((1-state.x)*5).toFixed(3)+'px) scale('+(.985+.015*state.x).toFixed(5)+')'}:{opacity});
  step(state,1,spring,seconds/27);
 }
 frames.push(translate?{opacity:1,transform:'none'}:{opacity:1});return frames;
}

// Auto and the effective reading mode may both be pressed. A contour
// denotes the chosen setting, not a second or contradictory reading mode.
export function selectedButton(group){
 if(group.matches('.readingModes')){
  const auto=group.querySelector('#autoMode[aria-pressed="true"]');
  if(auto)return auto;
 }
 const selected=group.querySelectorAll('button[aria-pressed="true"]');
 return selected.length===1?selected[0]:null;
}
export function localBox(group,button,{clientLeft=0,clientTop=0,scrollLeft=0,scrollTop=0}={}){
 const box=[button.left-group.left-clientLeft+scrollLeft,button.top-group.top-clientTop+scrollTop,button.width,button.height];
 return box.every(Number.isFinite)&&box[2]>1&&box[3]>1?box:null;
}
// The destination remains the native selected button. A rapid interruption
// starts from the painted contour, not from its previous destination.
// Use local coordinates and reject invalid/degenerate geometry.
export function rimTransition(from,to){
 if(!Array.isArray(from)||!Array.isArray(to)||from.length!==4||to.length!==4||
    ![...from,...to].every(Number.isFinite)||from[2]<=1||from[3]<=1||to[2]<=1||to[3]<=1)return null;
 const x=from[0]-to[0],y=from[1]-to[1],sx=from[2]/to[2],sy=from[3]/to[3];
 if(![x,y,sx,sy].every(Number.isFinite))return null;
 return 'translate('+x+'px,'+y+'px) scale('+sx+','+sy+')';
}
export function mountSyntaxisGlass(picker){
 if(!picker)return null;
 const doc=document,root=doc.documentElement,body=doc.body,courses=doc.querySelector('#courses');
 const controller=new AbortController(),signal=controller.signal;
 const motion=matchMedia('(prefers-reduced-motion: reduce)'),transparency=matchMedia('(prefers-reduced-transparency: reduce)'),contrast=matchMedia('(prefers-contrast: more)'),forced=matchMedia('(forced-colors: active)');
 let choice='classic';try{choice=readStyle(localStorage);}catch{}
 const supported=Boolean(window.CSS?.supports?.('backdrop-filter','blur(1px)')||window.CSS?.supports?.('-webkit-backdrop-filter','blur(1px)'));
 const requested=()=>wantsGlass(choice,{supported,motion:motion.matches,transparency:transparency.matches,contrast:contrast.matches,forced:forced.matches});
 const theme=()=>body.classList.contains('dark')?'dark':'light',language=()=>body.dataset.lang==='grc'?'grc':'la';
 const texture=privateSnapshot(theme,language);
 const session=createGlassSession({onStatus:s=>root.dataset.syntaxisOptics=s,
  mount:(host,kind,gpu,api,_snapshot,options)=>mountGlassSurface(host,kind,gpu,api,texture,{...options,captureRoot:host})});
 const records=new Map(),rims=new Map(),animations=new Map(),previousBoxes=new Map(),visibility=new WeakMap(),popupClips=new Map();
 let active=false,enabled=false,disposed=false,frame=0,lastTheme='',opticalKey='',viewport='',engine=null,enginePromise=null,curves=null,gleam=null,gleamFrame=0,point=null;
 const moving=()=>active&&!motion.matches&&!doc.hidden;
 const shellEffects=()=>moving()&&!body.matches('.writingTranslation,.writingNote')&&!!doc.querySelector('#editor')?.hidden&&!doc.querySelector('dialog[open]');
 const tapButton=doc.querySelector('#tapMode');let tapState=null,swap=null;
 const touchTap=createTouchTap();let pendingTap=null,touchEcho=null;
 function cancelSwap(){
  const item=swap;if(!item)return;
  swap=null;item.animation?.cancel();
  // Never restore stale text: the application may already have replaced it.
  if(item.label.parentNode===tapButton)item.label.replaceWith(...item.label.childNodes);
 }
 function refreshTapLabel(animateChange){
  if(!tapButton)return;
  if(swap&&swap.label.parentNode!==tapButton)cancelSwap();
  const state=tapLabelState(tapButton.textContent.trim(),tapButton.getAttribute('aria-pressed')),previous=tapState;
  tapState=state;
  if(state===previous)return;
  cancelSwap();
  if(!animateChange||!state||!previous||!moving()||!rect(tapButton)||tapButton.disabled||
    body.matches('.writingTranslation,.writingNote')||!doc.querySelector('#editor')?.hidden||
    doc.querySelector('dialog[open]')||animations.size+(touchEcho?1:0)>=MAX_MOTIONS||!tapButton.animate||
    [...animations.keys()].some(n=>n.contains(tapButton)||tapButton.contains(n)))return;
  // This is a text-only button, not an optical host. Move its actual text
  // node temporarily; there is never a clone, second accessible name or click.
  if(tapButton.childNodes.length!==1||tapButton.firstChild.nodeType!==3)return;
  clearTouchFeedback();
  const width=tapButton.offsetWidth,height=tapButton.offsetHeight,label=doc.createElement('span');
  label.dataset.syntaxisSwapLabel='';
  label.append(tapButton.firstChild);tapButton.append(label);
  if(tapButton.offsetWidth!==width||tapButton.offsetHeight!==height){label.replaceWith(...label.childNodes);return;}
  const item={label,animation:null};swap=item;
  try{
   const animation=label.animate(glassSwapFrames(),{duration:380,easing:'cubic-bezier(.2,.8,.2,1)',fill:'none'});
   item.animation=animation;
   animation.finished.catch(()=>{}).finally(()=>{if(swap===item)cancelSwap();});
  }catch{cancelSwap();}
 }
 function vars(node,names){return names.map(n=>[n,node.style.getPropertyValue(n),node.style.getPropertyPriority(n)]);}
 function restore(node,items){for(const [n,v,p] of items){if(v)node.style.setProperty(n,v,p);else node.style.removeProperty(n);}}
 function rect(node){
  if(!node?.isConnected||node.closest('[hidden],[inert]'))return null;
  const r=node.getBoundingClientRect(),s=getComputedStyle(node);
  return r.width>2&&r.height>2&&r.right>0&&r.bottom>0&&r.left<innerWidth&&r.top<innerHeight&&s.display!=='none'&&s.visibility!=='hidden'?r:null;
 }
 function solidBackground(node){
  let base=theme()==='dark'?[35,35,31,1]:[245,242,233,1],layers=[];
  for(let n=node;n instanceof HTMLElement;n=n.parentElement){
   const style=getComputedStyle(n),c=rgb(style.backgroundColor);
   if(!c||style.backgroundImage!=='none'&&!n.hasAttribute('data-syntaxis-gleam'))return null;
   if(c[3]>0)layers.push(c);
   if(c[3]===1)break;
  }
  for(const c of layers.reverse())base=[...base.slice(0,3).map((v,i)=>v*(1-c[3])+c[i]*c[3]),1];
  return base;
 }
 function alpha(host,kind){
  const nodes=kind==='filters'?[...host.querySelectorAll('button[aria-pressed]')]:[host];
  return Math.min(...nodes.map(n=>opticalAlpha(rgb(getComputedStyle(n).color),solidBackground(n))));
 }
 function release(host){const item=records.get(host);if(!item)return;item.stop();delete host.dataset.syntaxisOpticalTheme;delete host.dataset.syntaxisOpticalLanguage;restore(host,item.vars);records.delete(host);}
 function stopOptics(){if(enabled||records.size)session.setEnabled(false);enabled=false;for(const host of [...records.keys()])release(host);}
 function palette(){return language()==='grc'?{lightNeutral:'#f4f6fb',darkNeutral:'#242c36',lightAccent:'#dfe9f3',darkAccent:'#293e59',lightBorder:'#6a91b6',darkBorder:'#b8d5f4'}:{lightNeutral:'#faf8f1',darkNeutral:'#2d2d27',lightAccent:'#dcebdc',darkAccent:'#304839',lightBorder:'#a2ac99',darkBorder:'#b8c2ad'};}
 function updateOptics(key){
  // The keyboard, fixed sheet and text selection are always native.
  // Stop GPU work while entering a note or translation or using the editor.
  if(!moving()||body.matches('.writingTranslation,.writingNote')||!doc.querySelector('#editor')?.hidden||doc.querySelector('dialog[open]')){
   stopOptics();root.dataset.syntaxisOptics=motion.matches?'fallback':'suspended';return;
  }
  if(key!==opticalKey){stopOptics();opticalKey=key;}
  const options=[...['.courseSwitcher','#levels'].map(s=>({host:doc.querySelector(s),kind:'filters'})),
   ...[...doc.querySelectorAll(COMMANDS)].map(host=>({host,kind:'button'}))],next=[];
  for(const item of options){
   if(next.length>=MAX_OPTICS)break;
   const r=rect(item.host);
   if(!r||r.width>720||r.height>110||item.host.matches(':disabled,[aria-disabled="true"]')||item.kind==='filters'&&!selectedButton(item.host))continue;
   const opacity=alpha(item.host,item.kind);
   if(!Number.isFinite(opacity)||opacity<.04)continue;
   next.push({...item,opacity});
  }
  const keep=new Set(next.map(x=>x.host));
  for(const host of [...records.keys()])if(!keep.has(host))release(host);
  let changed=false;
  for(const {host,kind,opacity} of next){
   if(records.has(host)&&host.hasAttribute('data-schola-optics-host')&&!host.querySelector(':scope > [data-schola-optics-canvas]'))release(host);
   const item=records.get(host);
   if(item){if(item.opacity!==opacity){item.opacity=opacity;host.style.setProperty('--syntaxis-optical-alpha',String(opacity));}continue;}
   const saved=vars(host,['--syntaxis-optical-alpha','--glass-selected']);
   host.style.setProperty('--syntaxis-optical-alpha',String(opacity));host.style.setProperty('--glass-selected','var(--wash)');
   try{const stop=session.register(host,kind,{theme,palette:palette(),captureRoot:host,opticalPull:kind==='button'&&host.matches(ELASTIC_COMMANDS)});host.dataset.syntaxisOpticalTheme=theme();host.dataset.syntaxisOpticalLanguage=language();records.set(host,{stop,vars:saved,opacity});changed=true;}catch{restore(host,saved);}
  }
  if(records.size){if(changed||!enabled){enabled=true;session.setEnabled(true);}}
  else{stopOptics();root.dataset.syntaxisOptics='fallback';}
 }
 function removeRim(node){const item=rims.get(node);if(!item)return;item.animation?.cancel();item.clip.remove();restore(node,item.vars);delete node.dataset.syntaxisRim;rims.delete(node);}
 function clearRims(){for(const node of [...rims.keys()])removeRim(node);previousBoxes.clear();viewport='';}
 function updateRims(){
  const size=innerWidth+'x'+innerHeight,resized=size!==viewport;
  if(resized)previousBoxes.clear();viewport=size;
  const keep=new Set(),boxes=new Map();
  for(const [key,selector] of GROUPS){
   if(keep.size>=MAX_RIMS)break;
   const node=doc.querySelector(selector);if(!node)continue;
   const selected=selectedButton(node),g=rect(node),r=rect(selected);
   if(!g||!r)continue;
   const box=localBox(g,r,node);if(!box)continue;
   const style=getComputedStyle(node);
   if(/auto|scroll/.test(style.overflowX)&&node.scrollWidth>node.clientWidth+2)continue;
   const id=selected.id||String([...node.querySelectorAll('button')].indexOf(selected)),radius=getComputedStyle(selected).borderTopLeftRadius;
   const before=previousBoxes.get(key);
   if(!rims.has(node)){
    const clip=doc.createElement('span'),ring=doc.createElement('span');
    clip.dataset.syntaxisRimClip='';clip.setAttribute('aria-hidden','true');clip.setAttribute('data-glass-skip','');clip.inert=true;
    ring.dataset.syntaxisRimRing='';clip.append(ring);
    rims.set(node,{clip,ring,vars:vars(node,VARS),box:null,id:'',theme:'',animation:null});
    node.dataset.syntaxisRim='';node.append(clip);
   }
   keep.add(node);const item=rims.get(node);
   if(item.clip.parentElement!==node)node.append(item.clip);
   const different=!item.box||box.some((v,i)=>Math.abs(v-item.box[i])>.5)||item.id!==id||item.theme!==theme()||resized;
   if(different){
    // Sample before changing CSS variables or cancelling the old spring.
    // The clipped ring is decorative; its painted bounds can safely be
    // read without inspecting any exercise, text, note or selection.
    const transitionAllowed=!resized&&shellEffects()&&engine&&before&&before.id!==id&&before.theme===theme()&&Math.abs(before.groupWidth-g.width)<2&&Math.abs(before.groupHeight-g.height)<2;
    let from=transitionAllowed?before.box:null;
    if(from&&item.animation&&['running','paused','pending'].includes(item.animation.playState)&&item.ring.isConnected&&item.ring.parentNode===item.clip&&item.clip.parentNode===node){
     from=localBox(g,item.ring.getBoundingClientRect(),node)||from;
    }
    const start=from&&rimTransition(from,box);
    item.animation?.cancel();item.animation=null;
    for(let i=0;i<4;i++)node.style.setProperty(VARS[i],box[i].toFixed(2)+'px');
    node.style.setProperty(VARS[4],radius);
    if(start){
     try{
      const animation=item.ring.animate([{transform:start},{transform:'none'}],{duration:440,easing:springCurve(engine.stepSpring,engine.SPRINGS.slide)});
      item.animation=animation;
      animation.finished.catch(()=>{}).finally(()=>{if(item.animation===animation)item.animation=null;});
     }catch{}
    }
    item.box=box;item.id=id;item.theme=theme();
   }
   boxes.set(key,{box,id,theme:theme(),groupWidth:g.width,groupHeight:g.height});
  }
  for(const node of [...rims.keys()])if(!keep.has(node))removeRim(node);
  previousBoxes.clear();for(const [key,value] of boxes)previousBoxes.set(key,value);
 }
 function clearPopup(node){
  const clip=popupClips.get(node);if(clip){popupClips.delete(node);clip.remove();}
  delete node.dataset.syntaxisPopupStatic;
 }
 function cancel(node){const a=animations.get(node);if(a){animations.delete(node);a.cancel();delete node.dataset.syntaxisMotion;}clearPopup(node);}
 function cancelPopups(){for(const node of [...popupClips.keys()])cancel(node);}
 function animatePopup(node){
  if(!shellEffects())return;
  const anchor=doc.querySelector(node.id==='help'?'#helpToggle':'#legendToggle'),p=rect(node),a=rect(anchor);
  if(!p||!a||p.width>1000||p.height>840||p.width*p.height>800000||node.scrollTop!==0)return;
  const frames=popoverRimFrames(engine.stepSpring,engine.MORPH,p,a);
  if(!frames.length)return;
  if(getComputedStyle(node).position==='static'){
   node.dataset.syntaxisPopupStatic='';
   const after=node.getBoundingClientRect();
   if(['left','top','width','height'].some(k=>Math.abs(p[k]-after[k])>.5)){clearPopup(node);return;}
  }
  const clip=doc.createElement('span'),ring=doc.createElement('span');
  clip.dataset.syntaxisPopupClip='';ring.dataset.syntaxisPopupRing='';
  clip.inert=true;clip.setAttribute('aria-hidden','true');
  const x=Math.max(0,Math.min(p.width,a.left+a.width/2-p.left));
  ring.style.transformOrigin=x.toFixed(1)+'px 0px';
  clip.append(ring);node.append(clip);popupClips.set(node,clip);
  try{
   const animation=ring.animate(frames,{duration:650,easing:'linear',fill:'none'});
   animations.set(node,animation);node.dataset.syntaxisMotion='popup-rim';
   animation.finished.catch(()=>{}).finally(()=>{if(animations.get(node)===animation){animations.delete(node);delete node.dataset.syntaxisMotion;clearPopup(node);}});
  }catch{clearPopup(node);}
 }
 function cancelAll(){clearTouchFeedback();cancelSwap();for(const node of [...animations.keys()])cancel(node);for(const item of rims.values()){item.animation?.cancel();item.animation=null;}}
 function animate(node){
  if(!moving()||!engine||!node.animate||!rect(node)||animations.size+(swap?1:0)+(touchEcho?1:0)>=MAX_MOTIONS||node.contains(doc.activeElement)||[...animations.keys()].some(n=>n===node||n.contains(node)||node.contains(n)))return;
  if(node.id==='help'||node.id==='legend'){animatePopup(node);return;}
  // Opacity only: the native sheet/keyboard and scroll geometry do not move.
  try{
   const {kind,spring,seconds}=panelMotion(node.id,engine.SPRINGS.press);
   const a=node.animate(arriveFrames(engine.stepSpring,spring,{seconds}),{duration:Math.round(seconds*1000),easing:'linear',fill:'none'});
   animations.set(node,a);node.dataset.syntaxisMotion=kind;
   a.finished.catch(()=>{}).finally(()=>{if(animations.get(node)===a){animations.delete(node);delete node.dataset.syntaxisMotion;}});
  }catch{}
 }
 function removeGleam(){if(gleamFrame)cancelAnimationFrame(gleamFrame);gleamFrame=0;point=null;if(gleam){restore(gleam.node,gleam.vars);delete gleam.node.dataset.syntaxisGleam;delete gleam.node.dataset.syntaxisFieldGlint;delete gleam.node.dataset.syntaxisCommandGlint;gleam=null;}}
 function commandRimEligible(node){
  return shellEffects()&&isNativeCommandRim(node)&&!rims.get(node.parentElement)?.animation&&!node.closest('[data-syntaxis-motion]')&&!(swap&&node===tapButton);
 }
 function cancelPendingTap(){pendingTap=null;touchTap.cancel();}
 function clearTouchEcho(){
  const item=touchEcho;touchEcho=null;if(!item)return;
  item.animation?.cancel();item.clip.remove();delete item.node.dataset.syntaxisTouchStatic;
 }
 function clearTouchFeedback(){cancelPendingTap();clearTouchEcho();}
 function touchEligible(node){
  if(!node?.matches?.(TOUCH_RIMS)||!commandRimEligible(node)||swap||choice==='classic'||
     root.dataset.syntaxisOptics!=='fallback'||node.closest('[data-schola-optics-host]')||
     [motion,transparency,contrast,forced].some(q=>q.matches||matchMedia(q.media).matches))return false;
  return !doc.activeElement?.matches('input,textarea,select,[contenteditable]')&&!popupClips.size;
 }
 function animateTouchEcho(node){
  if(!touchEligible(node)||!node.animate||animations.size+(swap?1:0)>=MAX_MOTIONS)return false;
  const r=rect(node),style=getComputedStyle(node);
  if(!r||r.width>420||r.height>100||r.width*r.height>42000||style.display==='contents'||style.display==='inline')return false;
  if(style.position==='static'&&[...node.querySelectorAll('*')].some(n=>['absolute','fixed','sticky'].includes(getComputedStyle(n).position)))return false;
  clearTouchEcho();
  if(style.position==='static'){
   node.dataset.syntaxisTouchStatic='';
   const after=node.getBoundingClientRect();
   if(['left','top','width','height'].some(k=>Math.abs(r[k]-after[k])>.5)){delete node.dataset.syntaxisTouchStatic;return false;}
  }
  const clip=doc.createElement('span'),ring=doc.createElement('span');
  clip.dataset.syntaxisTouchClip='';ring.dataset.syntaxisTouchRing='';
  clip.inert=true;clip.setAttribute('aria-hidden','true');clip.setAttribute('data-glass-skip','');
  clip.append(ring);node.append(clip);
  const item={node,clip,animation:null,key:theme()+'|'+language()};touchEcho=item;
  try{
   const animation=ring.animate(touchRimFrames(),{duration:CSS_TOUCH_PULSE_MS,easing:'linear',fill:'none'});
   item.animation=animation;animation.finished.catch(()=>{}).finally(()=>{if(touchEcho===item)clearTouchEcho();});
   return true;
  }catch{clearTouchEcho();return false;}
 }
 function startTouchTap(event,node){
  if(event.pointerType!=='touch'||event.type!=='pointerdown'||event.button!==0||!touchEligible(node))return;
  const r=rect(node);if(!r)return;
  touchTap.begin(event.pointerId,event.clientX,event.clientY,r);
  pendingTap={node,id:event.pointerId,key:theme()+'|'+language()};
 }
 function finishTouchTap(event){
  const item=pendingTap;if(!item||item.id!==event.pointerId)return;
  pendingTap=null;
  const r=rect(item.node);
  if(event.type==='pointerup'&&event.pointerType==='touch'&&event.isPrimary&&r&&
     item.key===theme()+'|'+language()&&item.node.contains(event.target)&&touchEligible(item.node)&&
     touchTap.finish(item.id,event.clientX,event.clientY,r))animateTouchEcho(item.node);
  touchTap.cancel();
 }
 function paintGleam(){
  gleamFrame=0;if(!moving()||!gleam||!point){removeGleam();return;}
  const r=rect(gleam.node);if(!r||gleam.node.dataset.scholaOpticsReady){removeGleam();return;}
  if(gleam.field){
   if(!shellEffects()||!isNativeGlassField(gleam.node)){removeGleam();return;}
   const light=fieldLightOffsets(r,point.x,point.y);if(!light){removeGleam();return;}
   gleam.node.style.setProperty(FIELD_GLEAM[0],light.x.toFixed(2)+'px');
   gleam.node.style.setProperty(FIELD_GLEAM[1],light.y.toFixed(2)+'px');
   gleam.node.dataset.syntaxisFieldGlint='';return;
  }
  if(gleam.command){
   if(!commandRimEligible(gleam.node)){removeGleam();return;}
   const light=commandRimOffsets(r,point.x,point.y);if(!light){removeGleam();return;}
   gleam.node.style.setProperty(COMMAND_GLEAM[0],light.x.toFixed(2)+'px');
   gleam.node.style.setProperty(COMMAND_GLEAM[1],light.y.toFixed(2)+'px');
   gleam.node.dataset.syntaxisCommandGlint='';return;
  }
  const pct=v=>Math.min(100,Math.max(0,v)).toFixed(1)+'%';
  gleam.node.style.setProperty(GLEAM[0],pct((point.x-r.left)*100/r.width));gleam.node.style.setProperty(GLEAM[1],pct((point.y-r.top)*100/r.height));gleam.node.dataset.syntaxisGleam='';
 }
 function follow(event){
  if(event.type==='pointerdown')clearTouchFeedback();
  if(event.pointerType==='touch'&&event.type==='pointermove'){
   if(pendingTap?.id===event.pointerId)touchTap.move(event.pointerId,event.clientX,event.clientY);
   return;
  }
  if(!moving()||!event.isPrimary||event.type!=='pointerdown'&&event.pointerType==='touch')return;
  const field=event.target?.closest?.(FIELD_TARGETS),command=!field&&event.target?.closest?.(COMMAND_RIMS),node=field||command||event.target?.closest?.(BUTTONS);
  if(!node||!rect(node)||node.dataset.scholaOpticsReady||node.matches(':disabled,[aria-disabled="true"]')||field&&(!shellEffects()||!isNativeGlassField(field))||command&&!commandRimEligible(command)){removeGleam();return;}
  if(event.type==='pointerdown'&&event.button!==0)return;
  if(gleam?.node!==node||gleam?.field!==Boolean(field)||gleam?.command!==Boolean(command)){
   removeGleam();if(!field&&!command&&getComputedStyle(node).backgroundImage!=='none')return;
   gleam={node,field:Boolean(field),command:Boolean(command),vars:vars(node,field?FIELD_GLEAM:command?COMMAND_GLEAM:GLEAM)};
  }
  if(command)startTouchTap(event,command);
  point={x:event.clientX,y:event.clientY};if(!gleamFrame)gleamFrame=requestAnimationFrame(paintGleam);
 }
 function leave(event){
  if(event.type==='pointerout'&&event.relatedTarget instanceof Node&&(gleam?.node.contains(event.relatedTarget)||pendingTap?.node.contains(event.relatedTarget)))return;
  if(event.type==='pointerup'&&event.pointerType==='mouse')return;
  if(pendingTap&&pendingTap.id!==event.pointerId)return;
  removeGleam();
  if(event.type==='pointerup'||event.type==='pointercancel')finishTouchTap(event);
  else if(pendingTap?.id===event.pointerId)cancelPendingTap();
 }
 function loadEngine(){if(!enginePromise)enginePromise=import('./engine.js').then(api=>{engine=api;schedule();return api;},()=>null);}
 function springVariables(){
  if(!engine||curves)return;
  curves=vars(root,['--syntaxis-press-spring']);
  const curve=springCurve(engine.stepSpring,engine.SPRINGS.press);
  if(CSS.supports('transition-timing-function',curve))root.style.setProperty('--syntaxis-press-spring',curve);
 }
 function render(){
  frame=0;if(disposed)return;
  const before=active;active=requested();root.dataset.syntaxisStyleChoice=choice;root.dataset.syntaxisStyle=active?'glass':'classic';if(picker.value!==choice)picker.value=choice;
  if(!active||doc.hidden){
   stopOptics();cancelAll();clearRims();removeGleam();if(curves){restore(root,curves);curves=null;}
   refreshTapLabel(false);root.dataset.syntaxisOptics='classic';opticalKey='';lastTheme='';return;
  }
  if(motion.matches){cancelAll();removeGleam();}
  else{loadEngine();springVariables();}
  const currentTheme=theme();
  if(gleam?.command&&opticalKey!==currentTheme+'|'+language())removeGleam();
  if(pendingTap&&(!rect(pendingTap.node)||!touchEligible(pendingTap.node)||pendingTap.key!==currentTheme+'|'+language())||
     touchEcho&&(!rect(touchEcho.node)||!touchEligible(touchEcho.node)||touchEcho.key!==currentTheme+'|'+language()||touchEcho.clip.parentNode!==touchEcho.node))clearTouchFeedback();
  if(!shellEffects())for(const item of rims.values()){item.animation?.cancel();item.animation=null;}
  for(const [node,clip] of [...popupClips])if(!shellEffects()||!rect(node)||clip.parentNode!==node)cancel(node);
  if(gleam?.field&&(!shellEffects()||!rect(gleam.node)||!isNativeGlassField(gleam.node)))removeGleam();
  for(const node of doc.querySelectorAll(PANELS)){
   // Track semantic visibility, not scroll position: scrolling through
   // a vocabulary panel must not replay its entry animation.
   const shown=!node.hidden&&getComputedStyle(node).display!=='none'&&!node.closest('[hidden]'),old=visibility.get(node);
   visibility.set(node,shown);
   if(!shown)cancel(node);
   else if(before&&old===false)animate(node);
  }
  const themeChanged=Boolean(lastTheme&&lastTheme!==currentTheme);
  if(themeChanged){cancelAll();removeGleam();}
  if(swap&&(!rect(tapButton)||tapButton.disabled||body.matches('.writingTranslation,.writingNote')||!doc.querySelector('#editor')?.hidden))cancelSwap();
  refreshTapLabel(before&&!themeChanged&&!motion.matches);
  lastTheme=currentTheme;
  updateRims();updateOptics(currentTheme+'|'+language());
  if(pendingTap&&!touchEligible(pendingTap.node)||touchEcho&&!touchEligible(touchEcho.node))clearTouchFeedback();
  if(gleam?.command&&(!commandRimEligible(gleam.node)||!rect(gleam.node)))removeGleam();
 }
 function schedule(){if(!frame&&!disposed)frame=requestAnimationFrame(render);}
 const observer=new MutationObserver(changes=>{
  if(changes.some(change=>change.type==='attributes'||[...change.addedNodes,...change.removedNodes].some(n=>n.nodeType!==1||!n.matches('[data-syntaxis-rim-clip],[data-schola-optics-canvas],[data-syntaxis-popup-clip],[data-syntaxis-touch-clip]'))))schedule();
 });
 observer.observe(body,{attributes:true,attributeFilter:['class','data-lang']});
 if(tapButton)observer.observe(tapButton,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['aria-pressed','disabled','hidden']});
 for(const [,selector] of GROUPS){const group=doc.querySelector(selector);if(group)observer.observe(group,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed','hidden','disabled']});}
 if(courses)observer.observe(courses,{subtree:true,childList:true,attributes:true,attributeFilter:['aria-pressed','hidden','disabled']});
 for(const node of doc.querySelectorAll(PANELS+','+COMMANDS+',.readingModes>button,#levels,#levels>button'))
  observer.observe(node,{attributes:true,attributeFilter:['hidden','open','class','disabled','aria-pressed','aria-expanded']});
 picker.addEventListener('change',()=>{clearTouchFeedback();if(gleam?.field||gleam?.command)removeGleam();if(STYLES.has(picker.value)){choice=picker.value;try{localStorage.setItem(STYLE_KEY,choice);}catch{}}render();},{signal});
 for(const q of [motion,transparency,contrast,forced])q.addEventListener('change',()=>{clearTouchFeedback();schedule();},{signal});
 function interrupt(event){if(tapButton?.contains(event.target))cancelSwap();for(const node of [...animations.keys()])if(node.contains(event.target))cancel(node);schedule();}
 doc.addEventListener('focusin',interrupt,{signal,capture:true});doc.addEventListener('focusout',schedule,{signal,capture:true});doc.addEventListener('pointerdown',interrupt,{signal,capture:true,passive:true});
 for(const type of ['focusin','focusout','click'])doc.addEventListener(type,event=>{
  if(gleam?.command)removeGleam();
  const target=type==='focusout'?event.relatedTarget:event.target;
  if(pendingTap&&!pendingTap.node.contains(target)||touchEcho&&!touchEcho.node.contains(target))clearTouchFeedback();
 },{signal,capture:true});
 doc.addEventListener('click',schedule,{signal,capture:true,passive:true});
 // Some authored controls can still transition native colors. Re-evaluate
 // contrast at the settled value even if no DOM attribute changed.
 for(const type of ['transitionend','transitioncancel'])doc.addEventListener(type,event=>{
  if(['background-color','color','border-color','border-top-color'].includes(event.propertyName)&&event.target?.matches?.(BUTTONS))schedule();
 },{signal,capture:true,passive:true});
 for(const type of ['pointerover','pointermove','pointerdown'])doc.addEventListener(type,follow,{signal,capture:true,passive:true});
 for(const type of ['pointerout','pointerup','pointercancel'])doc.addEventListener(type,leave,{signal,capture:true,passive:true});
 doc.addEventListener('change',event=>{if(gleam?.field&&gleam.node===event.target)removeGleam();},{signal,capture:true});
 doc.addEventListener('scroll',()=>{clearTouchFeedback();if(gleam?.field||gleam?.command)removeGleam();cancelPopups();},{signal,capture:true,passive:true});
 for(const type of ['wheel','touchmove'])doc.addEventListener(type,()=>{clearTouchFeedback();if(gleam?.command)removeGleam();},{signal,capture:true,passive:true});
 window.addEventListener('resize',()=>{clearTouchFeedback();if(gleam?.field||gleam?.command)removeGleam();cancelPopups();cancelSwap();for(const item of rims.values())item.animation?.cancel();schedule();},{signal,passive:true});
 window.addEventListener('scroll',()=>{clearTouchFeedback();if(gleam?.field||gleam?.command)removeGleam();cancelPopups();schedule();},{signal,passive:true});
 window.addEventListener('blur',()=>{clearTouchFeedback();cancelPopups();cancelSwap();removeGleam();},{signal});doc.addEventListener('visibilitychange',()=>{if(doc.hidden)clearTouchFeedback();schedule();},{signal});
 window.addEventListener('storage',event=>{if(event.key===STYLE_KEY){clearTouchFeedback();try{choice=readStyle(localStorage);}catch{}schedule();}},{signal});
 window.addEventListener('pagehide',()=>{stopOptics();cancelAll();clearRims();removeGleam();},{signal});
 window.addEventListener('pageshow',()=>{try{choice=readStyle(localStorage);}catch{}schedule();},{signal});
 render();
 return {dispose(){disposed=true;controller.abort();observer.disconnect();if(frame)cancelAnimationFrame(frame);stopOptics();cancelAll();clearRims();removeGleam();if(curves)restore(root,curves);session.dispose();delete root.dataset.syntaxisStyle;delete root.dataset.syntaxisStyleChoice;delete root.dataset.syntaxisOptics;}};
}
if(typeof document!=='undefined')mountSyntaxisGlass(document.querySelector('#glassStyle'));
