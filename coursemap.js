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
})();
