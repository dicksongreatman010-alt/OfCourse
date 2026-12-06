(function(){
'use strict';
var app=document.getElementById('app'),O=window.OC;
if(!app||!O)return;
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,req=0;
function sk(id){return O.SKILLS.filter(function(s){return s.id===id})[0]}
function cv(r){var y=30+88*Math.max(0,Math.min(1,r));return 'M16 150 C100 150 138 '+y+' 200 '+y+' C262 '+y+' 300 122 384 122'}
var B='M16 150 C100 150 138 30 200 30 C262 30 300 122 384 122';
var CARDS=[['Built for you','OfCourse is for Nigerian biochemistry students who want to know which jobs exist and how to reach them.'],['See the real work','Eight fields, from clinical labs to bioinformatics, with daily tasks, entry roles and employers to look for in Nigeria.'],['Find your fit','Eight quick questions point you to the fields that suit you best.'],['Learn in order','A roadmap of free online skills for your target field, each with a clear first step.'],['Prove it','Mini projects, interview questions and an automatic CV turn your effort into something employers can see.'],['Keep going','Streaks, weekly goals and badges keep you moving. An optional account saves your progress on every device.']];
var SK=['excel','glp','assay','stats','bioinfo','lit'];
var CVS=[['Profile',2],['Skills',3],['Projects',2],['Experience',2]];
function cvItems(){var o='';CVS.forEach(function(s){o+=`<div class='it sh2'>${s[0]}</div>`;for(var i=0;i<s[1];i++)o+=`<div class='it sl' style='width:${60+((i*23+s[1]*11)%38)}%'></div>`});return o}
function html(){
return `<section id='st'><span class='lbl'>What is OfCourse?</span><h2 class='xh rv'>Your degree, turned into a first job.</h2><div class='xc'>${CARDS.map(function(c,i){return `<div class='rv' style='--d:${i*.08}s'><span class='lbl'>0${i+1}</span><b>${c[0]}</b><p>${c[1]}</p></div>`}).join('')}</div>`+
`<div class='sc' id='s1'><div class='pin'><div class='cps'><p class='cap' data-w='0,.34'>Every graduate faces a barrier between a degree and a first job.</p><p class='cap' data-w='.34,.68'>A catalyst does not change the destination. It lowers the energy needed to get there.</p><p class='cap' data-w='.68,1.2'>Your skills are the catalyst. Each one lowers your barrier.</p></div><svg viewBox='0 0 400 190' class='eg2' aria-hidden='true'><path class='b' d='${B}'/><path class='c' d='${cv(0)}'/></svg></div></div>`+
`<div class='sc' id='s2'><div class='pin'><h2>Eight fields. One fits you.</h2><div class='fg2'>${O.FIELDS.map(function(f){return `<div class='fi'>${f.name}</div>`}).join('')}</div></div></div>`+
`<div class='sc' id='s3'><div class='pin'><h2>Skills, in order.</h2><div class='pc'>0%</div><div>${SK.map(function(id){return `<div class='sr'><i></i><span>${sk(id).title}</span></div>`}).join('')}</div></div></div>`+
`<div class='sc' id='s4'><div class='pin'><h2>A CV that builds itself.</h2><div class='sheet'><b>Your name</b><div class='it' style='font-size:.8rem;color:#555'>City \u00b7 email \u00b7 phone</div>${cvItems()}<span class='stp'>Save as PDF</span></div></div></div>`+
`<div class='panel rv' style='margin-top:28px'><span class='lbl'>Start now</span><h3 style='margin:6px 0 10px'>Find your field in two minutes.</h3><div class='row'><a class='btn pri' href='#quiz'>Take the quiz</a><a class='btn' href='#skills'>Browse skills</a></div></div></section>`;
}
function win(p,a,b){var f=.07,o=p<a?0:p<a+f?(p-a)/f:p>b-f?(b-p)/f:1;return Math.max(0,Math.min(1,o))}
function upd(s,p){
var Q=function(x){return s.querySelectorAll(x)};
if(s.id==='s1'){Q('.c')[0].setAttribute('d',cv(p*.85));Q('.cap').forEach(function(c){var w=c.dataset.w.split(','),o=RM?1:win(p,+w[0],+w[1]);c.style.opacity=o;c.style.transform='translateY('+(1-o)*16+'px)'})}
else if(s.id==='s2'){var n=Math.min(7,Math.floor(p*8.4));Q('.fi').forEach(function(e,i){e.classList.toggle('in',p>i*.08+.02);e.classList.toggle('on',!RM&&i===n)})}
else if(s.id==='s3'){var rs=Q('.sr');Q('.pc')[0].textContent=Math.round(p*100)+'%';rs.forEach(function(e,i){e.classList.toggle('t',p>(i+.4)/(rs.length+.6))})}
else if(s.id==='s4'){var it=Q('.it');Q('.sheet')[0].style.setProperty('--q',Math.min(1,p*2.4));it.forEach(function(e,i){e.classList.toggle('t',p>(i+1)/(it.length+3))});Q('.stp')[0].classList.toggle('t',p>.9)}
}
function tick(){
req=0;if(!document.getElementById('st'))return;
var vh=innerHeight;
app.querySelectorAll('#st .sc').forEach(function(s){var r=s.getBoundingClientRect(),pn=s.firstChild.offsetHeight,p=RM?1:Math.max(0,Math.min(1,-(r.top-62)/(r.height-pn)));upd(s,p)})
}
function sched(){if(!req)req=requestAnimationFrame(tick)}
function mount(){
var h=(location.hash||'#home').slice(1);
if((h!==''&&h!=='home')||app.querySelector('#st'))return;
var an=app.querySelector('.hero');if(!an)return;
var d=document.createElement('div');d.innerHTML=html();an.after(d.firstChild);
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
app.querySelectorAll('#st .rv').forEach(function(e){if(RM)e.classList.add('in');else io.observe(e)});
sched();
}
window.addEventListener('scroll',sched,{passive:true});window.addEventListener('resize',sched);
new MutationObserver(mount).observe(app,{childList:true});
mount();
})();
