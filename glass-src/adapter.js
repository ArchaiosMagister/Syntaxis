/* Syntaxis owns the preference; no exercise state, text or scoring changes. */
import {createGlassSession} from './runtime.js';
export const STYLE_KEY='syntaxis-glass-style-v1';
export const STYLES=new Set(['classic','glass','auto']);
export function readStyle(storage){
 try{const value=storage?.getItem(STYLE_KEY);return STYLES.has(value)?value:'classic';}catch{return 'classic';}
}
export function wantsGlass(choice,{supported=true,motion=false,transparency=false,contrast=false,forced=false}={}){
 return STYLES.has(choice)&&choice!=='classic'&&supported&&!transparency&&!contrast&&!forced&&(choice==='glass'||!motion);
}
export function mountSyntaxisGlass(picker){
 if(!picker)return null;
 const root=document.documentElement,body=document.body,courses=document.querySelector('#courses');
 const controller=new AbortController(),signal=controller.signal;
 const motion=matchMedia('(prefers-reduced-motion: reduce)'),transparency=matchMedia('(prefers-reduced-transparency: reduce)'),contrast=matchMedia('(prefers-contrast: more)'),forced=matchMedia('(forced-colors: active)');
 let choice='classic';
 try{choice=readStyle(localStorage);}catch{}
 picker.value=choice;
 const supported=Boolean(window.CSS?.supports?.('backdrop-filter','blur(1px)')||window.CSS?.supports?.('-webkit-backdrop-filter','blur(1px)'));
 const requested=()=>wantsGlass(choice,{supported,motion:motion.matches,transparency:transparency.matches,contrast:contrast.matches,forced:forced.matches});
 const session=createGlassSession({onStatus:status=>root.dataset.syntaxisOptics=status});
 const records=new Map();
 const palette={lightNeutral:'#faf8f1',darkNeutral:'#2d2d27',lightAccent:'#dcebdc',darkAccent:'#304839',lightBorder:'#a2ac99',darkBorder:'#b8c2ad'};
 const theme=()=>body.classList.contains('dark')?'dark':'light';
 // Reading modes include two true aria-pressed values when Auto is chosen.
 // Use a single neutral background rather than a misleading selection lens.
 const definitions=[['.courseSwitcher','filters'],['#levels','filters'],['.readingModes','navigation'],['#checkUpdate','button'],['#theme','button'],['#helpToggle','button']];
 function reconcile(){
  const enabled=requested();
  root.dataset.syntaxisStyleChoice=choice;root.dataset.syntaxisStyle=enabled?'glass':'classic';picker.value=choice;
  if(!enabled){
   session.setEnabled(false);for(const release of records.values())release();records.clear();return;
  }
  const candidates=definitions.flatMap(([selector,kind])=>Array.from(document.querySelectorAll(selector),host=>({host,kind})));
  const hosts=new Set(candidates.map(x=>x.host));
  for(const [host,release] of records)if(!host.isConnected||!hosts.has(host)){release();records.delete(host);}
  for(const {host,kind} of candidates)if(!records.has(host)){
   const captureRoot=kind==='button'?host.parentElement:host;
   records.set(host,session.register(host,kind,{theme,palette,captureRoot}));
  }
  session.setEnabled(true);
 }
 let queued=false;
 const navObserver=new MutationObserver(()=>{
  if(!queued){queued=true;queueMicrotask(()=>{queued=false;if(!signal.aborted)reconcile();});}
 });
 if(courses)navObserver.observe(courses,{childList:true});
 const themeObserver=new MutationObserver(()=>{if(requested())session.invalidate();});
 themeObserver.observe(body,{attributes:true,attributeFilter:['class','data-lang']});
 picker.addEventListener('change',()=>{
  if(STYLES.has(picker.value)){choice=picker.value;try{localStorage.setItem(STYLE_KEY,choice);}catch{}}
  reconcile();
 },{signal});
 for(const query of [motion,transparency,contrast,forced])query.addEventListener('change',reconcile,{signal});
 reconcile();
 return {dispose(){controller.abort();navObserver.disconnect();themeObserver.disconnect();for(const release of records.values())release();records.clear();session.dispose();delete root.dataset.syntaxisStyle;delete root.dataset.syntaxisStyleChoice;delete root.dataset.syntaxisOptics;}};
}
if(typeof document!=='undefined')mountSyntaxisGlass(document.querySelector('#glassStyle'));
