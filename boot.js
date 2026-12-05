/* V10.2: authenticated lazy boot, classic scripts loaded in original order. */
(() => {
 'use strict';
 const learning=["course.js","data/foundation.js","data/verbs.js","data/clauses.js","data/lexicon.js","data/ets.js","data/mixed.js","data/extra-practice.js","data/insight-map.js","data/exam-v6.js","data/contrast-v6.js","data/textbook-v7.js","textbook.js","data/practice-v8.js","data/exam-v8.js","data/exam-v94.js","adaptive.js","data/practice-v9.js","data/vocab-v9.js","data/vocab-v93.js","data/vocab-v94.js","data/analyzer-v9.js","data/mastery-v97.js","data/vocab-v10.js","data/vocab-v101.js","data/vocab-v103.js","data/vocab-senses-v104.js","ultimate.js","experience.js","cat-rewards.js","vocabulary-universe.js","showcase.js","mastery.js","app.js","nyan-pet.js"];
 const platformRef=window.NyanPlatform,root=document.documentElement,content=document.querySelector('main');
 if(!platformRef){content.textContent='Không thể tải tài khoản. Vui lòng tải lại trang.';return;}
 const profile=platformRef.active(),guest=profile.id==='default';
 const load=src=>new Promise((resolve,reject)=>{const script=document.createElement('script');script.async=false;script.src='./'+src;script.onload=resolve;script.onerror=()=>reject(new Error(src));document.head.append(script);});
 const fail=()=>{content.innerHTML='<section class="panel nyan-boot"><h1>Không thể tải đủ dữ liệu</h1><p>Kiểm tra kết nối rồi thử lại. Dữ liệu học đã lưu không bị xóa.</p><button class="btn" type="button">Tải lại</button></section>';content.querySelector('button').onclick=()=>location.reload();};
 root.classList.toggle('nyan-account-required',guest);
 if(!guest){Promise.all(learning.map(load)).then(()=>load('motion.js')).catch(fail);return;}
 window.main=content;window.platform=platformRef;window.activeProfile=profile;window.accountRequired=true;
 window.esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 window.save=()=>true;window.say=s=>{document.querySelector('#announce').textContent=s;};
 window.drawNav=()=>{document.querySelector('#crumb').innerHTML='<strong>NYAN TOEIC</strong>';document.title='Tài khoản · NYAN TOEIC';};
 const preference=matchMedia('(prefers-color-scheme: dark)'),theme=document.querySelector('#theme-quick');
 let choice='system';try{choice=localStorage.getItem(platformRef.themeKey())||'system';}catch{}
 function apply(){const dark=choice==='dark'||(choice==='system'&&preference.matches);root.dataset.theme=dark?'dark':'light';theme.textContent=dark?'☀ Sáng':'☾ Tối';theme.setAttribute('aria-label',dark?'Chuyển sang giao diện sáng':'Chuyển sang giao diện tối');}
 theme.onclick=()=>{choice=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem(platformRef.themeKey(),choice);}catch{}apply();};preference.addEventListener?.('change',apply);apply();
 function route(){const target=/^#profiles\/(login|register|recover)$/.test(location.hash)?location.hash:'#profiles/login';if(location.hash!==target)history.replaceState(history.state,'',target);profilesScreen(target.split('/')[1]);}
 window.addEventListener('hashchange',route);document.querySelector('.skip').onclick=e=>{e.preventDefault();content.focus();};route();load('motion.js').catch(()=>{});
})();
