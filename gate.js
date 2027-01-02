/* Sign-in wall: the app needs an account. A saved session keeps working offline until the person signs out. */
(function(){
'use strict';
var K='sb-oacpyrlihpplfqbqmvxk-auth-token',g=null,pend=/[#&?](access_token|refresh_token|code)=/.test((location.hash||'')+(location.search||'')),tm=null;
function has(){try{var s=JSON.parse(localStorage.getItem(K)||'null');return !!(s&&s.user&&s.user.id&&(s.refresh_token||s.access_token))}catch(e){return false}}
function others(){return [].slice.call(document.body.children).filter(function(n){return n!==g&&n.id!=='oc-m'&&n.id!=='oc-at'&&n.tagName!=='SCRIPT'&&n.tagName!=='STYLE'})}
function show(){
  if(g)return;
  var s=document.createElement('style');s.id='oc-gs';
  s.textContent='#oc-gate{position:fixed;inset:0;z-index:50;background:var(--bg);color:var(--ink);overflow:auto;display:flex;padding:32px 24px}#oc-gate .gi{margin:auto;max-width:400px;width:100%;text-align:center}#oc-gate .gl{width:76px;height:46px}#oc-gate h1{margin:18px 0 10px;font-size:clamp(1.65rem,7vw,2.1rem);line-height:1.15;text-wrap:balance}#oc-gate .gt{color:var(--muted);margin:0 0 28px}#oc-gate .gf{font-size:.85rem;color:var(--muted);margin:22px 0 0}#oc-gate .gf a{color:var(--teal)}#oc-gate .btn{width:100%;min-height:50px;justify-content:center}#oc-gate form{text-align:left}#oc-gate .row{flex-direction:column}#oc-gate .oc-in{background:var(--surface)}.oc-gis{display:flex;justify-content:center;min-height:44px;color-scheme:light}.oc-alt{background:none;border:0;color:var(--muted);font:500 .85rem var(--body);text-decoration:underline;cursor:pointer;margin-top:10px;min-height:32px}';
  document.head.appendChild(s);
  g=document.createElement('div');g.id='oc-gate';g.setAttribute('role','region');g.setAttribute('aria-label','Sign in');
  g.innerHTML='<div class="gi"><svg class="gl" viewBox="0 0 40 24" aria-hidden="true"><path d="M2 19C12 19 14 3 20 3S28 15 38 15" fill="none" stroke="var(--teal)" stroke-width="3.4" stroke-linecap="round"/><path d="M2 19C12 19 13 11 20 11S28 15 38 15" fill="none" stroke="#FF8A3D" stroke-width="3.4" stroke-linecap="round"/></svg><h1>Your path from lecture hall to first job</h1><p class="gt">Free roadmaps, quizzes and a CV builder for Nigerian university students. Sign in once and it works offline.</p><div id="oc-gate-form"><p class="mut">Loading sign-in\u2026</p></div><p class="gf">By continuing you agree to the <a href="privacy.html">privacy policy</a>.</p></div>';
  document.body.appendChild(g);
  others().forEach(function(n){try{n.inert=true}catch(e){}});
  window.OCGateOn=true;
  setTimeout(function(){if(window.OCGateOn&&window.OCAuthOpen)window.OCAuthOpen()},0);
}
function hide(){
  if(!g)return;
  g.remove();g=null;var s=document.getElementById('oc-gs');if(s)s.remove();
  [].slice.call(document.body.children).forEach(function(n){try{n.inert=false}catch(e){}});
  window.OCGateOn=false;
}
function check(){
  if(has()){clearTimeout(tm);hide();return}
  if(pend)return;
  show();
}
window.addEventListener('oc-auth',function(){pend=false;check()});
window.addEventListener('storage',function(e){if(!e.key||e.key===K)check()});
window.addEventListener('pageshow',check);
if(pend){tm=setTimeout(function(){pend=false;check()},8000)}
check();
})();
