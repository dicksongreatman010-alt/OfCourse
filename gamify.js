(function(){
'use strict';
var GK='ofcourse-gamify-v1',AK='biochem-catalyst-v1',app=document.getElementById('app');
if(!app)return;
var G={days:[],comp:[],goal:1,name:'',got:{},known:null};
try{var r=JSON.parse(localStorage.getItem(GK)||'null');if(r&&typeof r==='object')for(var k in G)if(r[k]!==undefined)G[k]=r[k]}catch(e){}
function saveG(){try{localStorage.setItem(GK,JSON.stringify(G))}catch(e){}}
var RK='ofcourse-rank-v1',R={seen:{},byDay:{},xp:0,max:1,full:0,g:'m',who:'name'};
try{var rr=JSON.parse(localStorage.getItem(RK)||'null');if(rr&&typeof rr==='object')for(var k2 in R)if(rr[k2]!==undefined)R[k2]=rr[k2]}catch(e){}
function saveR(){try{localStorage.setItem(RK,JSON.stringify(R))}catch(e){}}
/* Ranks: [name, tagline, accent, minXP, minActiveDays] */
var RANKS=[['Fresher','Every barrier starts with a first step.','#CFC8B8',0,0],['Spark','The idea has caught.','#FF8A3D',50,2],['Climber','Skills stacking, one step at a time.','#4FC3B5',150,6],['Trailblazer','Ahead of the syllabus.','#3EE6D3',300,21],['Builder','Projects shipped, not just planned.','#F2B134',450,60],['Specialist','Interview-ready. CV-ready.','#9BE8B5',700,150],['Barrier Breaker','Crossed the gap.','#FFC94A',1000,365]];
var CAP=60;
function A(){if(window.OC)return window.OC.S();try{var p=JSON.parse(localStorage.getItem(AK)||'{}');return{done:p.done||{},target:p.target||null,quiz:p.quiz||null}}catch(e){return{done:{},target:null,quiz:null}}}
function pad(n){return n<10?'0'+n:''+n}
function dk(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
function pd(s){var p=s.split('-');return new Date(+p[0],+p[1]-1,+p[2])}
function ad(d,n){return new Date(d.getFullYear(),d.getMonth(),d.getDate()+n)}
function wk(d){return dk(ad(d,-((d.getDay()+6)%7)))}
function today(){return dk(new Date())}
function dayStreak(){var set={};G.days.forEach(function(x){set[x]=1});var d=new Date(),n=0;if(!set[dk(d)])d=ad(d,-1);while(set[dk(d)]){n++;d=ad(d,-1)}return n}
function weekCounts(){var m={};G.comp.forEach(function(c){var w=wk(pd(c.d));m[w]=(m[w]||0)+1});return m}
function weekStreak(){var m=weekCounts(),w=pd(wk(new Date())),n=0;if((m[dk(w)]||0)<G.goal)w=ad(w,-7);while((m[dk(w)]||0)>=G.goal){n++;w=ad(w,-7)}return n}
function sync(){
var ids=Object.keys(A().done||{}),prev=G.known;
if(!prev){G.known=ids;saveG();return}
var t=today(),added=false;
ids.forEach(function(id){if(prev.indexOf(id)<0){G.comp.push({id:id,d:t});added=true}});
prev.forEach(function(id){if(ids.indexOf(id)<0){for(var i=G.comp.length-1;i>=0;i--){if(G.comp[i].id===id){G.comp.splice(i,1);break}}}});
if(added&&G.days.indexOf(t)<0)G.days.push(t);
G.known=ids;saveG();
}
var BADGES=[
['first','First skill','Finish any skill',function(c){return c.n>=1}],
['five','Five down','Finish 5 skills',function(c){return c.n>=5}],
['ten','Ten down','Finish 10 skills',function(c){return c.n>=10}],
['quiz','Matched','Take the field quiz',function(c){return !!c.a.quiz}],
['target','On target','Set a target field',function(c){return !!c.a.target}],
['d3','3-day streak','Study 3 days in a row',function(c){return c.ds>=3}],
['d7','7-day streak','Study 7 days in a row',function(c){return c.ds>=7}],
['w2','2-week streak','Hit your weekly goal 2 weeks running',function(c){return c.ws>=2}],
['full','Field complete','Reach 100% in a field',function(c){return c.full}]
];
function ctx(){var a=A(),O=window.OC,full=false;if(O)full=O.FIELDS.some(function(f){return O.ready(f)>=1});var d=a.done||{},n=O&&O.SKILLS?O.SKILLS.filter(function(s){return d[s.id]}).length:Object.keys(d).length;return{n:n,a:a,ds:dayStreak(),ws:weekStreak(),full:full}}
function cid(){return window.OCCourse&&window.OCCourse.id||'biochem'}
function projDone(){try{return (JSON.parse(localStorage.getItem('ofcourse-extras-v1')||'{}')||{}).proj||{}}catch(e){return{}}}
function give(key,amt,capped){
if(R.seen[key])return 0;var t=today();
if(capped){if((R.byDay[t]||0)>=CAP)return 0;R.byDay[t]=(R.byDay[t]||0)+amt}
R.seen[key]=amt;R.xp+=amt;return amt}
function nProj(){var n=0;for(var k in R.seen)if(k.indexOf('p:')===0)n++;return n}
function rankNow(){
var d=G.days.length,r=1;
for(var i=1;i<7;i++){if(R.xp>=RANKS[i][3]&&d>=RANKS[i][4]&&(i<6||(R.full&&nProj()>=3)))r=i+1;else break}
return Math.max(r,R.max)}
function info(){
var r=rankNow(),d=G.days.length,n=r<7?r+1:0,o={r:r,rank:RANKS[r-1],xp:R.xp,days:d,next:n?RANKS[n-1]:null,projects:nProj(),full:!!R.full};
if(n){var N=RANKS[n-1],need=[];
if(R.xp<N[3])need.push((N[3]-R.xp)+' XP');
if(d<N[4])need.push((N[4]-d)+' more active day'+(N[4]-d>1?'s':''));
if(n===7){if(!R.full)need.push('one field at 100%');if(nProj()<3)need.push((3-nProj())+' more project'+(3-nProj()>1?'s':''))}
o.need=need;
var px=N[3]>RANKS[r-1][3]?(R.xp-RANKS[r-1][3])/(N[3]-RANKS[r-1][3]):1,pd2=N[4]>RANKS[r-1][4]?(d-RANKS[r-1][4])/(N[4]-RANKS[r-1][4]):1;
o.pct=Math.max(0,Math.min(1,Math.min(px,pd2)))}
else o.pct=1;
return o}
function scan(act){
var c=ctx(),a=c.a,cs=cid(),gain=0,t=today();
Object.keys(a.done||{}).forEach(function(id){if(a.done[id])gain+=give('s:'+cs+':'+id,10,true)});
var pj=projDone();Object.keys(pj).forEach(function(k){if(pj[k])gain+=give('p:'+cs+':'+k,25,true)});
if(a.quiz)gain+=give('q:'+cs,15,true);
var wc=weekCounts()[wk(new Date())]||0;if(wc>=G.goal)gain+=give('wg:'+wk(new Date()),15,false);
if(act&&gain>0&&G.days.indexOf(t)<0){G.days.push(t);saveG()}
if(c.full)R.full=1;
var before=R.max,r=rankNow();
if(r>R.max){R.max=r}
saveR();
if(r>before)toast('Rank up: '+RANKS[r-1][0]+'. Open your rank card to share it.');
return gain}
function toast(m){var t=document.getElementById('oc-t');if(!t){t=document.createElement('div');t.id='oc-t';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=m;t.className='show';clearTimeout(toast.h);toast.h=setTimeout(function(){t.className=''},3800)}
function award(){var c=ctx(),fresh=[];BADGES.forEach(function(b){if(!G.got[b[0]]&&b[3](c)){G.got[b[0]]=today();fresh.push(b[1])}});if(fresh.length){saveG();toast('Badge unlocked: '+fresh.join(', '))}}
function panel(){
var c=ctx(),wc=weekCounts()[wk(new Date())]||0,done=G.days.indexOf(today())>=0,pc=Math.min(100,Math.round(wc/G.goal*100));
var goals=[1,2,3].map(function(n){return `<button class='chip' data-oc='goal' data-v='${n}' aria-pressed='${G.goal===n}'>${n}</button>`}).join('');
var bd=BADGES.map(function(b){var g=G.got[b[0]];return `<li class='chip ocb${g?' on':''}' title='${b[2]}'>${b[1]}${g?'':' (locked)'}</li>`}).join('');
var I=info(),rk=I.rank,nx=I.next;
var rb=`<div class='ocr' style='--ac:${rk[2]}'><img src='rank/r${I.r}-${R.g}.webp' alt='' width='64' height='92' loading='lazy'><div><span class='lbl'>Your rank</span><h3>${rk[0]}</h3><span class='mut' style='font-size:.82rem'>Rank ${I.r} of 7 · ${I.days} active day${I.days===1?'':'s'} · ${I.xp} XP</span></div></div>`+(nx?`<div class='bar' aria-hidden='true' style='margin-top:10px'><i style='width:${Math.round(I.pct*100)}%;background:${rk[2]}'></i></div><p class='mut' style='font-size:.82rem;margin:6px 0 0'>Next: <b>${nx[0]}</b>. Needs ${I.need.length?I.need.join(', '):'one more action'}.</p>`:`<p class='mut' style='font-size:.82rem;margin:8px 0 0'>Top rank reached.</p>`)+`<div class='row' style='margin:12px 0 4px'><button class='btn pri sm' data-oc='rshare'>Share my rank card</button></div><hr style='border:0;border-top:1px solid var(--line,#0002);margin:16px 0 14px'>`;
return `<div class='panel'>${rb}<span class='lbl'>Your momentum</span><div class='ocs'><div><b>${c.ds}</b><span>day streak</span></div><div><b>${c.ws}</b><span>week streak</span></div><div><b>${c.n}</b><span>skills done</span></div></div><p style='margin:14px 0 6px'><b>This week:</b> ${wc} of ${G.goal} skill${G.goal>1?'s':''}</p><div class='bar' aria-hidden='true'><i style='width:${pc}%'></i></div><div class='row' style='margin-top:12px'><span class='mut' style='font-size:.88rem'>Weekly goal</span>${goals}</div><div class='row' style='margin-top:14px'><button class='btn pri sm' data-oc='check'${done?' disabled':''}>${done?'Checked in today':'I studied today'}</button><button class='btn sm' data-oc='share'>Share graphics</button></div><h3 style='margin:18px 0 8px;font-size:1rem'>Badges</h3><ul class='chips'>${bd}</ul></div>`;
}
function onRoute(){var h=(location.hash||'#home').slice(1);return h===''||h==='home'||h==='plan'}
function mount(){
if(!onRoute()||app.querySelector('#oc-g'))return;
var an=app.querySelector('.hero')||app.querySelector('.fhead')||app.querySelector('.lead');
if(!an)return;
var s=document.createElement('section');s.className='sec';s.id='oc-g';s.innerHTML=panel();an.after(s);
}
function refresh(){var o=app.querySelector('#oc-g');if(o)o.remove();mount()}
function share(d){
var go=function(){
if(window.OCShare){window.OCShare.open(d)}
else{var sc=document.createElement('script');sc.src='share.js';sc.onload=function(){window.OCShare&&window.OCShare.open(d)};sc.onerror=function(){toast('Could not load the share screen. Check your connection.')};document.head.appendChild(sc)}};
if(document.fonts&&document.fonts.load){Promise.all([document.fonts.load("700 60px 'Bricolage Grotesque'"),document.fonts.load("500 30px 'IBM Plex Mono'")]).then(go,go)}else go()}
window.OCG={G:G,R:R,RANKS:RANKS,A:A,ctx:ctx,info:info,BADGES:BADGES,toast:toast,saveG:saveG,saveR:saveR,wk:wk,weekCounts:weekCounts,cid:cid};
document.addEventListener('click',function(e){
var t=e.target.closest('[data-skill],[data-target],[data-ans],[data-oc]');if(!t)return;
if(t.dataset.oc){var a=t.dataset.oc;
if(a==='check'){var d=today();if(G.days.indexOf(d)<0)G.days.push(d);saveG();give('c:'+d,3,false);if(dayStreak()%7===0)give('ds:'+d,10,false);scan(false);award();refresh()}
else if(a==='goal'){G.goal=+t.dataset.v;saveG();scan(false);award();refresh()}
else if(a==='share')share('progress');else if(a==='rshare')share('rank');
return}
sync();scan(true);award();refresh();
});
var css=document.createElement('style');
css.textContent=`.ocr{display:flex;gap:14px;align-items:center}.ocr img{width:64px;height:auto;max-height:92px;object-fit:contain;border-radius:10px;background:#0A1514}.ocr h3{font-size:1.5rem}#oc-t{position:fixed;left:50%;bottom:78px;transform:translate(-50%,20px);background:var(--ink);color:var(--bg);padding:10px 16px;border-radius:10px;font:600 .9rem var(--body);opacity:0;pointer-events:none;transition:opacity .25s,transform .25s;z-index:40;max-width:90vw;text-align:center}#oc-t.show{opacity:1;transform:translate(-50%,0)}.ocs{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:8px}.ocs div{display:flex;flex-direction:column}.ocs b{font:800 2rem var(--display);line-height:1;letter-spacing:-.02em}.ocs span{font-size:.8rem;color:var(--muted)}.ocb{color:var(--muted);border-style:dashed}.ocb.on{color:var(--ink);border:1px solid var(--accent);background:var(--tealsoft);font-weight:600}.btn[disabled]{opacity:.6;cursor:default}`;
document.head.appendChild(css);
new MutationObserver(mount).observe(app,{childList:true});
sync();scan(false);award();mount();
})();
