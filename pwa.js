(function(){
'use strict';
/* Installable app: manifest, service worker, install prompt on first visit, offline notice. */
var KEY='ofcourse-pwa-v1',WAITMS=7000,AGAIN=7*864e5,MAX=3;
function st(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){return{}}}
function save(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
var standalone=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
var ua=navigator.userAgent||'',ios=/iPad|iPhone|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
var inapp=/FBAN|FBAV|Instagram|Line\/|MicroMessenger|; wv\)|WhatsApp|Snapchat|TikTok|musical_ly/i.test(ua);
var deferred=null,banner=null,timer=null,mode='';
/* head tags */
function head(){
  var h=document.head,add=function(t,a){var e=document.createElement(t);Object.keys(a).forEach(function(k){e.setAttribute(k,a[k])});h.appendChild(e)};
  if(!document.querySelector('link[rel=manifest]'))add('link',{rel:'manifest',href:'manifest.json'});
  if(!document.querySelector('meta[name=theme-color]'))add('meta',{name:'theme-color',content:'#0B6B63'});
  if(!document.querySelector('link[rel=icon]'))add('link',{rel:'icon',type:'image/png',href:'favicon-32.png'});
  if(!document.querySelector('link[rel=apple-touch-icon]'))add('link',{rel:'apple-touch-icon',href:'apple-touch-icon.png'});
  add('meta',{name:'apple-mobile-web-app-capable',content:'yes'});
  add('meta',{name:'mobile-web-app-capable',content:'yes'});
  add('meta',{name:'apple-mobile-web-app-title',content:'OfCourse'});
}
/* service worker and background save of the course files */
function sw(){
  if(!('serviceWorker' in navigator))return;
  if(location.protocol!=='https:'&&location.hostname!=='localhost')return;
  navigator.serviceWorker.register('sw.js').then(function(){return navigator.serviceWorker.ready}).then(function(reg){
    var c=navigator.connection||{};if(c.saveData)return;
    setTimeout(function(){
      fetch('courses/index.json').then(function(r){return r.json()}).then(function(j){
        var m=(j&&j.mapped)||{},urls=['quizbank.json','quizbank-physio.json'];
        Object.keys(m).forEach(function(id){if(id==='biochem')return;['','.map','.extras','.learn'].forEach(function(s){urls.push('courses/'+id+s+'.json')})});
        if(reg.active)reg.active.postMessage({type:'precache',urls:urls});
      }).catch(function(){});
    },4000);
  }).catch(function(){});
}
/* install banner */
function css(){
  var s=document.createElement('style');
  s.textContent='.pwa{position:fixed;left:12px;right:12px;bottom:calc(76px + env(safe-area-inset-bottom));z-index:900;max-width:520px;margin:0 auto;background:var(--surface,#fff);color:var(--ink,#0F1F1D);border:1.5px solid var(--line,#D5E0DC);border-radius:16px;padding:14px 14px 12px;box-shadow:0 10px 30px rgba(0,0,0,.22);animation:pwain .35s ease both}'+
  '.pwa b{display:block;font-size:16px;margin:0 0 4px}.pwa p{margin:0 0 10px;font-size:14px;line-height:1.4;color:var(--muted,#52645F)}'+
  '.pwa-r{display:flex;gap:8px;justify-content:flex-end}.pwa button{font:inherit;font-size:14px;font-weight:600;border-radius:10px;padding:9px 14px;cursor:pointer;border:1.5px solid var(--line,#D5E0DC);background:transparent;color:var(--ink,#0F1F1D)}'+
  '.pwa button.pri{background:var(--teal,#0B6B63);border-color:var(--teal,#0B6B63);color:#fff}'+
  '.pwa-t{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(84px + env(safe-area-inset-bottom));z-index:900;background:#0F1F1D;color:#fff;padding:9px 16px;border-radius:999px;font-size:13px;max-width:86vw;text-align:center}'+
  '@media print{.pwa,.pwa-t,#oc-at,#oc-t{display:none!important}}'+
  '@keyframes pwain{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){.pwa{animation:none}}';
  document.head.appendChild(s);
}
function want(){var s=st();if(standalone||s.done)return false;var n=s.n||0;return n===0||(n<MAX&&Date.now()-(s.t||0)>AGAIN)}
function body(){
  if(deferred)return{h:'Install OfCourse',t:'Add it to your home screen. It opens fast, works offline and uses less data.',go:'Install'};
  if(inapp)return{h:'Install OfCourse',t:'Open this page in Chrome or Safari, then choose Install app or Add to Home Screen. It works offline and uses less data.'};
  if(ios)return{h:'Install OfCourse',t:'Tap the Share button, then Add to Home Screen. It opens fast, works offline and uses less data.'};
  return{h:'Install OfCourse',t:'Open your browser menu and tap Install app or Add to Home Screen. It works offline and uses less data.'};
}
function used(){try{return Object.keys(window.OC.S().done||{}).length>0}catch(e){return false}}
function show(asked){
  if(banner||!want()||(asked!==true&&!used()))return;
  var b=body();mode=deferred?'p':'m';
  banner=document.createElement('div');banner.className='pwa';banner.setAttribute('role','dialog');banner.setAttribute('aria-label','Install OfCourse');
  banner.innerHTML='<b></b><p></p><div class="pwa-r"><button data-pwa="no">Not now</button>'+(b.go?'<button class="pri" data-pwa="go"></button>':'')+'</div>';
  banner.querySelector('b').textContent=b.h;banner.querySelector('p').textContent=b.t;if(b.go)banner.querySelector('.pri').textContent=b.go;
  document.body.appendChild(banner);
}
function hide(){if(banner){banner.remove();banner=null}}
function later(){var s=st();s.n=(s.n||0)+1;s.t=Date.now();save(s);hide()}
document.addEventListener('click',function(e){
  var t=e.target.closest&&e.target.closest('[data-pwa]');if(!t)return;
  if(t.getAttribute('data-pwa')==='no'){later();return}
  if(deferred){var d=deferred;deferred=null;d.prompt();(d.userChoice||Promise.resolve({})).then(function(c){if(c&&c.outcome==='accepted'){var s=st();s.done=1;save(s)}else later();hide()}).catch(hide)}
});
window.addEventListener('beforeinstallprompt',function(e){
  e.preventDefault();deferred=e;
  if(banner&&mode==='m'){hide();show()}
});
window.addEventListener('appinstalled',function(){var s=st();s.done=1;save(s);hide()});
/* offline notice */
var tt=null;function toast(m){var t=document.querySelector('.pwa-t');if(!t){t=document.createElement('div');t.className='pwa-t';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=m;clearTimeout(tt);tt=setTimeout(function(){t.remove()},3500)}
window.addEventListener('offline',function(){toast('You are offline. Your progress is saved on this device.')});
window.addEventListener('online',function(){toast('Back online.')});
window.OCPwa={install:function(){st().done=0;var s=st();s.done=0;s.n=0;save(s);show(true)}};
function boot(){head();css();sw();if(want())timer=setTimeout(show,WAITMS)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
