(function(){
'use strict';
/* OfCourse accounts: Supabase email-code sign-in and cloud sync of local progress. */
var SB_URL='https://oacpyrlihpplfqbqmvxk.supabase.co';
var SB_KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9hY3B5cmxpaHBwbGZxYnFtdnhrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgzMDQ0NTUsImV4cCI6MjExMzg4MDQ1NX0.AuiZ4yiUUZN4P8FHwHYE1ROWJB4Jh4mHoTyliEPhncg';
var LIB='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js';
var GID='367754980708-8vjfrrljhc5aitqi60b3ubev006505d7.apps.googleusercontent.com';
var AK='biochem-catalyst-v1',GK='ofcourse-gamify-v1',XK='ofcourse-extras-v1',RK='ofcourse-rank-v1',MK='ofcourse-sync-v1';
var WATCH={};WATCH[AK]=1;WATCH[GK]=1;WATCH[XK]=1;WATCH[RK]=1;
var rawSet=Storage.prototype.setItem,applying=false;
var sb=null,user=null,libFail=false,pushT=null,pushing=false,lastPull=0,status='';
window.OCAuthGet=function(){return{sb:sb,user:user}};
function gated(){return !!window.OCGateOn&&!user}
var ui={open:false,step:'email',email:'',msg:'',err:'',busy:false,cool:0},coolT=null,lastFocus=null;

/* ---------- storage helpers ---------- */
function rd(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
function wr(k,v){applying=true;try{if(v===null||v===undefined)localStorage.removeItem(k);else rawSet.call(localStorage,k,JSON.stringify(v))}catch(e){}applying=false}
function meta(){var m=rd(MK);return m&&typeof m==='object'?{uid:m.uid||null,at:m.at||0,dirty:!!m.dirty}:{uid:null,at:0,dirty:false}}
function setMeta(m){wr(MK,m)}
function snapshot(){return{v:1,base:rd(AK),gamify:rd(GK),extras:rd(XK),rank:rd(RK)}}
function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}

Storage.prototype.setItem=function(k,v){
  var old=null;
  try{old=this.getItem(k)}catch(e){}
  rawSet.call(this,k,v);
  if(this===window.localStorage&&WATCH[k]&&!applying&&old!==v){var m=meta();m.dirty=true;setMeta(m);schedule()}
};

/* ---------- merge (union, never loses work) ---------- */
function uniq(a){var s={},o=[];a.forEach(function(x){if(!s[x]){s[x]=1;o.push(x)}});return o}
function mergeSnap(a,b){
  a=a||{};b=b||{};
  var ab=a.base||{},bb=b.base||{},ag=a.gamify||{},bg=b.gamify||{},ae=a.extras||{},be=b.extras||{};
  var done=Object.assign({},bb.done||{},ab.done||{});
  var base={done:done,target:ab.target||bb.target||null,quiz:ab.quiz||bb.quiz||null};
  var days=uniq((ag.days||[]).concat(bg.days||[])).sort();
  var all=(ag.comp||[]).concat(bg.comp||[]).sort(function(x,y){return x.d<y.d?-1:x.d>y.d?1:0});
  var seen={},comp=[];all.forEach(function(c){if(!seen[c.id]){seen[c.id]=1;comp.push(c)}});
  var got=Object.assign({},bg.got||{},ag.got||{});
  var gamify={days:days,comp:comp,goal:Math.max(ag.goal||1,bg.goal||1),name:ag.name||bg.name||'',got:got,known:Object.keys(done)};
  var extras={proj:Object.assign({},be.proj||{},ae.proj||{})};
  var ar=a.rank||{},br=b.rank||{},sn=Object.assign({},br.seen||{},ar.seen||{}),by={};
  [br.byDay||{},ar.byDay||{}].forEach(function(m){Object.keys(m).forEach(function(d){by[d]=Math.max(by[d]||0,m[d])})});
  var xp=0;Object.keys(sn).forEach(function(k){xp+=+sn[k]||0});
  var rank=(a.rank||b.rank)?{seen:sn,byDay:by,xp:xp,max:Math.max(ar.max||1,br.max||1),full:(ar.full||br.full)?1:0,g:ar.g||br.g||'m',who:ar.who||br.who||'name'}:null;
  return{v:1,base:base,gamify:gamify,extras:extras,rank:rank};
}
function applySnap(s){
  wr(AK,s.base);wr(GK,s.gamify);wr(XK,s.extras);wr(RK,s.rank||null);
}
function clearLocal(){wr(AK,null);wr(GK,null);wr(XK,null);wr(RK,null)}

/* ---------- sync (v2: separate parts, versions, batching) ---------- */
var PARTS=['base','gamify','extras','rank'],DK='ofcourse-dev-v1',PUSH_WAIT=20000;
/* newer meta(): also remembers the version and fingerprint of each part last synced */
function meta(){var m=rd(MK);m=m&&typeof m==='object'?m:{};return{uid:m.uid||null,dirty:!!m.dirty,revs:m.revs&&typeof m.revs==='object'?m.revs:{},hashes:m.hashes&&typeof m.hashes==='object'?m.hashes:{},devAt:m.devAt||0}}
function canon(v){if(v===null||typeof v!=='object')return JSON.stringify(v);if(Array.isArray(v))return '['+v.map(canon).join(',')+']';return '{'+Object.keys(v).sort().map(function(k){return JSON.stringify(k)+':'+canon(v[k])}).join(',')+'}'}
function partsOf(s){var o={};PARTS.forEach(function(p){if(s&&s[p]&&typeof s[p]==='object')o[p]=s[p]});return o}
function stamp(){return new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}
function setStatus(s){status=s;var e=document.getElementById('oc-st');if(e)e.textContent=s;header()}
function schedule(){if(!user||pushT)return;pushT=setTimeout(function(){pushT=null;push()},PUSH_WAIT)}
function flush(){if(!user||!sb)return;var m=meta();if(m.dirty&&!pushing){clearTimeout(pushT);pushT=null;push()}}
async function push(){
  if(!sb||!user)return false;
  if(pushing){schedule();return false}
  clearTimeout(pushT);pushT=null;
  var snap=snapshot(),m=meta(),ps=partsOf(snap),rows=[],strs={};
  PARTS.forEach(function(p){if(!ps[p])return;var h=canon(ps[p]);if(h!==m.hashes[p]){strs[p]=h;rows.push({user_id:user.id,part:p,data:ps[p]})}});
  if(!rows.length){m.uid=user.id;m.dirty=false;setMeta(m);setStatus('Synced at '+stamp());return true}
  pushing=true;setStatus('Saving…');
  var r;
  try{r=await sb.from('user_parts').upsert(rows,{onConflict:'user_id,part'}).select('part,rev')}catch(e){r={error:e}}
  pushing=false;
  if(r.error||!r.data){
    var lim=r.error&&/rate_limited/.test(r.error.message||'');
    setStatus(lim?'Saving soon…':'Offline. Changes will sync when you reconnect.');
    var mm=meta();mm.dirty=true;setMeta(mm);
    if(lim){setTimeout(function(){pushT=null;push()},4000)}
    return false}
  m=meta();m.uid=user.id;
  r.data.forEach(function(x){m.revs[x.part]=x.rev;m.hashes[x.part]=strs[x.part]});
  m.dirty=!same(snapshot(),snap);setMeta(m);
  if(m.dirty)schedule();
  setStatus('Saved at '+stamp());
  return true;
}
function devLabel(){var u=navigator.userAgent||'',os=/Android/i.test(u)?'Android':/iPhone|iPad|iPod/i.test(u)?'iPhone':/Windows/i.test(u)?'Windows':/Mac OS/i.test(u)?'Mac':/Linux/i.test(u)?'Linux':'Device',br=/Edg\//.test(u)?'Edge':/OPR\/|Opera/.test(u)?'Opera':/Firefox/i.test(u)?'Firefox':/Chrome|CriOS/i.test(u)?'Chrome':/Safari/i.test(u)?'Safari':'Browser';return os+' \u00b7 '+br}
function devId(){var d=null;try{d=localStorage.getItem(DK)}catch(e){}if(!d||d.length<8){d='';var a='abcdefghijklmnopqrstuvwxyz0123456789';try{var b=new Uint8Array(16);crypto.getRandomValues(b);for(var i=0;i<16;i++)d+=a[b[i]%36]}catch(e){for(var j=0;j<16;j++)d+=a[Math.floor(Math.random()*36)]}try{rawSet.call(localStorage,DK,d)}catch(e){}}return d}
async function touchDevice(){
  var m=meta();if(Date.now()-m.devAt<600000)return;
  try{var r=await sb.from('devices').upsert({user_id:user.id,device_id:devId(),label:devLabel(),last_seen:new Date().toISOString()},{onConflict:'user_id,device_id'});if(!r.error){m=meta();m.devAt=Date.now();setMeta(m)}}catch(e){}
}
async function pull(){
  if(!sb||!user)return;
  lastPull=Date.now();setStatus('Syncing…');
  var r;
  try{r=await sb.from('user_parts').select('part,rev')}catch(e){r={error:e}}
  if(r.error){setStatus('Could not sync. Will retry when you are back online.');return}
  var m=meta(),local=snapshot(),reload=false,heads=r.data||[];
  if(m.uid&&m.uid!==user.id){clearLocal();local=snapshot();m={uid:null,dirty:false,revs:{},hashes:{},devAt:0};setMeta(m);reload=true}
  var fresh=m.uid!==user.id;
  var changed=heads.filter(function(h){return fresh||m.revs[h.part]!==h.rev}).map(function(h){return h.part});
  if(changed.length){
    var q;
    try{q=await sb.from('user_parts').select('part,data,rev').in('part',changed)}catch(e){q={error:e}}
    if(q.error||!q.data){setStatus('Could not sync. Will retry when you are back online.');return}
    var remote=Object.assign({v:1},partsOf(local)),dirty=m.dirty;
    q.data.forEach(function(x){remote[x.part]=x.data;m.revs[x.part]=x.rev;m.hashes[x.part]=canon(x.data)});
    var next=(fresh||dirty)?mergeSnap(local,remote):remote;
    if(!same(next,local)){applySnap(next);reload=true}
    m.uid=user.id;setMeta(m);
  }else if(fresh){m.uid=user.id;setMeta(m)}
  var needPush=heads.length===0||PARTS.some(function(p){var s=snapshot()[p];return s&&canon(s)!==meta().hashes[p]});
  if(needPush){await push()}
  else{var mm=meta();mm.uid=user.id;mm.dirty=false;setMeta(mm);setStatus('Synced at '+stamp())}
  touchDevice();
  if(ui.open)loadDevices();
  if(reload){try{sessionStorage.setItem('oc-msg','Signed in. Your progress is synced.')}catch(e){}location.reload()}
}
/* ---------- devices ---------- */
function ago(t){var s=Math.max(0,(Date.now()-Date.parse(t))/1000);if(s<120)return 'just now';if(s<3600)return Math.round(s/60)+' min ago';if(s<86400)return Math.round(s/3600)+' h ago';return Math.round(s/86400)+' d ago'}
async function loadDevices(){
  if(!sb||!user)return;
  var r;try{r=await sb.from('devices').select('device_id,label,last_seen').order('last_seen',{ascending:false}).limit(8)}catch(e){return}
  if(r.error||!r.data)return;ui.devs=r.data;if(ui.open&&user)mrender(true);
}
function devHtml(){
  var d=ui.devs||[];if(!d.length)return '';
  var me=devId();
  return '<div id="oc-dev" style="margin:0 0 14px"><b style="font-size:.78rem;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)">Signed in on</b>'+d.map(function(x){return '<div style="display:flex;justify-content:space-between;gap:10px;font-size:.92rem;margin-top:6px"><span>'+esc(x.label)+(x.device_id===me?' (this device)':'')+'</span><span class="mut">'+ago(x.last_seen)+'</span></div>'}).join('')+(d.length>1?'<div class="row" style="margin-top:10px"><button class="btn sm" data-oa="others">Sign out other devices</button></div>':'')+'</div>';
}
async function signOthers(){
  try{await sb.auth.signOut({scope:'others'});await sb.from('devices').delete().neq('device_id',devId());toast('Other devices signed out.');ui.devs=null;loadDevices()}catch(e){toast('Could not sign out other devices. Try again.')}
}
window.addEventListener('pagehide',flush);
document.addEventListener('visibilitychange',function(){if(document.hidden)flush()});

/* ---------- auth ---------- */
function mapErr(e){
  var t=(e&&(e.message||e.error_description))||'Something went wrong.';
  if(/rate limit|too many|over_email/i.test(t+(e&&e.code||'')))return 'Too many emails sent. Wait a few minutes and try again.';
  if(/expired|invalid/i.test(t))return 'That code is wrong or has expired. Check the latest email, or request a new code.';
  if(/network|fetch/i.test(t))return 'No connection. Check your data and try again.';
  return t;
}
async function sendCode(email){
  ui.busy=true;ui.err='';mrender();
  var r;
  try{r=await sb.auth.signInWithOtp({email:email,options:{shouldCreateUser:true}})}catch(e){r={error:e}}
  ui.busy=false;
  if(r.error){ui.err=mapErr(r.error);mrender();return}
  ui.email=email;ui.step='code';ui.msg='We sent a code to '+email+'. It can take a minute. Check spam too.';ui.cool=30;
  clearInterval(coolT);coolT=setInterval(function(){ui.cool--;if(ui.cool<=0){clearInterval(coolT)}if(ui.open&&!user&&ui.step==='code')mrender(true)},1000);
  mrender();
}
async function verify(code){
  ui.busy=true;ui.err='';mrender();
  var r;
  try{r=await sb.auth.verifyOtp({email:ui.email,token:code,type:'email'})}catch(e){r={error:e}}
  ui.busy=false;
  if(r.error){ui.err=mapErr(r.error);mrender();return}
  ui.step='email';ui.msg='';ui.err='';
}

/* ---------- UI ---------- */
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function toast(m){
  var t=document.getElementById('oc-at');
  if(!t){t=document.createElement('div');t.id='oc-at';t.setAttribute('role','status');document.body.appendChild(t)}
  t.textContent=m;t.className='show';clearTimeout(toast.h);toast.h=setTimeout(function(){t.className=''},4200);
}
function header(){
  var b=document.getElementById('oc-ab');if(!b)return;
  if(user){var ini=(user.email||'?').charAt(0).toUpperCase();b.className='oc-av';b.innerHTML=esc(ini)+'<i class="oc-dot'+(/Saving|Syncing/.test(status)?' w':/Offline|Could not/.test(status)?' x':'')+'"></i>';b.setAttribute('aria-label','Account: '+(user.email||'')+'. '+(status||'Signed in'))}
  else{b.className='btn sm';b.textContent='Sign in';b.setAttribute('aria-label','Sign in to save your progress')}
}
function card(title,body){
  return '<div class="oc-card"><div class="oc-h"><h3 id="oc-mt">'+title+'</h3>'+(gated()?'':'<button class="oc-x" data-oa="close" aria-label="Close">&times;</button>')+'</div>'+body+'</div>';
}
function gform(){return gated()?document.getElementById('oc-gate-form'):null}
function gateHtml(){
  if(!sb&&!libFail)return '<p class="mut">Loading sign-in\u2026</p>';
  if(libFail||!sb)return '<p class="mut" style="margin-bottom:14px">Connect to the internet to sign in the first time.</p><button class="btn pri" type="button" data-oa="reload">Try again</button>';
  var err=ui.err?'<p class="oc-err" role="alert">'+esc(ui.err)+'</p>':'';
  if(ui.step==='code')return '<form data-f="code" novalidate><p class="mut" style="margin-bottom:12px">'+esc(ui.msg)+'</p><label class="lbl" for="oc-code">Code from your email</label><input id="oc-code" class="oc-in" inputmode="numeric" autocomplete="one-time-code" maxlength="8" pattern="[0-9]*" required>'+err+'<button class="btn pri" type="submit" style="margin-top:14px"'+(ui.busy?' disabled':'')+'>'+(ui.busy?'Checking\u2026':'Sign in')+'</button></form><button class="oc-alt" type="button" data-oa="resend">'+(ui.cool>0?'Send again in '+ui.cool+'s':'Send a new code')+'</button> <button class="oc-alt" type="button" data-oa="back">Change email</button>';
  return '<div id="oc-gis" class="oc-gis"><button class="btn pri" type="button" data-oa="google">Continue with Google</button></div><button class="oc-alt" id="oc-galt" type="button" data-oa="google" hidden>Google button not working? Try this</button><p class="mut" style="margin:14px 0">or use your email</p><form data-f="email" novalidate><label class="lbl" for="oc-email">Email address</label><input id="oc-email" class="oc-in" type="email" autocomplete="email" required value="'+esc(ui.email)+'">'+err+'<button class="btn" type="submit" style="margin-top:12px"'+(ui.busy?' disabled':'')+'>'+(ui.busy?'Sending\u2026':'Email me a code')+'</button></form>';
}
/* Google's own button keeps the sign-in on ofcourse.com.ng, so Google names this site rather than the database. */
var gisP=null;
function gis(){if(window.google&&window.google.accounts)return Promise.resolve();if(!gisP)gisP=new Promise(function(ok,no){var s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.onload=ok;s.onerror=function(){gisP=null;s.remove();no()};document.head.appendChild(s)});return gisP}
async function mountGoogle(){
  if(!window.crypto||!crypto.subtle)return;
  try{await gis()}catch(e){return}
  var raw=Array.prototype.map.call(crypto.getRandomValues(new Uint8Array(24)),function(b){return ('0'+b.toString(16)).slice(-2)}).join('');
  var buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(raw));
  var hash=Array.prototype.map.call(new Uint8Array(buf),function(b){return ('0'+b.toString(16)).slice(-2)}).join('');
  var el=document.getElementById('oc-gis');if(!el||el.getAttribute('data-done')||!window.google)return;
  el.setAttribute('data-done','1');
  window.google.accounts.id.initialize({client_id:GID,nonce:hash,callback:function(r){idToken(r.credential,raw)}});
  var w=Math.max(220,Math.min(400,el.clientWidth||320));el.innerHTML='';
  window.google.accounts.id.renderButton(el,{theme:document.documentElement.getAttribute('data-theme')==='dark'?'filled_black':'outline',size:'large',text:'continue_with',shape:'pill',width:w});
  var alt=document.getElementById('oc-galt');if(alt)alt.hidden=false;
}
async function idToken(token,raw){
  var r;try{r=await sb.auth.signInWithIdToken({provider:'google',token:token,nonce:raw})}catch(e){r={error:e}}
  if(r.error){ui.err='Google sign-in did not go through. Use your email, or try the other Google link.';mrender()}
}
function mhtml(){
  if(gform())return gateHtml();
  if(!sb&&!libFail)return card('Sign in','<p class="mut">Loading…</p>');
  if(libFail||!sb)return card('Sign-in unavailable','<p class="mut">We could not reach the sign-in service. Your progress is still saved on this device.</p><div class="row" style="margin-top:14px"><button class="btn sm" data-oa="close">Close</button></div>');
  if(user)return card('Your account','<p>Signed in as <b>'+esc(user.email||'')+'</b></p><p class="mut" id="oc-st" style="margin:6px 0 14px">'+esc(status||'Synced')+'</p><p class="mut" style="font-size:.88rem;margin-bottom:14px">Your skills, streaks, badges and projects are saved to your account and follow you to other devices.</p>'+devHtml()+'<div class="row"><button class="btn sm pri" data-oa="sync">Sync now</button><button class="btn sm" data-oa="out">Sign out</button></div>');
  var err=ui.err?'<p class="oc-err" role="alert">'+esc(ui.err)+'</p>':'';
  if(ui.step==='code')return card('Enter your code','<form data-f="code" novalidate><p class="mut" style="margin-bottom:12px">'+esc(ui.msg)+'</p><label class="lbl" for="oc-code">Code from your email</label><input id="oc-code" class="oc-in" inputmode="numeric" autocomplete="one-time-code" maxlength="8" pattern="[0-9]*" required placeholder="123456">'+err+'<div class="row" style="margin-top:14px"><button class="btn pri" type="submit"'+(ui.busy?' disabled':'')+'>'+(ui.busy?'Checking…':'Verify and sign in')+'</button></div><div class="row" style="margin-top:12px"><button class="btn sm" type="button" data-oa="resend"'+(ui.cool>0||ui.busy?' disabled':'')+'>'+(ui.cool>0?'Resend in '+ui.cool+'s':'Resend code')+'</button><button class="btn sm" type="button" data-oa="back">Change email</button></div></form>');
  return card(gated()?'Sign in to continue':'Save your progress','<button class="btn pri" type="button" data-oa="google" style="width:100%">Continue with Google</button><p class="mut" style="text-align:center;margin:12px 0">or use your email</p><form data-f="email" novalidate><p class="mut" style="margin-bottom:12px">Sign in to keep your skills, streaks and projects on every device.'+(gated()?'':' You can keep using OfCourse without an account.')+'</p><label class="lbl" for="oc-email">Email</label><input id="oc-email" class="oc-in" type="email" inputmode="email" autocomplete="email" required placeholder="you@example.com" value="'+esc(ui.email)+'">'+err+'<div class="row" style="margin-top:14px"><button class="btn pri" type="submit"'+(ui.busy?' disabled':'')+'>'+(ui.busy?'Sending…':'Email me a code')+'</button></div><p class="mut" style="font-size:.8rem;margin-top:12px">We store your email and your progress, and nothing else. No password needed. <a href="privacy.html" target="_blank" rel="noopener">Privacy Policy</a></p></form>');
}
function bind(m){
  if(m._oc)return;m._oc=1;
  m.addEventListener('click',function(e){if(e.target===m&&m.id==='oc-m'){closeM();return}var t=e.target.closest('[data-oa]');if(t)act(t.dataset.oa)});
  m.addEventListener('submit',function(e){e.preventDefault();var f=e.target.getAttribute('data-f');
    if(f==='email'){var v=(document.getElementById('oc-email').value||'').trim().toLowerCase();if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)){ui.err='Enter a valid email address.';mrender();return}sendCode(v)}
    else if(f==='code'){var c=(document.getElementById('oc-code').value||'').replace(/\D/g,'');if(c.length<6){ui.err='Enter the code from the email.';mrender();return}verify(c)}});
  m.addEventListener('keydown',function(e){if(e.key==='Escape')closeM()});
}
function modal(){
  var m=document.getElementById('oc-m');
  if(!m){m=document.createElement('div');m.id='oc-m';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-labelledby','oc-mt');m.hidden=true;document.body.appendChild(m);bind(m)}
  return m;
}
function mrender(keepFocus){
  if(!ui.open)return;
  var g=gform(),m=g||modal(),act=document.activeElement,id=act&&m.contains(act)?act.id:'',val=act&&act.value;
  if(g){bind(g);var om=document.getElementById('oc-m');if(om)om.hidden=true;var em=document.getElementById('oc-email');if(em&&ui.step==='email')ui.email=em.value}
  m.innerHTML=mhtml();
  if(keepFocus&&id){var e=document.getElementById(id);if(e){e.focus();if(val!==undefined&&e.tagName==='INPUT')e.value=val}}
  else if(!g){var f=m.querySelector('input,button.btn.pri,button');if(f)f.focus()}
  else if(ui.step==='code'){var c=document.getElementById('oc-code');if(c)c.focus()}
  if(document.getElementById('oc-gis'))mountGoogle();
}
window.OCAuthOpen=function(){openM()};
function openM(){lastFocus=document.activeElement;var again=ui.open;ui.open=true;ui.err='';if(!gform())modal().hidden=false;mrender(again)}
function closeM(){if(gated()&&ui.open)return;ui.open=false;var m=document.getElementById('oc-m');if(m)m.hidden=true;if(lastFocus&&lastFocus.focus)lastFocus.focus()}
function google(){if(!sb)return;sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+'/'}}).then(function(r){if(r&&r.error){ui.err='Google sign-in is not available right now. Use your email instead.';mrender()}})}
function act(a){
  if(a==='close')closeM();
  else if(a==='back'){ui.step='email';ui.err='';mrender()}
  else if(a==='resend'){if(ui.cool<=0&&ui.email)sendCode(ui.email)}
  else if(a==='sync'){pull()}else if(a==='others'){signOthers()}
  else if(a==='google'){google()}
  else if(a==='reload'){location.reload()}
  else if(a==='out'){sb.auth.signOut().then(function(){closeM();toast('Signed out.')})}
}

