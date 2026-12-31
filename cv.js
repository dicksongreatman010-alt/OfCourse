(function(){
'use strict';
var app=document.getElementById('app'),O=window.OC;
if(!app||!O)return;
var CK='ofcourse-cv-v1',EK='ofcourse-extras-v1';
var C={name:'',email:'',phone:'',city:'',school:'',degree:'B.Sc. Biochemistry',year:'',summary:'',exp:'',cert:'',ref:''};
try{var r=JSON.parse(localStorage.getItem(CK)||'null');if(r&&typeof r==='object')for(var k in C)if(typeof r[k]==='string')C[k]=r[k]}catch(e){}
function sv(){try{localStorage.setItem(CK,JSON.stringify(C))}catch(e){}}
var PJ={
clinical:[['Reference range chart','One-page guide to five common blood tests'],['Quality control chart','Levey-Jennings chart with run-rule flags']],
pharma:[['Dose-response curve','IC50 estimated from sample assay data'],['Drug target profile','Target, structure and activity of a known drug']],
biotech:[['Primer design walkthrough','PCR primers designed and checked with Primer-BLAST'],['Annotated plasmid map','Plasmid features labelled and explained']],
bioinf:[['Gene comparison with BLAST','One enzyme compared across five species'],['Galaxy workflow','Reproducible pipeline exported with a README']],
food:[['Proximate analysis report','Moisture, ash, protein, fat and fibre checked against a specification'],['Label check','Food label claims compared with NAFDAC rules']],
qa:[['SOP writing','SOP written for a laboratory practical'],['Deviation report','Deviation investigated with cause and preventive action']],
research:[['Research proposal','One-page proposal with question, methods and expected results'],['Paper critique','Recent paper summarised and critiqued']],
comms:[['Plain-language explainer','600-word explainer of a recent study'],['Health claim check','Viral health claim traced to its evidence']],
clinphys:[['Vital signs reference sheet','Pulse, breathing and blood pressure recorded and compared with normal ranges'],['ECG reading guide','Illustrated guide to a normal trace and two common abnormalities']],
resinst:[['Dose-response write-up','Half-maximal response estimated from sample data'],['Solution preparation sheet','Standard solutions and dilutions calculated and documented']],
acad:[['Lecture mini-teach','Ten-minute physiology explanation with a labelled diagram'],['Paper summary','Recent physiology paper summarised and critiqued']],
sportwell:[['Heart rate and recovery log','Resting, exercise and recovery heart rate charted over a week'],['Fitness assessment plan','Beginner fitness check with safety screening']],
healthbiz:[['Product comparison sheet','Health device compared across three brands'],['Customer pitch script','Two-minute plain-language product pitch']],
furtherstudy:[['MSc study plan','Programmes, entry requirements and deadlines tracked'],['Personal statement draft','500-word draft for a postgraduate application']]
};
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/'/g,'&#39;')}
function lines(s){return s.split(String.fromCharCode(10)).map(function(x){return x.trim()}).filter(Boolean)}
function ul(a){return '<ul>'+a.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>'}
if(window.OCCourse&&window.OCCourse.id)fetch('courses/'+window.OCCourse.id+'.extras.json').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(x){
var id=window.OCCourse.id,P=(x&&x.projects)||{};
Object.keys(P).forEach(function(f){PJ[id+'-'+f]=P[f].map(function(p){return [p[0],p[4]||p[3]||'']})});
var d=document.getElementById('cv-doc');if(d)d.innerHTML=doc();
}).catch(function(){});
function skills(){var d=O.S().done||{},g={'Digital':[],'Lab & quality':[],'Knowledge':[],'Career':[]};O.SKILLS.forEach(function(s){if(d[s.id]&&g[s.cat]&&(s.cat!=='Career'||s.id==='present'||s.id==='pwrite'))g[s.cat].push(s.title)});return g}
function projects(){var p={};try{p=(JSON.parse(localStorage.getItem(EK)||'{}')||{}).proj||{}}catch(e){}var out=[];Object.keys(PJ).forEach(function(f){PJ[f].forEach(function(x,i){if(p[f+i])out.push(x)})});return out}
function tf(){var a=O.S();return a.target?O.FIELDS.filter(function(f){return f.id===a.target})[0]||null:null}
function doc(){
var g=skills(),f=tf(),pj=projects(),ex=lines(C.exp),ce=lines(C.cert),rf=lines(C.ref);
var gl=[['Digital','Software and data'],['Lab & quality','Laboratory and quality'],['Knowledge','Knowledge areas'],['Career','Communication']];
var sh=gl.filter(function(x){return g[x[0]].length}).map(function(x){return `<p><b>${x[1]}:</b> ${g[x[0]].map(esc).join(', ')}</p>`}).join('');
var all=[].concat(g['Digital'],g['Lab & quality'],g['Knowledge'],g['Career']);
var sum=C.summary.trim()||(`${C.degree.trim()||'Science'} student${C.school.trim()?' at '+C.school.trim():''}.`+(f?` Target field: ${f.name}.`:'')+(all.length?` Skills include ${all.slice(0,3).join(', ')}.`:''));
var con=[C.city,C.email,C.phone].map(function(x){return x.trim()}).filter(Boolean).map(esc).join(' · ');
return `<h1>${esc(C.name.trim()||'Your name')}</h1><p class='cvc'>${con||'City · email · phone'}</p><h2>Profile</h2><p>${esc(sum)}</p><h2>Education</h2><p><b>${esc(C.degree.trim()||'B.Sc.')}</b>${C.school.trim()?', '+esc(C.school.trim()):''}${C.year.trim()?' ('+esc(C.year.trim())+')':''}</p>`+(sh?`<h2>Skills</h2>${sh}`:'')+(pj.length?`<h2>Projects</h2>${ul(pj.map(function(x){return x[0]+': '+x[1]}))}`:'')+(ex.length?`<h2>Experience</h2>${ul(ex)}`:'')+(ce.length?`<h2>Certifications</h2>${ul(ce)}`:'')+`<h2>Referees</h2>`+(rf.length?rf.map(function(x){return '<p>'+esc(x)+'</p>'}).join(''):'<p>Available on request</p>');
}
function fld(k,l,ph,area){var v=esc(C[k]);return `<label>${l}${area?`<textarea data-cv='${k}' rows='3' placeholder='${ph}'>${v}</textarea>`:`<input data-cv='${k}' value='${v}' placeholder='${ph}' autocomplete='off'>`}</label>`}
function vCV(){
var n=0,g=skills();for(var k in g)n+=g[k].length;
return `<div id='cv-v'><span class='lbl'>CV builder</span><h1 style='margin:10px 0 0'>Your CV</h1><p class='lead'>Fill in your details. Your skills and finished mini projects are added for you.</p><div class='panel cvf' id='cv-form' style='margin-top:20px'>${fld('name','Full name','')}${fld('email','Email','')}${fld('phone','Phone','')}${fld('city','City and state','e.g. Ibadan, Oyo')}${fld('school','University','')}${fld('degree','Degree','B.Sc. Biochemistry')}${fld('year','Year or expected graduation','e.g. 300 level, expected 2028')}${fld('summary','Profile (optional, we write one if you leave it blank)','',1)}${fld('exp','Experience: SIWES, volunteering, jobs (one per line)','e.g. SIWES, Lab name, Dates',1)}${fld('cert','Certifications (one per line)','',1)}${fld('ref','Referees (one per line, or leave blank)','',1)}</div><p class='mut' style='margin-top:12px;font-size:.9rem'>Added for you: ${n} skill${n===1?'':'s'} and ${projects().length} mini project${projects().length===1?'':'s'}. Finish more on the Skills page and they appear here.</p><div class='row' id='cv-actions' style='margin:18px 0 8px'><button class='btn pri' data-cvact='print'>Download as PDF</button><a class='btn' href='#skills'>Add more skills</a></div><p class='mut' style='font-size:.85rem;margin-bottom:18px'>On the print screen, choose Save as PDF. Only keep skills you can talk about in an interview.</p><div id='cv-doc' class='cvd'>${doc()}</div></div>`;
}
/* A CV tab in both menus, so the builder is one tap away from any screen. */
['dnav','tabs'].forEach(function(id){var n=document.getElementById(id);if(n&&!n.querySelector('[data-r=cv]'))n.insertAdjacentHTML('beforeend','<a href="#cv" data-r="cv">'+(id==='tabs'?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7"/></svg>':'')+'CV</a>')});
function mount(){
var h=(location.hash||'#home').slice(1);
if(h==='cv'){if(!app.querySelector('#cv-v')){app.innerHTML=vCV();document.title='CV builder · OfCourse';document.querySelectorAll('[data-r]').forEach(function(a){if(a.dataset.r==='cv')a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}return}
if(h===''||h==='home'){
var was=app.querySelector('#cv-h'),top=app.querySelector('.hero');
if(was){if(top&&top.nextElementSibling!==was)top.after(was);return}
var hd=[].filter.call(app.querySelectorAll('h2'),function(x){return x.textContent==='Start this week'})[0];
var hero=app.querySelector('.hero');
if(hd){var s=document.createElement('section');s.className='sec';s.id='cv-h';s.innerHTML=`<div class='panel'><span class='lbl'>Ready to apply</span><h3 style='margin:4px 0 8px'>Build your CV</h3><p class='mut' style='margin-bottom:12px'>Fill in a short form. Your skills and finished projects are added for you.</p><a class='btn pri sm' href='#cv'>Open the CV builder</a></div>`;if(hero)(hero.closest('section')||hero).after(s);else hd.closest('section').before(s)}
}
}
document.addEventListener('input',function(e){var t=e.target;if(!t.dataset||!t.dataset.cv)return;C[t.dataset.cv]=t.value;sv();var d=document.getElementById('cv-doc');if(d)d.innerHTML=doc()});
document.addEventListener('click',function(e){var t=e.target.closest('[data-cvact]');if(!t)return;var o=document.title;document.title=(C.name.trim()||'My')+' CV';window.print();setTimeout(function(){document.title=o},1000)});
var css=document.createElement('style');
css.textContent=`#tabs{grid-template-columns:repeat(6,minmax(0,1fr))}#tabs a{min-width:0;margin-left:1px;margin-right:1px;white-space:nowrap}.cvf{display:grid;gap:14px;grid-template-columns:1fr}@media (min-width:720px){.cvf{grid-template-columns:1fr 1fr}.cvf label:nth-last-child(-n+4){grid-column:1/-1}}.cvf label{display:grid;gap:5px;font-weight:600;font-size:.9rem}.cvf input,.cvf textarea{font:400 1rem var(--body);padding:10px 12px;min-height:44px;border:1.5px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink);width:100%}.cvd{background:#fff;color:#111;border:1px solid var(--line);border-radius:6px;padding:28px 24px;max-width:794px;margin:0 auto;font:400 .95rem/1.5 var(--body)}.cvd h1{font-size:1.8rem;color:#111}.cvd .cvc{color:#444;margin-top:4px}.cvd h2{font:700 .78rem var(--mono);letter-spacing:.08em;text-transform:uppercase;border-bottom:1px solid #111;padding-bottom:3px;margin:18px 0 8px;color:#111}.cvd ul{margin:0;padding-left:18px}.cvd p{margin:0 0 4px}@media print{.top,.tabs,#cv-form,#cv-actions,#cv-v>.lbl,#cv-v>h1,#cv-v>p,.foot{display:none!important}body{background:#fff}main{padding:0!important;max-width:none}.cvd{border:0;padding:0;max-width:none}}`;
document.head.appendChild(css);
new MutationObserver(mount).observe(app,{childList:true});
mount();
})();
