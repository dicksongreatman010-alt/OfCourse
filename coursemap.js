(function(){
'use strict';
var app=document.getElementById('app'),O=window.OC,C=window.OCCourse;
if(!app||!O||!C||!C.id)return;
var M=null,LV=0;
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function vC(){
var L=M.levels[LV];
var chips=M.levels.map(function(l,i){return '<li><button class="chip" data-cl="'+i+'" aria-pressed="'+(i===LV)+'">'+esc(l.n)+'</button></li>'}).join('');
var cs=L.c.map(function(c){return '<div class="rk" style="margin-top:12px"><h3>'+esc(c[0])+'</h3><p class="mut">'+esc(c[1])+'</p>'+(c[2].length?O.skillList(c[2]):'')+'</div>'}).join('');
return '<div id="cm-v"><span class="lbl">Course map</span><h1 style="margin:10px 0 0">'+esc(L.n)+': '+esc(L.t)+'</h1><p class="lead">'+esc(L.f)+'</p><ul class="chips" style="margin-top:20px" aria-label="Choose your level">'+chips+'</ul><div style="margin-top:8px">'+cs+'</div><p class="foot">'+esc(M.note||'Course titles, codes and credit loads differ between universities, so check your own course handbook. The skills are free online extras to build alongside your lectures.')+'</p></div>';
}
function mount(){
if(!M)return;
var h=(location.hash||'#home').slice(1);
if(h==='courses'){if(!app.querySelector('#cm-v')){app.innerHTML=vC();document.title='Course map \u00b7 OfCourse';document.querySelectorAll('[data-r]').forEach(function(a){a.removeAttribute('aria-current')})}return}
if(h===''||h==='home'){
if(app.querySelector('#cm-h'))return;
var hd=[].filter.call(app.querySelectorAll('h2'),function(x){return x.textContent==='Start this week'})[0];
if(hd){var s=document.createElement('section');s.className='sec';s.id='cm-h';s.innerHTML='<div class="panel"><span class="lbl">Study alongside your degree</span><h3 style="margin:4px 0 8px">Skills mapped to '+esc(M.levels[0].n)+' to '+esc(M.levels[M.levels.length-1].n)+'</h3><p class="mut" style="margin-bottom:12px">See which free skills pair with the courses you are taking this year.</p><a class="btn pri sm" href="#courses">Open the course map</a></div>';hd.closest('section').before(s)}
}
}
document.addEventListener('click',function(e){
var t=e.target.closest('[data-cl]');if(!t||!M)return;
LV=Math.max(0,Math.min(M.levels.length-1,+t.getAttribute('data-cl')||0));app.innerHTML=vC();
});
fetch('courses/'+C.id+'.map.json').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(m){
if(!m||!Array.isArray(m.levels)||!m.levels.length)return;
var have={};O.SKILLS.forEach(function(s){have[s.id]=1});
m.levels=m.levels.filter(function(l){return l&&l.n&&Array.isArray(l.c)}).map(function(l){l.c=l.c.filter(function(c){return Array.isArray(c)&&c.length>=2}).map(function(c){return [c[0],c[1],(c[2]||[]).filter(function(id){return have[id]})]});return l});
if(!m.levels.length)return;
M=m;new MutationObserver(mount).observe(app,{childList:true});mount();
}).catch(function(){});

/* ---------- mini projects and interview prep (courses/<id>.extras.json) ---------- */
var XK='ofcourse-extras-v1',X={proj:{}},E=null;
try{var xr=JSON.parse(localStorage.getItem(XK)||'null');if(xr&&xr.proj)X.proj=xr.proj}catch(e){}
function xsv(){try{localStorage.setItem(XK,JSON.stringify(X))}catch(e){}}
var CKS='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function vF(fid){
var P=(E.projects||{})[fid]||[],I=(E.interview||{})[fid]||[];
if(!P.length&&!I.length)return '';
var p=P.map(function(x,i){var k=C.id+'-'+fid+i,d=!!X.proj[k];return '<li class="sk'+(d?' done':'')+'"><button class="ck" data-cxp="'+esc(k)+'" aria-pressed="'+d+'" aria-label="Toggle done: '+esc(x[0])+'">'+(d?CKS:'')+'</button><details><summary><span class="st">'+esc(x[0])+'</span><span class="meta">About '+esc(x[1])+' h \u00b7 Portfolio piece</span></summary><div class="sb"><p>'+esc(x[2])+'</p>'+twx(fid+i)+'<p><b>You will have.</b> '+esc(x[3])+'</p></div></details></li>'}).join('');
var q=I.map(function(x){return '<li class="sk xq"><details><summary><span class="st">'+esc(x[0])+'</span></summary><div class="sb"><p><b>A strong answer covers.</b> '+esc(x[1])+'</p></div></details></li>'}).join('');
return (P.length?'<h2>Mini projects</h2><p class="mut" style="margin:-6px 0 8px">Small pieces of work you can finish in a weekend and show to an employer or supervisor.</p><ul class="sks">'+p+'</ul>':'')+(I.length?'<h2 style="margin-top:36px">Interview prep</h2><p class="mut" style="margin:-6px 0 8px">Questions that come up in this field. Practise answering out loud first, then open the hint.</p><ul class="sks">'+q+'</ul>':'');
}
function mountF(){
if(!E)return;
var h=(location.hash||'#home').slice(1);
if(h.indexOf('field-')!==0)return;
var ft=app.querySelector('.foot');
if(!ft||app.querySelector('#cx-f'))return;
var html=vF(h.slice(6));if(!html)return;
var e=document.createElement('section');e.className='sec';e.id='cx-f';e.innerHTML=html;ft.before(e);
}
document.addEventListener('click',function(e){
var t=e.target.closest('[data-cxp]');if(!t)return;
var k=t.getAttribute('data-cxp'),on=!X.proj[k];
if(on)X.proj[k]=1;else delete X.proj[k];
xsv();t.setAttribute('aria-pressed',on);t.innerHTML=on?CKS:'';t.closest('li').classList.toggle('done',on);
});
/* Project twists (optional "twists" in courses/<id>.extras.json): each student gets a different angle. */
function twxH(s){var h=7;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h}
function twxA(){try{var a=localStorage.getItem('ofcourse-anon-v1')||'';if(!a){a=String(Date.now())+Math.random();localStorage.setItem('ofcourse-anon-v1',a)}return a}catch(e){return 'x'}}
function twxO(k){try{var o=JSON.parse(localStorage.getItem('ofcourse-twist-v1')||'{}');return +o[k]||0}catch(e){return 0}}
function twx(tk,ck){var a=E&&E.twists&&E.twists[tk];if(!a||!a.length)return '';var sk=C.id+'-'+tk,i=(twxH(twxA()+sk)+twxO(sk))%a.length;return '<div class="twxb"><p><b>Your twist.</b> '+esc(a[i])+' <button class="btn sm" data-twx="'+esc(tk)+'" type="button">Show another</button></p><p class="mut" style="font-size:.85rem">Everyone on your course gets a different angle. Add your own detail to make it yours.</p></div>'}
document.addEventListener('click',function(e){var t=e.target.closest('[data-twx]');if(!t)return;var tk=t.getAttribute('data-twx'),sk=C.id+'-'+tk,o={};try{o=JSON.parse(localStorage.getItem('ofcourse-twist-v1')||'{}')}catch(x){}o[sk]=(+o[sk]||0)+1;try{localStorage.setItem('ofcourse-twist-v1',JSON.stringify(o))}catch(x){}var b=t.closest('.twxb');if(b)b.outerHTML=twx(tk)});
var xs=document.createElement('style');xs.textContent='.xq{grid-template-columns:1fr}';document.head.appendChild(xs);
fetch('courses/'+C.id+'.extras.json').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(x){
if(!x||typeof x!=='object')return;
E=x;new MutationObserver(mountF).observe(app,{childList:true});mountF();
}).catch(function(){});
})();
