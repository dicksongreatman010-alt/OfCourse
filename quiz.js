(function(){
'use strict';
/* Lesson quizzes. A lesson listed in quizbank.json is marked done (and earns XP) only after a pass.
   Light check: answers are in the page files and the wait is stored on this device only. */
var KEY='ofcourse-quizzes-v1',SIZE=10,PASS=7,WAIT=36e5,BIO=['excel','stats','python','r','bioinfo','assay','clinchem','glp','gmpqc','biosafety','plasmid','foodchem','regs','galaxy','structure','sql','cheminfo','virtuallab','lit','sciwrite','datavis','present','intern','cv','network','grad'],PHY=['pecg','pspiro','pvitals','pcalc','pstats','pcvresp','pneuro','pendo','ppharm','pex','peeg','psafe','pdesign','pxl','pr','pprism','plit','panimal','pzot','pcv','pwrite','pbls','psiwes','pnet','ppost','psales'],PH=window.OC_LOADED==='physio',SO=['so-stats','so-design','so-qual','so-me','so-excel','so-kobo','so-vis','so-policy','so-jamovi','so-data','so-justice','so-hr'],SC=window.OC_LOADED==='sociology',IDS=PH?PHY:SC?SO:BIO,FILE=PH?'quizbank-physio.json':SC?'courses/sociology.quizbank.json':'quizbank.json',QUOTA={i:3,a:4,x:3},LABEL={i:'Intermediate',a:'Advanced',x:'Expert'};
var bank=null,loading=null,allow=false,run=null,box=null,back=null;
function store(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){return{}}}
function rec(id){return store()[id]||{}}
window.OCQuiz={has:function(id){return IDS.indexOf(id)>-1},passed:function(id){return !!rec(id).passed}};
function put(id,v){var s=store();s[id]=v;try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
function load(){
  if(bank)return Promise.resolve(bank);
  if(!loading)loading=fetch(FILE).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){bank=j;return j}).catch(function(e){loading=null;throw e});
  return loading;
}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function mix(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
/* Tiered banks (questions carry t = i, a or x) draw 3 Intermediate, 4 Advanced and 3 Expert, easiest first. Untiered banks draw 10 at random. */
function pick10(pool){
  if(!pool.some(function(q){return q.t}))return mix(pool).slice(0,SIZE);
  var out=[],rest=[],rank={i:0,a:1,x:2};
  ['i','a','x'].forEach(function(t){var g=mix(pool.filter(function(q){return q.t===t}));out=out.concat(g.slice(0,QUOTA[t]));rest=rest.concat(g.slice(QUOTA[t]))});
  out=out.concat(mix(rest).slice(0,Math.max(0,SIZE-out.length)));
  return out.sort(function(a,b){return rank[a.t]-rank[b.t]});
}
function done(id){var b=document.querySelector('.ck[data-skill="'+id+'"]');return !!b&&b.getAttribute('aria-pressed')==='true'}
function css(){
  var s=document.createElement('style');
  s.textContent='.qz{position:fixed;inset:0;z-index:1000;background:var(--bg);color:var(--ink);overflow:auto;overscroll-behavior:contain}'+
  '.qz-in{max-width:640px;margin:0 auto;padding:18px 16px calc(40px + env(safe-area-inset-bottom))}'+
  '.qz-q{white-space:pre-wrap;overflow-wrap:anywhere;font-weight:600;margin:14px 0}'+
  '.qz-o{display:block;width:100%;text-align:left;margin:0 0 10px;padding:12px 14px;border-radius:12px;border:1.5px solid var(--line);background:var(--surface);color:var(--ink);font:inherit;cursor:pointer;overflow-wrap:anywhere}'+
  '.qz-o[aria-pressed="true"]{border-color:var(--teal);background:var(--tealsoft)}'+
  '.qz-row{display:flex;gap:10px;justify-content:space-between;flex-wrap:wrap;margin-top:16px}'+
  '.qz-t{display:inline-block;font-size:.72rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;padding:3px 9px;border-radius:99px;border:1.5px solid var(--line)}.qz-t[data-t=x]{border-color:var(--accent)}'+
  '.qz-r{border-top:1px solid var(--line);padding:12px 0;overflow-wrap:anywhere}.qz-r p{margin:6px 0}.qz button:disabled{opacity:.45;cursor:default}';
  document.head.appendChild(s);
}
function show(html){
  if(!box){back=document.activeElement;box=document.createElement('div');box.className='qz';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','Lesson quiz');document.body.appendChild(box);document.body.style.overflow='hidden'}
  box.innerHTML='<div class="qz-in">'+html+'</div>';box.scrollTop=0;
  var h=box.querySelector('h2');if(h){h.tabIndex=-1;h.focus()}
}
function close(){if(!box)return;box.remove();box=null;run=null;document.body.style.overflow='';if(back&&back.isConnected)back.focus();decorate()}
var X='<button class="btn sm" data-qz="close">Close</button>';
function open(id){
  var wait=(rec(id).until||0)-Date.now();
  if(wait>0){show('<h2>Not yet</h2><p>You can retry this quiz in '+Math.ceil(wait/6e4)+' min. Use the time to go over the lesson.</p>'+X);return}
  show('<h2>Loading questions…</h2>'+X);
  var mine=box;
  load().then(function(b){
    if(box!==mine)return;
    var qs=pick10(b[id]).map(function(q){var o=mix(q.o.map(function(t,i){return{t:t,ok:i===q.a}}));return{q:q.q,o:o,e:q.e,t:q.t}});
    run={id:id,qs:qs,i:0,pick:[],tiered:qs.some(function(q){return q.t})};draw();
  }).catch(function(){if(box===mine)show('<h2>Questions did not load</h2><p>Check your connection and try again.</p>'+X)});
}
function draw(){
  var q=run.qs[run.i],n=run.qs.length,last=run.i===n-1,all=run.qs.every(function(_,i){return run.pick[i]!==undefined});
  show('<h2>Question '+(run.i+1)+' of '+n+'</h2><p class="mut">Get '+PASS+' or more to pass.'+(run.tiered?' Questions go from Intermediate, the easiest level here, to Expert.':'')+'</p>'+(q.t?'<p><span class="qz-t" data-t="'+q.t+'">'+LABEL[q.t]+'</span></p>':'')+'<p class="qz-q">'+esc(q.q)+'</p>'+
  q.o.map(function(o,j){return '<button class="qz-o" data-qz="pick" data-j="'+j+'" aria-pressed="'+(run.pick[run.i]===j)+'">'+esc(o.t)+'</button>'}).join('')+
  '<div class="qz-row"><button class="btn sm" data-qz="prev"'+(run.i?'':' disabled')+'>Back</button>'+X+
  (last?'<button class="btn sm pri" data-qz="send"'+(all?'':' disabled')+'>Submit</button>':'<button class="btn sm pri" data-qz="next"'+(run.pick[run.i]===undefined?' disabled':'')+'>Next</button>')+'</div>');
}
function finish(){
  var id=run.id,score=0,tal={};
  var rows=run.qs.map(function(q,i){
    var mine=q.o[run.pick[i]],right=q.o.filter(function(o){return o.ok})[0];if(mine.ok)score++;if(q.t){tal[q.t]=tal[q.t]||[0,0];tal[q.t][1]++;if(mine.ok)tal[q.t][0]++}
    return '<div class="qz-r"><p class="qz-q">'+(q.t?'<span class="qz-t" data-t="'+q.t+'">'+LABEL[q.t]+'</span> ':'')+(i+1)+'. '+esc(q.q)+'</p><p>'+(mine.ok?'✓ Correct: ':'✗ You chose: ')+esc(mine.t)+'</p>'+(mine.ok?'':'<p><b>Answer:</b> '+esc(right.t)+'</p>')+'<p class="mut">'+esc(q.e)+'</p></div>';
  }).join('');
  var pass=score>=PASS,r=rec(id),was=done(id);
  r.best=Math.max(r.best||0,score);
  if(pass){r.passed=1;r.until=0;if(!r.date)r.date=Date.now()}else r.until=Date.now()+WAIT;
  put(id,r);
  if(pass&&!was){var b=document.querySelector('.ck[data-skill="'+id+'"]');if(b){allow=true;b.click();allow=false}}
  var run0=run;run=null;
  show('<h2>'+(pass?'Passed':'Not passed')+': '+score+' of '+SIZE+'</h2><p>'+(pass?(was?'You had already marked this lesson done.':'The lesson is now marked done.'):'Read the explanations, then retry in 1 hour with a new mix.')+'</p>'+(run0.tiered?'<p class="mut">'+['i','a','x'].filter(function(t){return tal[t]}).map(function(t){return LABEL[t]+' '+tal[t][0]+'/'+tal[t][1]}).join(' \u00b7 ')+'</p>':'')+(pass?'<p><button class="btn pri" data-qz="cert" data-id="'+id+'">Get your certificate</button></p>':'')+X+rows+'<div class="qz-row">'+X+'</div>');
}
function cert(id){
  var r=rec(id),d=document.querySelector('details[data-id="'+id+'"] .st'),o={skill:d?d.textContent.trim():id,course:PH?'Physiology':SC?'Sociology':'Biochemistry',date:r.date||Date.now(),score:r.best||SIZE};
  if(window.OCCert)return window.OCCert.open(o);
  var sc=document.createElement('script');sc.src='certificate.js';sc.onload=function(){window.OCCert.open(o)};sc.onerror=function(){show('<h2>Certificate did not load</h2><p>Check your connection and try again.</p>'+X)};document.head.appendChild(sc);
}
function decorate(){
  document.querySelectorAll('.rm-c [data-qz="cert"]').forEach(function(b){b.hidden=!rec(b.getAttribute('data-id')).passed});
  IDS.forEach(function(id){
    document.querySelectorAll('details[data-id="'+id+'"] .sb,.rm-c[data-id="'+id+'"] .sb').forEach(function(sb){
      var p=sb.querySelector('.qz-go'),d=done(id),r=rec(id);
      var text=(d?'Practise quiz':'Take the quiz')+(r.best!==undefined?' · best '+r.best+'/'+SIZE:'');
      if(!p){p=document.createElement('p');p.className='qz-go';p.innerHTML='<button class="btn pri" data-qz="open" data-id="'+id+'"></button> <button class="btn" data-qz="cert" data-id="'+id+'" hidden>Certificate</button>';sb.appendChild(p)}
      else if(p!==sb.lastElementChild)sb.appendChild(p);
      var b=p.firstChild;if(b.textContent!==text)b.textContent=text;var cb=p.querySelector('[data-qz=cert]');if(cb)cb.hidden=!r.passed;
    });
  });
}
document.addEventListener('click',function(e){
  var t=e.target.closest&&e.target.closest('[data-qz]');
  if(t){
    var a=t.getAttribute('data-qz');
    if(a==='open')open(t.getAttribute('data-id'));
    else if(a==='close')close();else if(a==='cert')cert(t.getAttribute('data-id'));
    else if(run&&a==='pick'){run.pick[run.i]=+t.getAttribute('data-j');draw()}
    else if(run&&a==='prev'&&run.i){run.i--;draw()}
    else if(run&&a==='next'){run.i++;draw()}
    else if(run&&a==='send')finish();
    e.stopPropagation();return;
  }
  /* The tick on a quiz lesson opens the quiz until it has been passed. Unticking is always allowed. */
  var c=e.target.closest&&e.target.closest('.ck[data-skill]');
  if(c&&!allow){var id=c.getAttribute('data-skill');if(IDS.indexOf(id)>-1&&c.getAttribute('aria-pressed')!=='true'&&!rec(id).passed){e.preventDefault();e.stopPropagation();open(id)}}
},true);
document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
window.addEventListener('hashchange',close);
function boot(){
  css();var t=null;
  new MutationObserver(function(){clearTimeout(t);t=setTimeout(decorate,90)}).observe(document.body,{childList:true,subtree:true});
  decorate();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