function mountHeader(){
  var bar=document.querySelector('.top-in');if(!bar||document.getElementById('oc-ab'))return;
  var b=document.createElement('button');b.id='oc-ab';b.type='button';bar.appendChild(b);
  b.addEventListener('click',openM);header();
}
function css(){
  var s=document.createElement('style');
  s.textContent='#oc-m{position:fixed;inset:0;z-index:60;background:rgba(5,12,11,.55);display:flex;align-items:center;justify-content:center;padding:16px}#oc-m[hidden]{display:none}'+
  '.oc-card{background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:14px;padding:20px;width:100%;max-width:420px;max-height:90vh;overflow:auto}'+
  '.oc-h{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px}.oc-x{background:none;border:0;color:var(--muted);font-size:1.8rem;line-height:1;cursor:pointer;min-width:40px;min-height:40px}'+
  '.oc-in{display:block;width:100%;min-height:48px;margin-top:6px;padding:0 14px;border:1.5px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink);font:500 1rem var(--body)}.oc-in:focus-visible{outline:3px solid var(--teal);outline-offset:1px}'+
  '.oc-err{color:var(--accent);font-size:.9rem;margin-top:10px}.btn[disabled]{opacity:.6;cursor:default}'+
  '.oc-av{position:relative;width:38px;height:38px;border-radius:50%;border:1.5px solid var(--teal);background:var(--tealsoft);color:var(--teal);font:700 1rem var(--display);cursor:pointer;padding:0}'+
  '.oc-dot{position:absolute;right:-1px;bottom:-1px;width:10px;height:10px;border-radius:50%;background:#2e9e6b;border:2px solid var(--bg)}.oc-dot.w{background:#d9a21b}.oc-dot.x{background:#c2410c}'+
  '#oc-at{position:fixed;left:50%;bottom:78px;transform:translate(-50%,20px);background:var(--ink);color:var(--bg);padding:10px 16px;border-radius:10px;font:600 .9rem var(--body);opacity:0;pointer-events:none;transition:opacity .25s,transform .25s;z-index:70;max-width:90vw;text-align:center}#oc-at.show{opacity:1;transform:translate(-50%,0)}';
  document.head.appendChild(s);
}

