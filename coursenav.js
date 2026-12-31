/* Course map helper: asks the student's level each time the map opens, then suggests where to start. */
(function(){
'use strict';
var app=document.getElementById('app');if(!app)return;
var K='ofcourse-level-v1',asked=false,skip=false,last='',C=window.OCCourse,cid=C&&C.id,has=!cid||cid==='physio';
try{last=localStorage.getItem(K)||''}catch(e){}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function hash(){return (location.hash||'#home').slice(1)}
function root(){return app.querySelector('#x-c,#cm-v')}
function chips(r){return [].slice.call(r.querySelectorAll('[data-xl],[data-cl]'))}
var st=document.createElement('style');
st.textContent='.cn-ask>*:not(#cn-q){display:none!important}.cn-lv{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}.cn-lv .btn{min-width:76px}.cn-s{margin-top:18px}.cn-s ol{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:8px}.cn-s li button{width:100%;text-align:left;border:1px solid var(--line);background:var(--surface);color:var(--ink);border-radius:12px;padding:10px 14px;font:inherit;cursor:pointer}.cn-s li small{display:block;color:var(--muted)}';
document.head.appendChild(st);
if(cid&&cid!=='physio'){fetch('courses/'+cid+'.map.json',{method:'HEAD'}).then(function(r){has=r.ok}).catch(function(){})}
function ask(r){
  var cs=chips(r);if(!cs.length||r.querySelector('#cn-q'))return;
  r.classList.add('cn-ask');
  var b=cs.map(function(c,i){var n=c.textContent.trim();return '<button class="btn'+(n===last?' pri':'')+'" data-cn="'+i+'">'+esc(n)+'</button>'}).join('');
  var q=document.createElement('section');q.id='cn-q';q.className='panel';
  q.innerHTML='<span class="lbl">Course map</span><h1 style="margin:10px 0 0">Which level are you in?</h1><p class="lead">Pick your level and we will suggest what to start with from your course map.</p>'+(last?'<p class="mut">Last time you chose '+esc(last)+'. Still right? Tap it again, or choose a new level.</p>':'')+'<div class="cn-lv">'+b+'</div><p style="margin-top:16px"><button class="btn sm" data-cn="all">Skip, just show the map</button></p>';
  r.insertBefore(q,r.firstChild);
}
function suggest(r){
  var cs=chips(r),act=cs.filter(function(c){return c.getAttribute('aria-pressed')==='true'})[0],lv=act?act.textContent.trim():'';
  var pick=[],seen={};
  [].forEach.call(r.querySelectorAll('.rk .sk'),function(li){
    var b=li.querySelector('.ck[data-skill]');if(!b||b.getAttribute('aria-pressed')==='true')return;
    var id=b.dataset.skill;if(seen[id]||pick.length>=3)return;seen[id]=1;
    var rk=li.closest('.rk'),h=rk&&rk.querySelector('h3'),t=li.querySelector('.st');
    pick.push({id:id,t:t?t.textContent:id,c:h?h.textContent:''});
  });
  var s=document.createElement('section');s.id='cn-s';s.className='panel cn-s';
  s.innerHTML='<span class="lbl">Suggested for '+esc(lv)+'</span><h3 style="margin:4px 0 0">'+(pick.length?'Start with these':'You have finished every skill at this level')+'</h3>'+(pick.length?'<ol>'+pick.map(function(p){return '<li><button data-cn-go="'+esc(p.id)+'">'+esc(p.t)+'<small>Pairs with '+esc(p.c)+'</small></button></li>'}).join('')+'</ol>':'<p class="mut">Try another level with the buttons above.</p>');
  var ul=r.querySelector('ul.chips');if(ul)ul.after(s);else r.appendChild(s);
}
function promo(){
  if(!has||app.querySelector('#cn-p'))return;
  var hd=[].filter.call(app.querySelectorAll('h2'),function(x){return x.textContent==='Your road map'})[0];var at=hd?hd.closest('section'):app.querySelector('section.sec');if(!at)return;
  var s=document.createElement('section');s.className='sec';s.id='cn-p';
  s.innerHTML='<div class="panel"><span class="lbl">Study alongside your degree</span><h3 style="margin:4px 0 8px">Your course map</h3><p class="mut" style="margin-bottom:12px">Tell us your level and see which skills pair with the courses you are taking.</p><a class="btn pri sm" href="#courses">Open the course map</a></div>';
  at.before(s);
}
function sync(){
  var h=hash();
  if(h!=='courses'){asked=false;skip=false;if(h==='plan')promo();return}
  var r=root();if(!r)return;
  document.querySelectorAll('[data-r]').forEach(function(a){if(a.dataset.r==='courses')a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  if(!asked){ask(r);return}
  if(!skip&&!r.querySelector('#cn-s'))suggest(r);
}
document.addEventListener('click',function(e){
  var g=e.target.closest('[data-cn-go]');
  if(g){var d=app.querySelector('details[data-id="'+g.getAttribute('data-cn-go')+'"]');if(d){d.open=true;d.scrollIntoView({block:'center',behavior:'smooth'})}return}
  var t=e.target.closest('[data-cn]');if(!t)return;
  var r=root();if(!r)return;
  asked=true;
  if(t.dataset.cn==='all'){skip=true;r.classList.remove('cn-ask');var q=r.querySelector('#cn-q');if(q)q.remove();return}
  skip=false;var c=chips(r)[+t.dataset.cn];if(!c)return;
  last=c.textContent.trim();try{localStorage.setItem(K,last)}catch(x){}
  c.click();
});
new MutationObserver(sync).observe(app,{childList:true});
sync();
})();
