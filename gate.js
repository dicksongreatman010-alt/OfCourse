/* Sign-in wall: the app needs an account. A saved session keeps working offline until the person signs out. */
(function(){
'use strict';
var K='sb-oacpyrlihpplfqbqmvxk-auth-token',g=null,pend=/[#&?](access_token|refresh_token|code)=/.test((location.hash||'')+(location.search||'')),tm=null;
function has(){try{var s=JSON.parse(localStorage.getItem(K)||'null');return !!(s&&s.user&&s.user.id&&(s.refresh_token||s.access_token))}catch(e){return false}}
function others(){return [].slice.call(document.body.children).filter(function(n){return n!==g&&n.id!=='oc-m'&&n.id!=='oc-at'&&n.tagName!=='SCRIPT'&&n.tagName!=='STYLE'})}
function show(){
  if(g)return;
  var s=document.createElement('style');s.id='oc-gs';
  s.textContent='#oc-gate{position:fixed;inset:0;z-index:50;background:var(--bg);color:var(--ink);display:flex;align-items:center;justify-content:center;padding:24px;overflow:auto}#oc-gate .gi{max-width:440px;width:100%;text-align:center}#oc-gate svg{width:56px;height:34px}#oc-gate h1{margin:14px 0 10px;font-size:clamp(1.7rem,7vw,2.3rem);line-height:1.1}#oc-gate p{color:var(--muted);margin:0 0 20px}#oc-gate ul{list-style:none;padding:0;margin:0 0 24px;display:grid;gap:8px;text-align:left}#oc-gate li{display:flex;gap:10px;align-items:flex-start}#oc-gate li:before{content:"";flex:none;width:8px;height:8px;border-radius:50%;background:var(--teal);margin-top:.5em}#oc-gate .btn{width:100%}#oc-gate small{display:block;margin-top:14px;color:var(--muted)}#oc-gate a{color:var(--teal)}';
  document.head.appendChild(s);
  g=document.createElement('div');g.id='oc-gate';g.setAttribute('role','region');g.setAttribute('aria-label','Sign in');
  g.innerHTML='<div class="gi"><svg viewBox="0 0 40 24" aria-hidden="true"><path d="M2 19C12 19 14 3 20 3S28 15 38 15" fill="none" stroke="var(--teal)" stroke-width="3" stroke-linecap="round"/><path d="M2 19C12 19 13 11 20 11S28 15 38 15" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"/></svg><h1>Sign in to use OfCourse</h1><p>It is free. Create your account once and your progress follows you to every device.</p><ul><li>Field guides, road maps and course maps</li><li>Quizzes and certificates for the skills you finish</li><li>Works offline after you sign in</li></ul><button class="btn pri" type="button" id="oc-gb">Sign in or create account</button><small>By continuing you agree to the <a href="privacy.html">privacy policy</a>.</small></div>';
  document.body.appendChild(g);
  others().forEach(function(n){try{n.inert=true}catch(e){}});
  window.OCGateOn=true;
  document.getElementById('oc-gb').onclick=function(){if(window.OCAuthOpen)window.OCAuthOpen()};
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