/* ---------- boot ---------- */
window.__ocMerge=mergeSnap;
css();mountHeader();
if(window.OCGateOn)openM();
try{var pm=sessionStorage.getItem('oc-msg');if(pm){sessionStorage.removeItem('oc-msg');toast(pm)}}catch(e){}
window.addEventListener('online',function(){if(user)pull()});
document.addEventListener('visibilitychange',function(){if(!document.hidden&&user&&Date.now()-lastPull>120000)pull()});
var sc=document.createElement('script');sc.src=LIB;
sc.onload=function(){
  try{
    sb=window.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
    sb.auth.onAuthStateChange(function(ev,session){
      var was=user;user=session?session.user:null;header();try{window.dispatchEvent(new Event('oc-auth'))}catch(e){}
      if(!user&&window.OCGateOn&&ev!=='TOKEN_REFRESHED')setTimeout(function(){openM()},0);
      if(user&&(!was||was.id!==user.id)){setTimeout(function(){closeM();pull()},0)}
      else if(!user&&ui.open)mrender();
    });
    mrender();
  }catch(e){libFail=true;header();mrender()}
};
sc.onerror=function(){libFail=true;mrender()};
document.head.appendChild(sc);var rs=document.createElement('script');rs.src='remind.js';document.head.appendChild(rs);
})();
