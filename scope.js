(function(){
'use strict';
var app=document.getElementById('app');
if(!app)return;
var K='ofcourse-course-v1',AK2='ofcourse-anon-v1',MAPPED=window.OC_MAPPED||{biochem:1};
var SB='https://oacpyrlihpplfqbqmvxk.supabase.co';
var KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9hY3B5cmxpaHBwbGZxYnFtdnhrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgzMDQ0NTUsImV4cCI6MjExMzg4MDQ1NX0.AuiZ4yiUUZN4P8FHwHYE1ROWJB4Jh4mHoTyliEPhncg';
var TK='sb-oacpyrlihpplfqbqmvxk-auth-token';
var GROUPS=[
['Health',[['med','Medicine and Surgery'],['nurs','Nursing'],['pharm','Pharmacy'],['mls','Medical Laboratory Science'],['ph','Public Health']]],
['Sciences',[['biochem','Biochemistry'],['physio','Physiology'],['micro','Microbiology'],['chem','Chemistry'],['phys','Physics']]],
['Technology',[['cs','Computer Science'],['eng','Engineering']]],
['Business and society',[['acc','Accounting'],['econ','Economics'],['biz','Business Administration'],['law','Law'],['sociology','Sociology'],['mass','Mass Communication']]]
];
var DEG={biochem:'B.Sc. Biochemistry',physio:'B.Sc. Physiology',med:'MBBS',nurs:'B.NSc Nursing',pharm:'B.Pharm',mls:'B.MLS Medical Laboratory Science',ph:'B.Sc. Public Health',micro:'B.Sc. Microbiology',chem:'B.Sc. Chemistry',phys:'B.Sc. Physics',cs:'B.Sc. Computer Science',eng:'B.Eng. Engineering',acc:'B.Sc. Accounting',econ:'B.Sc. Economics',biz:'B.Sc. Business Administration',law:'LL.B Law',sociology:'B.Sc. Sociology',mass:'B.Sc. Mass Communication'};
var NAMES={};GROUPS.forEach(function(g){g[1].forEach(function(c){NAMES[c[0]]=c[1]})});
var C={id:null,other:'',t:0,d:'',n:[]};
try{var r=JSON.parse(localStorage.getItem(K)||'null');if(r&&typeof r==='object'){C.id=typeof r.id==='string'?r.id:null;C.other=typeof r.other==='string'?r.other:'';C.t=typeof r.t==='number'?r.t:0;C.d=typeof r.d==='string'?r.d:'';C.n=Array.isArray(r.n)?r.n.filter(function(x){return typeof x==='string'}):[]}}catch(e){}
function save(){try{localStorage.setItem(K,JSON.stringify(C))}catch(e){}}
function eff(){return C.id||''}
function name(){return !C.id?'Choose course':(eff()==='other'?(C.other||'Your course'):(NAMES[eff()]||(typeof MAPPED[eff()]==='string'?MAPPED[eff()]:'Your course')))}
function mappedNames(){var a=Object.keys(MAPPED).map(function(k){return NAMES[k]||(typeof MAPPED[k]==='string'?MAPPED[k]:k)});return a.length>1?a.slice(0,-1).join(', ')+' and '+a[a.length-1]:(a[0]||'a few courses')}
function mapped(){return !!MAPPED[eff()]}
function cid(){return eff()==='other'?('other: '+C.other).slice(0,60):eff()}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function route(){return (location.hash||'#home').slice(1)||'home'}
function gated(h){return h==='fields'||h==='quiz'||h==='skills'||h==='plan'||h==='courses'||h.indexOf('field-')===0}
function loaded(){return window.OC_LOADED||(window.OCCourse&&window.OCCourse.id)||'biochem'}
function flag(){var d=document.documentElement;d.setAttribute('data-scope',C.id?(mapped()?'ok':'wip'):'none');d.setAttribute('data-loaded',loaded()==='biochem'?'bio':'other')}

/* ---------- backend: demand log and cross-device course sync ---------- */
function sess(){try{var s=JSON.parse(localStorage.getItem(TK)||'null');if(s&&s.access_token&&s.user&&s.user.id&&s.expires_at*1000>Date.now()+15000)return s}catch(e){}return null}
function api(path,opt){var s=sess();opt=opt||{};opt.headers=Object.assign({apikey:KEY,'Content-Type':'application/json',Authorization:'Bearer '+(s?s.access_token:KEY)},opt.headers||{});return fetch(SB+'/rest/v1/'+path,opt)}
function aid(){var a=null;try{a=localStorage.getItem(AK2);if(!a){a=(window.crypto&&crypto.randomUUID)?crypto.randomUUID():(Date.now().toString(36)+Math.random().toString(36).slice(2));localStorage.setItem(AK2,a)}}catch(e){}return a}
function log(ev,email){var b={event:ev,course:cid(),mapped:mapped(),anon_id:aid()};if(email)b.email=email;return api('course_demand',{method:'POST',body:JSON.stringify(b),headers:{Prefer:'return=minimal'},keepalive:true})}
function push(){var s=sess();if(!s||!C.id)return Promise.resolve();return api('user_prefs?on_conflict=user_id',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify({user_id:s.user.id,course:C.id,other:C.other||null,updated_at:new Date(C.t||Date.now()).toISOString()})}).catch(function(){})}
function pull(){
var s=sess();if(!s)return Promise.resolve();
return api('user_prefs?select=course,other,updated_at&user_id=eq.'+s.user.id).then(function(r){return r.ok?r.json():[]}).then(function(a){
var x=a&&a[0],rt=x?Date.parse(x.updated_at):0;
if(x&&rt>(C.t||0)&&(x.course==='other'||NAMES[x.course])){C.id=x.course;C.other=x.other||'';C.t=rt;save();flag();chip();if(mapped()&&eff()!==loaded())location.reload();else window.dispatchEvent(new Event('hashchange'))}
else if(C.id&&(C.t||0)>rt)return push();
}).catch(function(){});
}
var lastUid=null;
setInterval(function(){var s=sess(),id=s?s.user.id:null;if(id!==lastUid){lastUid=id;if(id)pull()}},5000);
document.addEventListener('visibilitychange',function(){if(!document.hidden)pull()});
window.addEventListener('online',pull);

/* ---------- UI ---------- */
function chip(){
var b=document.querySelector('.top-in'),d=document.getElementById('dnav');if(!b||!d)return;
var c=document.getElementById('oc-cc');
if(!c){c=document.createElement('a');c.id='oc-cc';c.className='chip';c.href='#pick';d.after(c)}
c.textContent=name()+' ▾';c.setAttribute('aria-label','Your course: '+name()+'. Change course');
}
function clearCur(){document.querySelectorAll('[data-r]').forEach(function(a){a.removeAttribute('aria-current')})}
function card(c){
var on=!!C.id&&eff()===c[0];
return '<button class="fc oc-cc" data-oc-c="'+c[0]+'" aria-pressed="'+on+'"><span class="oc-ic"><img src="assets/icons/icon-'+c[0]+'.png" alt="" width="40" height="40" decoding="async" onerror="this.parentNode.style.display=\'none\'"></span><b class="oc-t">'+c[1]+'</b><span class="fm"><span'+(MAPPED[c[0]]?' class="oc-ok"':'')+'>'+(MAPPED[c[0]]?'Mapped':'Coming soon')+'</span><span>'+(on?'Selected':'')+'</span></span></button>';
}
function pick(){
var gs=GROUPS.map(function(g){return '<h3 style="margin:26px 0 10px">'+g[0]+'</h3><div class="fgrid">'+g[1].map(card).join('')+'</div>'}).join('');
return '<div id="oc-p"><span class="lbl">Your course</span><h1 style="margin:10px 0 0">What do you study?</h1><p class="oc-lead">OfCourse is for every course. Mapped so far: '+mappedNames()+'. We are adding the rest one at a time, and the courses students pick decide what comes next.</p>'+gs+
'<h3 style="margin:26px 0 10px">Something else</h3><div class="panel"><span class="oc-ic" style="margin-bottom:10px"><img src="assets/icons/icon-other.png" alt="" width="40" height="40"></span><label class="lbl" for="oc-o">Type your course</label><input id="oc-o" class="oc-inp" maxlength="60" autocomplete="off" placeholder="e.g. Architecture"><button class="btn pri sm" data-oc-other="1">Use this course</button></div></div>';
}
function notify(){
var id=cid(),n=esc(name());
if(C.n.indexOf(id)>-1)return '<div class="note" id="oc-nf" style="margin-top:20px">You are on the list. We will email you when '+n+' is ready.</div>';
var s=sess(),em=s&&s.user&&s.user.email?esc(s.user.email):'';
return '<div class="panel" id="oc-nf" style="margin-top:20px"><label class="lbl" for="oc-ne">Get notified</label><p class="mut" style="margin:6px 0 0">Leave your email and we will tell you when '+n+' is ready. We use it for nothing else.</p><input id="oc-ne" class="oc-inp" type="email" inputmode="email" autocomplete="email" maxlength="200" placeholder="you@example.com" value="'+em+'" style="margin-top:12px"><button class="btn pri sm" data-oc-notify="1">Tell me when it is ready</button><p id="oc-nm" role="alert" style="color:var(--accent);font-size:.9rem;margin-top:10px"></p></div>';
}
function wip(){
var n=esc(name());
return '<div id="oc-w"><i id="x-c" hidden></i><span class="lbl">'+n+'</span><h1 style="margin:10px 0 0">'+n+' is not mapped yet</h1><p class="oc-lead">Fields, the matching quiz, skills roadmaps and the course map exist for '+mappedNames()+' so far. The CV builder works for any course.</p>'+notify()+'<div class="row" style="margin-top:20px"><a class="btn pri" href="#cv">Build my CV</a><a class="btn" href="#pick">Choose another course</a></div></div>';
}
function home(){
var h=app.querySelector('.hero');if(!h)return;
var l=h.querySelector('.lbl'),t=h.querySelector('h1'),p=h.querySelector('.lead');
if(l)l.textContent='For Nigerian university students';
if(t)t.textContent='Lower the barrier to your first job.';
if(p)p.textContent='See what graduates actually do, find the field that fits you, and start the skills you can learn online this week.';
var cs=app.querySelectorAll('#st .xc p');
if(cs[0]&&/biochemistry students/.test(cs[0].textContent))cs[0].textContent='OfCourse is for Nigerian university students who want to know which jobs exist and how to reach them. More courses are being added.';
if(cs[1])cs[1].textContent=cs[1].textContent.replace('Eight fields,','Eight biochemistry fields,');
if(app.querySelector('#oc-sc'))return;
var s=document.createElement('section');s.className='sec';s.id='oc-sc';
if(!mapped())s.innerHTML='<div class="panel"><span class="lbl">'+esc(name())+'</span><h3 style="margin:4px 0 8px">Not mapped yet</h3><p class="mut" style="margin-bottom:12px">We are mapping courses one at a time. '+esc(name())+' is not covered yet, but the CV builder works for any course.</p><div class="row"><a class="btn pri sm" href="#fields">Get notified</a><a class="btn sm" href="#cv">Build my CV</a><a class="btn sm" href="#pick">Change course</a></div></div>';
else return;
h.after(s);
}
function cvfix(){
var i=app.querySelector('input[data-cv=degree]');if(!i||!C.id)return;
var want=C.id==='other'?C.other:(DEG[C.id]||'');
if(want&&i.value!==want&&(i.value===''||i.value==='B.Sc. Biochemistry'||i.value===C.d)){i.value=want;i.placeholder=want;i.dispatchEvent(new Event('input',{bubbles:true}));C.d=want;save()}
}
function mount(){
var h=route(),land=!C.id&&h!=='cv'&&h!=='pick'&&!!window.OCLanding;
document.documentElement.toggleAttribute('data-landing',land);
if(land){if(!app.querySelector('#ld')){app.innerHTML=window.OCLanding.html();window.OCLanding.mount(app);document.title='OfCourse: career guides and skills roadmaps for Nigerian students'}return}
if(h==='pick'||(!C.id&&h!=='cv')){if(!app.querySelector('#oc-p')){app.innerHTML=pick();document.title='Choose your course · OfCourse';clearCur()}return}
if(!mapped()&&gated(h)){if(!app.querySelector('#oc-w')){app.innerHTML=wip();document.title=name()+' · OfCourse'}return}
if(h==='cv'){cvfix();return}
if(h==='home'&&C.id&&mapped()){var g=null;try{g=sessionStorage.getItem('oc-go');sessionStorage.removeItem('oc-go')}catch(e){}if(g&&g.indexOf('quiz:')===0&&Date.now()-parseInt(g.slice(5),10)<120000){location.hash='quiz';return}}
if(h==='home')home();
}
function doNotify(b){
var i=document.getElementById('oc-ne'),m=document.getElementById('oc-nm'),v=(i&&i.value||'').trim();
if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)||v.length>200){if(m)m.textContent='Enter a valid email address.';if(i)i.focus();return}
b.disabled=true;if(m)m.textContent='';
var id=cid(),n=esc(name());
log('notify',v).then(function(r){
if(!r.ok)throw 0;
if(C.n.indexOf(id)<0)C.n.push(id);save();
var f=document.getElementById('oc-nf');if(f)f.outerHTML='<div class="note" id="oc-nf" style="margin-top:20px">Thanks. We will email you when '+n+' is ready.</div>';
}).catch(function(){b.disabled=false;if(m)m.textContent='Could not save that. Check your connection and try again.'});
}
document.addEventListener('click',function(e){
var t=e.target.closest('[data-oc-c],[data-oc-other],[data-oc-notify]');if(!t)return;
if(t.hasAttribute('data-oc-notify')){doNotify(t);return}
if(t.hasAttribute('data-oc-other')){var i=document.getElementById('oc-o'),v=i?i.value.trim().slice(0,60):'';if(!v){if(i)i.focus();return}C.id='other';C.other=v}
else{C.id=t.getAttribute('data-oc-c');C.other=''}
C.t=Date.now();save();flag();chip();
log('pick').catch(function(){});push();
if(mapped()&&eff()!==loaded()){location.hash='home';location.reload();return}
if(location.hash===''||location.hash==='#home')window.dispatchEvent(new Event('hashchange'));else location.hash='home';
});
var st=document.createElement('style');
st.textContent='html[data-scope=wip] #st,html[data-loaded=other] #st,html[data-scope=wip] main>section.sec:not(#oc-sc):not(#cv-h),html[data-scope=wip] .hero .row{display:none}#oc-cc{max-width:120px;min-height:38px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-decoration:none;color:var(--ink);font-size:.8rem;cursor:pointer}.oc-lead{font-size:1.1rem;color:var(--muted);max-width:56ch;margin-top:14px}.oc-cc{font:inherit;text-align:left;cursor:pointer;width:100%}.oc-cc[aria-pressed=true]{border:2px solid var(--teal)}.oc-t{font:700 1.05rem var(--display);letter-spacing:-.01em}.oc-ok{color:var(--teal)}.oc-ic{width:56px;height:56px;border-radius:14px;background:#E6DFD2;display:grid;place-items:center;box-shadow:inset 0 0 0 1.5px rgba(20,18,15,.14);flex:none}.oc-ic img{width:40px;height:40px;display:block}.oc-inp{display:block;width:100%;max-width:380px;min-height:46px;margin:6px 0 12px;padding:0 14px;border:1.5px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink);font:500 1rem var(--body)}';
document.head.appendChild(st);
flag();chip();
new MutationObserver(mount).observe(app,{childList:true});
mount();
setTimeout(pull,300);
document.documentElement.setAttribute('data-ready','1');
})();
