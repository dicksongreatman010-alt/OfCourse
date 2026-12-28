(function(){
'use strict';
var A='assets/avatar/',I='assets/icons/';
var css=[
'html[data-landing] main{max-width:none!important;padding:0!important;margin:0!important}',
'html[data-landing] .tabs,html[data-landing] #dnav,html[data-landing] .foot{display:none!important}',
'html[data-landing]{overflow-x:clip}',
'.ld{--e:cubic-bezier(.22,.8,.2,1);--ink:#14120F;--paper:#E6DFD2;--teal:#0B6B63;--bt:#4FC3B5;--or:#FF8A3D;--dk:#080F0E;font-family:var(--body);width:100vw;margin-left:calc(50% - 50vw);overflow:hidden}',
'.ld-s{padding:64px 22px}',
'.ld-a{background:var(--paper);color:var(--ink)}',
'.ld-b{background:var(--dk);color:var(--paper)}',
'@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .ld-a{background:#0D1716;color:var(--paper)}}',
':root[data-theme=dark] .ld-a{background:#0D1716;color:var(--paper)}',
'.ld-in{max-width:1000px;margin:0 auto;display:grid;gap:22px;justify-items:start}',
'.ld-k{display:inline-flex;align-items:center;gap:9px;font:600 .78rem var(--body);letter-spacing:.12em;text-transform:uppercase;opacity:.8}',
'.ld-k:before{content:"";width:18px;height:2px;border-radius:2px;background:var(--or)}',
'.ld-h{font:800 clamp(2.2rem,9vw,4.4rem)/1.04 var(--display);letter-spacing:-.025em;text-wrap:balance;margin:0}',
'.ld-h em{font-style:normal;background:linear-gradient(transparent 60%,var(--or) 60%);padding:0 .08em}',
'.ld-h2{font:800 clamp(1.7rem,6.4vw,3rem)/1.08 var(--display);letter-spacing:-.02em;text-wrap:balance;margin:0}',
'.ld-p{font-size:clamp(1.02rem,3.6vw,1.2rem);line-height:1.55;max-width:46ch;margin:0;opacity:.86}',
'.ld-btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 28px;border-radius:999px;background:var(--teal);color:#fff;font:700 1rem var(--body);text-decoration:none;box-shadow:0 14px 30px -14px rgba(11,107,99,.8);transition:transform .35s var(--e),box-shadow .35s var(--e)}',
'.ld-b .ld-btn{background:var(--bt);color:var(--dk)}',
'.ld-btn:active{transform:scale(.97)}',
'.ld-hero .ld-in{grid-template-columns:1fr;align-items:end}',
'.ld-av{width:min(62vw,300px);height:auto;justify-self:center;filter:drop-shadow(0 24px 24px rgba(8,15,14,.25))}',
'@media (min-width:760px){.ld-s{padding:96px 40px}.ld-hero .ld-in{grid-template-columns:1.15fr .85fr;gap:48px}.ld-hero .ld-av{justify-self:end}.ld-two{grid-template-columns:1fr 1fr!important;align-items:center}}',
'.ld-r{opacity:0;transform:translateY(26px);transition:opacity .8s var(--e),transform .8s var(--e);transition-delay:calc(var(--i,0)*110ms)}',
'.ld-on{opacity:1;transform:none}',
'.ld-gap{position:relative;width:100%;height:230px;display:flex;align-items:flex-end;gap:8px}',
'.ld-gap img{height:220px;width:auto;transform:translateX(-70px);transition:transform 1.3s var(--e) .2s}',
'.ld-gap.ld-on img{transform:none}',
'.ld-barrier{flex:1;max-width:230px;height:150px;border-radius:18px;background:var(--or);color:var(--ink);display:grid;place-items:center;text-align:center;padding:12px;font:700 .95rem/1.25 var(--body);transform-origin:bottom;transition:transform .9s var(--e) 1.5s,opacity .9s var(--e) 1.5s}',
'.ld-gap.ld-on .ld-barrier{transform:scaleY(.04);opacity:.0}',
'.ld-tiles{display:grid;grid-template-columns:repeat(2,1fr);gap:14px;width:100%}',
'@media (min-width:760px){.ld-tiles{grid-template-columns:repeat(4,1fr)}}',
'.ld-t{display:grid;gap:8px;justify-items:start;text-align:left;padding:16px;border-radius:22px;background:transparent;border:1.5px solid rgba(20,18,15,.18);color:inherit;font:inherit;text-decoration:none;cursor:pointer;transition:transform .45s var(--e),border-color .3s,box-shadow .45s var(--e)}',
'@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .ld-a .ld-t{border-color:rgba(230,223,210,.22)}}',
'.ld-t:hover,.ld-t:focus-visible{transform:translateY(-4px);border-color:var(--teal);box-shadow:0 22px 36px -22px rgba(11,107,99,.7)}',
'.ld-t:active{transform:scale(.97)}',
'.ld-t b{font:700 1.02rem var(--display)}',
'.ld-t small{font-size:.8rem;opacity:.72;line-height:1.35}',
'.ld-ic{width:68px;height:68px;border-radius:15px;background:var(--paper);display:grid;place-items:center;box-shadow:inset 0 0 0 1.5px rgba(20,18,15,.14)}',
'.ld-ic img{width:48px;height:48px}',
'.ld-fork{width:100%;max-width:440px;height:auto}',
'.ld-fork path{fill:none;stroke:var(--bt);stroke-width:3;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:1}',
'.ld-fork .pl rect{fill:transparent;stroke:rgba(230,223,210,.4);stroke-width:1.5}',
'.ld-fork .pl text{fill:var(--paper);font:600 11px var(--body);text-anchor:middle}',
'.ld-on .ld-fork path,.ld-fork.ld-on path{stroke-dashoffset:0;transition:stroke-dashoffset 1s var(--e) calc(var(--d,0)*150ms)}',
'.ld-fork.ld-on .pk{stroke-width:7;transition:stroke-width .7s var(--e) 1.7s}',
'.ld-fork .pl{opacity:.5;transition:opacity .7s var(--e) 1.7s}',
'.ld-fork.ld-on .pl.pk2{opacity:1}',
'.ld-fork .pl.pk2 rect{fill:var(--bt);stroke:var(--bt)}.ld-fork .pl.pk2 text{fill:var(--dk)}',
'.ld-ring{position:relative;width:170px;height:170px}',
'.ld-ring svg{width:100%;height:100%;transform:rotate(-90deg)}',
'.ld-ring circle{fill:none;stroke-width:9;stroke-linecap:round}',
'.ld-rt{stroke:rgba(20,18,15,.14)}',
'@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .ld-a .ld-rt{stroke:rgba(230,223,210,.18)}}',
'.ld-rf{stroke:var(--teal);stroke-dasharray:100;stroke-dashoffset:100;transition:stroke-dashoffset 1.5s var(--e) .2s}',
'.ld-on .ld-rf{stroke-dashoffset:38}',
'.ld-pc{position:absolute;inset:0;display:grid;place-content:center;text-align:center}',
'.ld-pc b{font:800 2.2rem var(--display);font-variant-numeric:tabular-nums}',
'.ld-pc small{font-size:.7rem;opacity:.7;max-width:9ch;line-height:1.2}',
'.ld-ml{list-style:none;margin:0;padding:0;display:grid;gap:12px;width:100%}',
'.ld-ml li{display:flex;align-items:center;gap:12px;font-weight:600;font-size:.98rem;line-height:1.3}',
'.ld-ck{flex:none;width:28px;height:28px;border-radius:50%;border:2px solid var(--teal);display:grid;place-items:center}',
'.ld-ck svg{width:16px;height:16px}',
'.ld-ck path{fill:none;stroke:var(--teal);stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:1}',
'.ld-on .ld-ml li.d .ld-ck path{stroke-dashoffset:0;transition:stroke-dashoffset .6s var(--e) calc(.5s + var(--i)*.45s)}',
'.ld-ml li.d .ld-ck{background:rgba(11,107,99,.12)}',
'.ld-eg{font-size:.78rem;opacity:.65;margin:0}',
'.ld-end .ld-av{width:min(58vw,280px)}',
'@media (prefers-reduced-motion:reduce){.ld-r,.ld-gap img,.ld-barrier,.ld-rf,.ld-fork path,.ld-fork .pk,.ld-fork .pl,.ld-ck path{transition:none!important}.ld-r{opacity:1;transform:none}.ld-gap img{transform:none}.ld-barrier{display:none}.ld-fork path{stroke-dashoffset:0}.ld-rf{stroke-dashoffset:38}.ld-ml li.d .ld-ck path{stroke-dashoffset:0}}'
].join('');
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function t(id,label,tag,i){return '<button class="ld-t ld-r" style="--i:'+i+'" data-oc-c="'+id+'"><span class="ld-ic"><img src="'+I+'icon-'+id+'.png" alt="" width="48" height="48"></span><b>'+label+'</b><small>'+tag+'</small></button>'}
function pill(cx,label,k){return '<g class="pl'+(k?' pk2':'')+'"><rect x="'+(cx-40)+'" y="10" width="80" height="30" rx="15"/><text x="'+cx+'" y="29">'+label+'</text></g>'}
function html(){
var ck='<span class="ld-ck"><svg viewBox="0 0 16 16"><path pathLength="1" d="M3 8.5l3.2 3.2L13 4.8"/></svg></span>';
var fork='<svg class="ld-fork ld-r" viewBox="0 0 320 230" role="img" aria-label="A path that splits into four career tracks, with one track chosen">'+
'<path style="--d:0" pathLength="1" d="M160 224V142"/>'+
'<path style="--d:2" pathLength="1" d="M160 142C160 98 50 106 50 44"/>'+
'<path class="pk" style="--d:3" pathLength="1" d="M160 142C160 102 125 104 125 44"/>'+
'<path style="--d:2" pathLength="1" d="M160 142C160 102 195 104 195 44"/>'+
'<path style="--d:3" pathLength="1" d="M160 142C160 98 270 106 270 44"/>'+
pill(50,'Research')+pill(125,'NGOs',1)+pill(195,'HR')+pill(270,'Policy')+'</svg>';
return '<div class="ld" id="ld">'+
'<section class="ld-s ld-a ld-hero"><div class="ld-in"><div style="display:grid;gap:22px;justify-items:start"><p class="ld-k ld-r">For Nigerian university students</p><h1 class="ld-h ld-r" style="--i:1">Your degree is the start. Your <em>skills</em> take you further.</h1><p class="ld-p ld-r" style="--i:2">OfCourse shows you the real jobs in your field and the free skills that get you hired.</p><a class="ld-btn ld-r" style="--i:3" href="#pick">Find my path</a></div><img class="ld-av ld-r" style="--i:2" src="'+A+'avatar-think.webp" alt="A student in a graduation cap, thinking about what comes next" width="395" height="720"></div></section>'+
'<section class="ld-s ld-b"><div class="ld-in"><h2 class="ld-h2 ld-r">A degree opens the door. The first job asks for more.</h2><p class="ld-p ld-r" style="--i:1">Employers look for experience, practical skills and a clear CV. Many courses never spell out which ones.</p><div class="ld-gap ld-r" style="--i:2"><img src="'+A+'avatar-walk.webp" alt="" width="121" height="220"><div class="ld-barrier">Experience<br>Skills<br>A CV</div></div></div></section>'+
'<section class="ld-s ld-a"><div class="ld-in"><p class="ld-k ld-r">Step 1</p><h2 class="ld-h2 ld-r" style="--i:1">Start with your course.</h2><p class="ld-p ld-r" style="--i:2">Pick yours and see what is mapped for it. We add more courses every week or two.</p><div class="ld-tiles">'+t('biochem','Biochemistry','Career tracks, quiz and skills roadmap',3)+t('physio','Physiology','Career tracks, quiz and skills roadmap',4)+t('sociology','Sociology','Career tracks, quiz and skills roadmap',5)+'<a class="ld-t ld-r" style="--i:6" href="#pick"><span class="ld-ic"><img src="'+I+'icon-other.png" alt="" width="48" height="48"></span><b>All 18 courses</b><small>Not yet mapped? Tell us yours.</small></a></div></div></section>'+
'<section class="ld-s ld-b"><div class="ld-in ld-two"><div style="display:grid;gap:18px;justify-items:start"><p class="ld-k ld-r">Step 2</p><h2 class="ld-h2 ld-r" style="--i:1">See the real career tracks.</h2><p class="ld-p ld-r" style="--i:2">Every course splits into the jobs graduates actually do. Take a short quiz, then follow the track that fits you.</p><p class="ld-eg ld-r" style="--i:3">Example: Sociology</p></div>'+fork+'</div></section>'+
'<section class="ld-s ld-a"><div class="ld-in ld-two"><div style="display:grid;gap:18px;justify-items:start"><p class="ld-k ld-r">Step 3</p><h2 class="ld-h2 ld-r" style="--i:1">Build skills, one milestone at a time.</h2><p class="ld-p ld-r" style="--i:2">Each track comes with free skills in a clear order. Tick them off and watch your readiness grow.</p><ul class="ld-ml ld-r" style="--i:3"><li class="d" style="--i:0">'+ck+'Survey design and mobile data collection</li><li class="d" style="--i:1">'+ck+'Statistics software (jamovi)</li><li style="--i:2"><span class="ld-ck" style="opacity:.4"></span>Interviews and qualitative coding</li></ul><p class="ld-eg">Example: Sociology, Social research track</p></div><div style="display:grid;justify-items:center;gap:8px"><div class="ld-ring ld-r" style="--i:2" data-n="62"><svg viewBox="0 0 120 120"><circle class="ld-rt" cx="60" cy="60" r="52"/><circle class="ld-rf" cx="60" cy="60" r="52" pathLength="100"/></svg><div class="ld-pc"><b>0%</b><small>ready for this track</small></div></div><img class="ld-av ld-r" style="--i:3;width:min(44vw,210px)" src="'+A+'avatar-climb.webp" alt="" width="216" height="394"></div></div></section>'+
'<section class="ld-s ld-b ld-end"><div class="ld-in" style="justify-items:center;text-align:center"><img class="ld-av ld-r" src="'+A+'avatar-cheer.webp" alt="" width="395" height="720"><h2 class="ld-h2 ld-r" style="--i:1">Ready when you are.</h2><p class="ld-p ld-r" style="--i:2">Free to use. Build your CV in the same place.</p><a class="ld-btn ld-r" style="--i:3" href="#pick">Choose your course</a><p class="ld-p" style="margin-top:22px;font-size:.9rem">Career guides: <a style="color:inherit" href="/biochemistry/">Biochemistry</a> · <a style="color:inherit" href="/physiology/">Physiology</a> · <a style="color:inherit" href="/sociology/">Sociology</a></p></div></section></div>';
}
function tween(el){var b=el.querySelector('.ld-pc b'),n=+el.getAttribute('data-n'),s=null;function f(ts){if(!s)s=ts;var p=Math.min(1,(ts-s)/1500),e=1-Math.pow(1-p,3);b.textContent=Math.round(n*e)+'%';if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
function on(el){el.classList.add('ld-on');if(el.hasAttribute('data-n'))tween(el)}
function mount(root){
var els=root.querySelectorAll('.ld-r'),calm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!('IntersectionObserver' in window)||calm){[].forEach.call(els,function(e){e.classList.add('ld-on');var b=e.querySelector&&e.querySelector('.ld-pc b');if(b)b.textContent=e.getAttribute('data-n')+'%'});return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){on(e.target);io.unobserve(e.target)}})},{threshold:.2});
[].forEach.call(els,function(e){io.observe(e)});
}
window.OCLanding={html:html,mount:mount};
})();
