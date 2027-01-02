/* Layout layer: four tabs, a one-next-step home screen, the Me screen and the light/dark switch. */
(function(){
'use strict';
var app=document.getElementById('app'),O=window.OC,root=document.documentElement;
if(!app||!O)return;
var TK='ofcourse-theme';
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function theme(){try{return localStorage.getItem(TK)==='dark'?'dark':'light'}catch(e){return 'light'}}
function paint(){var t=theme();root.setAttribute('data-theme',t);var m=document.querySelector('meta[name=theme-color]');if(m)m.content=t==='dark'?'#14201F':'#FBF9F4'}
function route(){return (location.hash||'#home').slice(1)||'home'}
function tab(){var h=route();return h==='home'?'home':h==='cv'?'cv':(h==='me'||h==='pick')?'me':'plan'}
function svg(d){return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'}
var I={home:'M4 11l8-7 8 7v9h-5v-6H9v6H4z',plan:'M6 4v12M6 16a2 2 0 100 4 2 2 0 000-4zM6 4h9a3 3 0 010 6h-3',cv:'M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7',me:'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c1-4 4-6 8-6s7 2 8 6',grid:'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',q:'M12 21a9 9 0 100-18 9 9 0 000 18zM15.5 8.5l-2 5-5 2 2-5z',swap:'M7 4L3 8l4 4M3 8h13M17 20l4-4-4-4M21 16H8',down:'M12 3v12M7 10l5 5 5-5M5 21h14',lock:'M6 11h12v10H6zM9 11V8a3 3 0 016 0v3'};
var NAV=[['home','Home'],['plan','Roadmap'],['cv','CV'],['me','Me']];
function nav(){
  var d=document.getElementById('dnav'),t=document.getElementById('tabs');
  if(d)d.innerHTML=NAV.map(function(n){return '<a href="#'+n[0]+'" data-r="'+n[0]+'">'+n[1]+'</a>'}).join('');
  if(t)t.innerHTML=NAV.map(function(n){return '<a href="#'+n[0]+'" data-r="'+n[0]+'">'+svg(I[n[0]])+n[1]+'</a>'}).join('');
}
function mark(){var c=tab();[].forEach.call(document.querySelectorAll('#tabs a,#dnav a'),function(a){if(a.dataset.r===c){if(a.getAttribute('aria-current')!=='page')a.setAttribute('aria-current','page')}else a.removeAttribute('aria-current')})}

/* Landing, course picker and unmapped courses keep their own screens. */
function normal(){return !root.hasAttribute('data-landing')&&root.getAttribute('data-scope')!=='wip'&&!app.querySelector('#ld,#oc-p,#oc-w')}
function user(){var a=window.OCAuthGet&&window.OCAuthGet();if(a&&a.user)return a.user;try{return JSON.parse(localStorage.getItem('sb-oacpyrlihpplfqbqmvxk-auth-token')).user}catch(e){return null}}
function row(href,icon,title,sub,act){return '<li><a '+(act?'href="#me" data-ux="'+act+'"':'href="'+href+'"')+'><i>'+svg(I[icon])+'</i><span><b>'+title+'</b><small>'+sub+'</small></span><em aria-hidden="true">&rsaquo;</em></a></li>'}
function skill(id){return O.SKILLS.filter(function(s){return s.id===id})[0]}

function homeHtml(){
  var S=O.S(),done=S.done||{},u=user(),md=(u&&u.user_metadata)||{},name=String(md.full_name||md.name||'').split(' ')[0];
  var h=new Date().getHours(),hi=(h<12?'Good morning':h<17?'Good afternoon':'Good evening')+(name?', '+esc(name):'');
  var f=S.target&&O.FIELDS.filter(function(x){return x.id===S.target})[0],n=O.SKILLS.filter(function(s){return done[s.id]}).length,title,card;
  if(!f){
    title='Find where you fit';
    card='<small>8 quick questions</small><h2>Which field suits you?</h2><p>Answer a few questions and get a roadmap made for that field.</p><a class="btn pri" href="#quiz">Find my field</a><a class="ux-alt" href="#fields">Or browse all fields</a>';
  }else{
    var all=f.core.concat(f.help),next=all.filter(function(id){return !done[id]&&skill(id)})[0],s=next&&skill(next);
    var cd=f.core.filter(function(id){return done[id]}).length,k=f.core.indexOf(next)>-1?cd:-1;
    var bar='<div class="bar" aria-hidden="true"><i style="width:'+Math.round(cd/(f.core.length||1)*100)+'%"></i></div><small>'+cd+' of '+f.core.length+' core skills done</small>';
    if(s){title=n?'Pick up where you stopped':'Your next step';
      card='<small>'+esc(f.name)+' &middot; '+(k>-1?'core skill '+(k+1)+' of '+f.core.length:'helpful skill')+'</small><h2>'+esc(s.title)+'</h2><p>'+esc(s.first||s.why||'')+'</p>'+bar+'<button class="btn pri" type="button" data-ux="go" data-id="'+esc(next)+'">Continue</button>';}
    else{title='Roadmap complete';card='<small>'+esc(f.name)+'</small><h2>Every skill is done</h2><p>Put them on your CV and start applying.</p>'+bar+'<a class="btn pri" href="#cv">Open my CV</a>';}
  }
  return '<p class="ux-hi">'+hi+'</p><h1>'+title+'</h1><div class="panel ux-lead">'+card+'</div><h2 class="ux-h">Also for you</h2><ul class="ux-rows">'+
    row('#cv','cv','Build your CV',n?n+' finished skill'+(n>1?'s':'')+' ready to add':'Fill it in once, save it as a PDF')+
    row('#courses','plan','Course map','Skills that match your courses')+
    row('#fields','grid','Explore fields','See the work, roles and employers')+
    row('#me','me','Your progress','Streaks, rank and badges')+'</ul>';
}
function meHtml(){
  var u=user(),t=theme(),standalone=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
  return '<h1>Me</h1><div class="panel ux-acct"><span><b>'+esc((u&&u.email)||'Your account')+'</b><small>Progress saves to your account</small></span><button class="btn sm" type="button" data-ux="acct">Manage</button></div>'+
    '<h2 class="ux-h">Look</h2><div class="ux-seg" role="group" aria-label="Look"><button type="button" data-ux="theme" data-v="light" aria-pressed="'+(t==='light')+'">Light</button><button type="button" data-ux="theme" data-v="dark" aria-pressed="'+(t==='dark')+'">Dark</button></div>'+
    '<ul class="ux-rows">'+row('#quiz','q','Find my field','The 8-question match')+row('#fields','grid','All fields','What each one involves')+row('#courses','plan','Course map','Skills by level')+row('#pick','swap','Change course','Switch what you study')+
    (standalone||!window.OCPwa?'':row('','down','Install the app','Add OfCourse to your home screen','install'))+row('privacy.html','lock','Privacy','How your data is used')+'</ul>';
}
function put(id,html){
  var e=document.getElementById(id);
  if(!e){e=document.createElement('div');e.id=id;e._h='';app.appendChild(e)}
  if(e._h!==html){e._h=html;e.innerHTML=html}
}
function sync(){
  var h=route(),mode=normal()&&(h==='home'||h==='me')?h:'';
  if(app.getAttribute('data-ux')!==mode)app.setAttribute('data-ux',mode);
  if(mode==='home')put('ux-home',homeHtml());
  else if(mode==='me')put('ux-me',meHtml());
  if(mode!=='home'){var a=document.getElementById('ux-home');if(a)a.remove()}
  if(mode!=='me'){var b=document.getElementById('ux-me');if(b)b.remove()}
  if(h==='plan'&&normal()&&!document.getElementById('ux-sub')){var s=document.createElement('nav');s.id='ux-sub';s.setAttribute('aria-label','More ways to explore');s.innerHTML='<a class="chip" href="#fields">All fields</a><a class="chip" href="#courses">Course map</a><a class="chip" href="#quiz">Find my field</a>';app.insertBefore(s,app.firstChild)}
  if(mode==='me')document.title='Me · OfCourse';
  mark();
}
document.addEventListener('click',function(e){
  var t=e.target.closest('[data-ux]');if(!t)return;
  var a=t.getAttribute('data-ux');if(t.tagName==='A')e.preventDefault();
  if(a==='theme'){try{localStorage.setItem(TK,t.getAttribute('data-v'))}catch(x){}paint();sync()}
  else if(a==='acct'){if(window.OCAuthOpen)window.OCAuthOpen()}
  else if(a==='install'){if(window.OCPwa)window.OCPwa.install()}
  else if(a==='go'){var id=t.getAttribute('data-id');location.hash='plan';setTimeout(function(){var d=app.querySelector('.rm-c[data-id="'+id+'"],details[data-id="'+id+'"]');if(d){if(d.tagName==='DETAILS')d.open=true;d.style.scrollMarginTop='80px';d.scrollIntoView({block:'start'})}},120)}
});
var css=document.createElement('style');
css.textContent='#tabs#tabs{grid-template-columns:repeat(4,minmax(0,1fr))}#tabs#tabs a{font-size:.8rem}'+
'#app[data-ux=home]>:not(#ux-home){display:none!important}#app[data-ux=me]{display:flex;flex-direction:column}#app[data-ux=me]>:not(#ux-me):not(#oc-g){display:none!important}#ux-me{order:-1}#ux-home,#ux-me{width:100%;max-width:560px;margin:0 auto}#app[data-ux=me]>#oc-g{width:100%;max-width:560px;margin:28px auto 0}'+
'#app h1{text-wrap:balance}#ux-home h1,#ux-me h1{font-size:1.75rem;line-height:1.18;margin:0 0 16px}.ux-hi{color:var(--muted);margin:0 0 2px}.ux-lead{border:2px solid var(--teal);padding:18px}.ux-lead h2{font-size:1.4rem;margin:4px 0 8px}.ux-lead p{margin:0 0 14px}.ux-lead .bar{margin:0 0 6px}.ux-lead .btn{display:flex;justify-content:center;width:100%;min-height:50px;align-items:center;margin-top:14px}.ux-lead small,.ux-rows small,.ux-acct small{display:block;color:var(--muted);font-size:.85rem}.ux-alt{display:block;text-align:center;margin-top:12px;color:var(--teal);font-weight:600}'+
'#app .ux-h{font-size:1.05rem;margin:26px 0 4px}#app .ux-h::after{display:none}.ux-rows{list-style:none;margin:0;padding:0}.ux-rows a{display:flex;align-items:center;gap:14px;padding:12px 0;border-bottom:1px solid var(--line);color:var(--ink);text-decoration:none}.ux-rows i{flex:none;width:42px;height:42px;border-radius:12px;background:var(--tealsoft);color:var(--teal);display:grid;place-items:center}.ux-rows svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.ux-rows span{flex:1;min-width:0}.ux-rows b{display:block}.ux-rows em{font-style:normal;font-size:1.5rem;color:var(--muted)}'+
'.ux-acct{display:flex;justify-content:space-between;align-items:center;gap:12px}.ux-acct span{min-width:0;overflow-wrap:anywhere}.ux-seg{display:flex;gap:4px;background:var(--tealsoft);border-radius:14px;padding:4px;margin:8px 0 12px}.ux-seg button{flex:1;min-height:42px;border:0;border-radius:10px;background:none;color:var(--ink);font:600 .95rem var(--body);cursor:pointer}.ux-seg [aria-pressed=true]{background:var(--surface);box-shadow:var(--sh)}'+
'#cn-p{display:none}#ux-sub{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px}#ux-sub a{text-decoration:none;color:var(--ink)}'+
'#app .lbl{font-size:.78rem}#app .panel,#app .fc,#app .rk{border:1.5px solid var(--line)}#app .ux-lead{border:2px solid var(--teal)}@media (max-width:799px){.fhead .panel:has(>svg.eg:first-child),.fhead svg.eg,.fhead .lg{display:none}}';
document.head.appendChild(css);
paint();nav();
window.addEventListener('hashchange',sync);
window.addEventListener('oc-auth',sync);
new MutationObserver(sync).observe(app,{childList:true});
sync();
})();
