/* V10.1 — immediate route rendering, interruptible entrance motion. */
(() => {
 'use strict';
 const main=document.querySelector('main');
 if(!main)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const running=new Map();
 function quiet(){return reduced.matches||document.documentElement.classList.contains('ui91-quiet')||document.hidden;}
 function cancelAll(){for(const a of running.values())a.cancel();running.clear();}
 function animate(el,kind='local'){
  if(!el||quiet()||typeof el.animate!=='function')return;
  running.get(el)?.cancel();
  const route=kind==='route',first=kind==='first';
  const frames=route||first?[{opacity:first?.88:.90,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}]:[{opacity:.91},{opacity:1}];
  const a=el.animate(frames,{duration:route?210:first?240:140,easing:'cubic-bezier(.2,.75,.25,1)'});
  running.set(el,a);
  const clear=()=>{if(running.get(el)===a)running.delete(el);};
  a.onfinish=clear;a.oncancel=clear;
 }
 let route=location.hash,action='',actionAt=-Infinity;
 const recent=()=>performance.now()-actionAt<350?action:'';
 document.addEventListener('click',e=>{const el=e.target.closest?.('button,a,summary');if(!el||el.disabled)return;action=el.dataset.act||'navigate';actionAt=performance.now();},true);
 document.addEventListener('submit',()=>{action='submit';actionAt=performance.now();},true);
 const responseAction=a=>/^(answer|flag|exam-answer|vu-quiz-answer|report-filter|filter|rv-stage|rv-filter)$/.test(a);
 new MutationObserver(records=>{
  if(quiet()){cancelAll();route=location.hash;return;}
  const next=location.hash,changed=next!==route;
  const replaced=records.some(r=>r.target===main&&r.removedNodes.length&&Array.from(r.addedNodes).some(n=>n.nodeType===1));
  if(changed){route=next;cancelAll();animate(main,'route');return;}
  if(replaced){
   cancelAll();
   if(responseAction(recent()))animate(main.querySelector('.feedback,.exam-grid .question,.vu-study,.question')||main);
   else animate(main,'local');
   return;
  }
  for(const [el,a] of running){if(!el.isConnected){a.cancel();running.delete(el);}}
  const panels=new Set();
  for(const r of records){if(!r.addedNodes.length||!r.removedNodes.length)continue;const el=r.target.nodeType===1?r.target:null;if(el?.matches('#v9-words,#v9-search-results,#results,#vu-notes-list,[data-motion-region]'))panels.add(el);}
  for(const el of panels)animate(el);
 }).observe(main,{childList:true,subtree:true});
 const observeDialog=new MutationObserver(records=>{for(const r of records){const d=r.target;if(d.open)animate(d,'local');}});
 document.querySelectorAll('dialog').forEach(d=>observeDialog.observe(d,{attributes:true,attributeFilter:['open']}));
 reduced.addEventListener?.('change',()=>{if(quiet())cancelAll();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelAll();});
 // Main already rendered by app.js; no loading overlay or delayed navigation.
 animate(main,'first');
})();
