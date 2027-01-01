/* Adds "Your edge" to every skill lesson, and locks projects until their skills are passed. */
(function(){
'use strict';
var app=document.getElementById('app'),O=window.OC;if(!app||!O||!O.SKILLS)return;
var PJ={
clinical0:['clinchem','excel'],clinical1:['clinchem','glp','excel'],pharma0:['assay','excel'],pharma1:['cheminfo','assay'],
biotech0:['bioinfo','plasmid'],biotech1:['plasmid','biosafety'],bioinf0:['bioinfo','stats'],bioinf1:['galaxy','bioinfo'],
food0:['foodchem','assay','excel'],food1:['regs','foodchem'],qa0:['glp','gmpqc'],qa1:['gmpqc','regs'],
research0:['lit','sciwrite','stats'],research1:['lit','stats'],comms0:['sciwrite','present'],comms1:['lit','sciwrite'],
clinphys0:['pvitals','pcvresp'],clinphys1:['pecg','pcvresp'],resinst0:['ppharm','pstats'],resinst1:['pcalc','psafe'],
acad0:['pcvresp','pwrite'],acad1:['plit','pwrite'],sportwell0:['pex','pvitals'],sportwell1:['pex','pbls'],
healthbiz0:['pxl','psales'],healthbiz1:['psales','pnet'],furtherstudy0:['ppost','pstats'],furtherstudy1:['ppost','pwrite'],
'sociology-research0':['so-kobo','so-stats'],'sociology-research1':['so-design','so-stats'],'sociology-mande0':['so-me','so-excel'],'sociology-mande1':['so-me','so-dev'],
'sociology-welfare0':['so-safe','so-dev'],'sociology-welfare1':['so-safe','so-qual'],'sociology-hr0':['so-hr','so-write'],'sociology-hr1':['so-hr','so-excel'],
'sociology-policy0':['so-policy','so-write'],'sociology-policy1':['so-policy','so-data'],'sociology-justice0':['so-data','so-stats'],'sociology-justice1':['so-justice','so-write'],
'sociology-media0':['so-media','so-write'],'sociology-media1':['so-media','so-data'],'sociology-academia0':['so-lit','so-write'],'sociology-academia1':['so-design','so-lit']
};
var SM={};O.SKILLS.forEach(function(s){SM[s.id]=s});
var E=null,busy=false;
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var LOCK='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><rect x="5" y="10.5" width="14" height="9.5" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
var st=document.createElement('style');
st.textContent='.edge{margin:12px 0;padding:12px 14px;border-left:4px solid var(--teal);background:var(--tealsoft);border-radius:0 10px 10px 0}.edge b{display:block;margin-bottom:6px}.edge ul{margin:0;padding-left:18px;display:grid;gap:6px}.pj-lock>details{opacity:.7}.pj-lock .ck{opacity:.6;cursor:not-allowed;display:grid;place-items:center;color:var(--muted)}.pj-l{grid-column:2;margin:0 0 4px;padding:12px 14px;border:1px dashed var(--line);border-radius:12px;background:transparent}.pj-l p{margin:0 0 6px}.pj-l ul{margin:0 0 10px;padding-left:18px}.pj-l small{color:var(--muted)}';
document.head.appendChild(st);
function passed(id){
  var Q=window.OCQuiz;
  if(Q&&Q.has(id))return Q.passed(id);
  var S=O.S&&O.S();return !!(S&&S.done&&S.done[id]);
}
function edges(){
  if(!E)return;
  [].forEach.call(app.querySelectorAll('details[data-id] .sb,.rm-c[data-id] .sb'),function(sb){
    if(sb.querySelector('.edge'))return;
    var h=sb.closest('[data-id]'),id=h&&h.getAttribute('data-id'),b=E[id];if(!b)return;
    var d=document.createElement('div');d.className='edge';
    d.innerHTML='<b>Your edge: what this gives you that most classmates do not have</b><ul>'+b.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>';
    var p=sb.querySelector('p');if(p)p.after(d);else sb.prepend(d);
  });
}
function gates(){
  [].forEach.call(app.querySelectorAll('li.sk'),function(li){
    var ck=li.querySelector('.ck[data-xp],.ck[data-cxp]');if(!ck)return;
    var k=ck.getAttribute('data-xp')||ck.getAttribute('data-cxp'),need=PJ[k];if(!need)return;
    var miss=ck.getAttribute('aria-pressed')==='true'?[]:need.filter(function(id){return !passed(id)});
    var sig=miss.join(',');if(li.getAttribute('data-pj')===sig)return;
    li.setAttribute('data-pj',sig);
    var old=li.querySelector('.pj-l');if(old)old.remove();
    var dt=li.querySelector('details');
    if(!miss.length){li.classList.remove('pj-lock');ck.disabled=false;if(dt)dt.removeAttribute('inert');return}
    li.classList.add('pj-lock');ck.disabled=true;if(dt){dt.open=false;dt.setAttribute('inert','')}
    var Q=window.OCQuiz,box=document.createElement('div');box.className='pj-l';
    box.innerHTML='<p>'+LOCK+' <b>Locked.</b> Finish these skills first:</p><ul>'+miss.map(function(id){var s=SM[id];return '<li>'+esc(s?s.title:id)+' <small>'+(Q&&Q.has(id)?'pass the quiz':'tick it as done')+'</small></li>'}).join('')+'</ul><a class="btn sm pri" href="#plan" data-pj-road="1">Open my road map</a>';
    li.appendChild(box);
  });
}
function run(){if(busy)return;busy=true;mo.disconnect();try{edges();gates()}catch(e){}mo.observe(app,{childList:true,subtree:true});busy=false}
var t=0,mo=new MutationObserver(function(){clearTimeout(t);t=setTimeout(run,30)});
document.addEventListener('click',function(e){
  var a=e.target.closest('[data-pj-road]');if(!a)return;
  var r=app.querySelector('[data-act="road"]');if(r){e.preventDefault();r.click()}
});
fetch('edge.json').then(function(r){return r.json()}).then(function(j){E=j;run()}).catch(function(){});
run();
})();
