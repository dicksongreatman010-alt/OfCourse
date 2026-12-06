(function(){
'use strict';
var GK='ofcourse-gamify-v1',AK='biochem-catalyst-v1',app=document.getElementById('app');
if(!app)return;
var G={days:[],comp:[],goal:1,name:'',got:{},known:null};
try{var r=JSON.parse(localStorage.getItem(GK)||'null');if(r&&typeof r==='object')for(var k in G)if(r[k]!==undefined)G[k]=r[k]}catch(e){}
function saveG(){try{localStorage.setItem(GK,JSON.stringify(G))}catch(e){}}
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
function toast(m){var t=document.getElementById('oc-t');if(!t){t=document.createElement('div');t.id='oc-t';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=m;t.className='show';clearTimeout(toast.h);toast.h=setTimeout(function(){t.className=''},3800)}
function award(){var c=ctx(),fresh=[];BADGES.forEach(function(b){if(!G.got[b[0]]&&b[3](c)){G.got[b[0]]=today();fresh.push(b[1])}});if(fresh.length){saveG();toast('Badge unlocked: '+fresh.join(', '))}}
function panel(){
var c=ctx(),wc=weekCounts()[wk(new Date())]||0,done=G.days.indexOf(today())>=0,pc=Math.min(100,Math.round(wc/G.goal*100));
var goals=[1,2,3].map(function(n){return `<button class='chip' data-oc='goal' data-v='${n}' aria-pressed='${G.goal===n}'>${n}</button>`}).join('');
var bd=BADGES.map(function(b){var g=G.got[b[0]];return `<li class='chip ocb${g?' on':''}' title='${b[2]}'>${b[1]}${g?'':' (locked)'}</li>`}).join('');
return `<div class='panel'><span class='lbl'>Your momentum</span><div class='ocs'><div><b>${c.ds}</b><span>day streak</span></div><div><b>${c.ws}</b><span>week streak</span></div><div><b>${c.n}</b><span>skills done</span></div></div><p style='margin:14px 0 6px'><b>This week:</b> ${wc} of ${G.goal} skill${G.goal>1?'s':''}</p><div class='bar' aria-hidden='true'><i style='width:${pc}%'></i></div><div class='row' style='margin-top:12px'><span class='mut' style='font-size:.88rem'>Weekly goal</span>${goals}</div><div class='row' style='margin-top:14px'><button class='btn pri sm' data-oc='check'${done?' disabled':''}>${done?'Checked in today':'I studied today'}</button><button class='btn sm' data-oc='share'>Share my progress</button></div><h3 style='margin:18px 0 8px;font-size:1rem'>Badges</h3><ul class='chips'>${bd}</ul></div>`;
}
function onRoute(){var h=(location.hash||'#home').slice(1);return h===''||h==='home'||h==='plan'}
function mount(){
if(!onRoute()||app.querySelector('#oc-g'))return;
var an=app.querySelector('.hero')||app.querySelector('.fhead')||app.querySelector('.lead');
if(!an)return;
var s=document.createElement('section');s.className='sec';s.id='oc-g';s.innerHTML=panel();an.after(s);
}
function refresh(){var o=app.querySelector('#oc-g');if(o)o.remove();mount()}
function curve(r){r=Math.max(0,Math.min(1,r));var py=30+88*r;return `M16 150 C100 150 138 ${py} 200 ${py} C262 ${py} 300 122 384 122`}
function draw(){
var O=window.OC,a=A(),c=ctx(),f=null;
if(O&&a.target)f=O.FIELDS.filter(function(x){return x.id===a.target})[0]||null;
var r=f?O.ready(f):Math.min(1,c.n/(O?O.SKILLS.length:25));
var W=1080,H=1350,cv=document.createElement('canvas');cv.width=W;cv.height=H;
var x=cv.getContext('2d'),DF=`'Bricolage Grotesque',system-ui,sans-serif`,BF='system-ui,sans-serif';
x.fillStyle='#0B1413';x.fillRect(0,0,W,H);
x.fillStyle='#E6F0ED';x.font=`800 64px ${DF}`;x.fillText('OfCourse',80,140);
x.fillStyle='#9DB3AD';x.font=`500 36px ${BF}`;x.fillText(G.name?G.name+'’s progress':'My progress',80,205);
x.save();x.translate(80,290);x.scale(2.4,2.4);x.lineCap='round';
x.setLineDash([6,6]);x.lineWidth=2;x.strokeStyle='#9DB3AD';x.stroke(new Path2D('M16 150 C100 150 138 30 200 30 C262 30 300 122 384 122'));
x.setLineDash([]);x.lineWidth=4.5;x.strokeStyle='#FF8A3D';x.stroke(new Path2D(curve(r)));x.restore();
x.fillStyle='#FF8A3D';x.font=`800 200px ${DF}`;x.fillText(f?Math.round(r*100)+'%':String(c.n),80,960);
x.fillStyle='#E6F0ED';x.font=`500 38px ${BF}`;x.fillText(f?'ready for '+f.name:'skills finished',80,1030,920);
var st=[[c.ds,'day streak'],[c.ws,'week streak'],[c.n,'skills done']];
st.forEach(function(s,i){var px=80+i*320;x.fillStyle='#4FC3B5';x.font=`800 90px ${DF}`;x.fillText(String(s[0]),px,1170);x.fillStyle='#9DB3AD';x.font=`500 30px ${BF}`;x.fillText(s[1],px,1215)});
x.fillStyle='#9DB3AD';x.font=`500 30px ${BF}`;x.fillText('ofcourse-neon.vercel.app',80,1300);
cv.toBlob(function(b){
if(!b)return;
var file=new File([b],'ofcourse-progress.png',{type:'image/png'});
if(navigator.canShare&&navigator.canShare({files:[file]})){navigator.share({files:[file],title:'My OfCourse progress',text:'Building my skills for my first job on OfCourse.'}).catch(function(){})}
else{var u=URL.createObjectURL(b),l=document.createElement('a');l.href=u;l.download='ofcourse-progress.png';document.body.appendChild(l);l.click();l.remove();setTimeout(function(){URL.revokeObjectURL(u)},1500);toast('Progress card saved. Share it on WhatsApp or LinkedIn.')}
},'image/png');
}
function share(){
if(!G.name){var n=prompt('Name for your card (optional)','');if(n!==null){G.name=n.trim().slice(0,40);saveG()}}
var go=function(){try{draw()}catch(e){toast('Could not make the card on this device.')}};
if(document.fonts&&document.fonts.load){document.fonts.load(`800 64px 'Bricolage Grotesque'`).then(go,go)}else go();
}
document.addEventListener('click',function(e){
var t=e.target.closest('[data-skill],[data-target],[data-ans],[data-oc]');if(!t)return;
if(t.dataset.oc){var a=t.dataset.oc;
if(a==='check'){var d=today();if(G.days.indexOf(d)<0)G.days.push(d);saveG();award();refresh()}
else if(a==='goal'){G.goal=+t.dataset.v;saveG();award();refresh()}
else if(a==='share')share();
return}
sync();award();refresh();
});
var css=document.createElement('style');
css.textContent=`#oc-t{position:fixed;left:50%;bottom:78px;transform:translate(-50%,20px);background:var(--ink);color:var(--bg);padding:10px 16px;border-radius:10px;font:600 .9rem var(--body);opacity:0;pointer-events:none;transition:opacity .25s,transform .25s;z-index:40;max-width:90vw;text-align:center}#oc-t.show{opacity:1;transform:translate(-50%,0)}.ocs{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:8px}.ocs div{display:flex;flex-direction:column}.ocs b{font:800 2rem var(--display);line-height:1;letter-spacing:-.02em}.ocs span{font-size:.8rem;color:var(--muted)}.ocb{color:var(--muted);border-style:dashed}.ocb.on{color:var(--ink);border:1px solid var(--accent);background:var(--tealsoft);font-weight:600}.btn[disabled]{opacity:.6;cursor:default}`;
document.head.appendChild(css);
new MutationObserver(mount).observe(app,{childList:true});
sync();award();mount();
})();
