(function(){
'use strict';
var K='ofcourse-remind-v1',busy=false;
function get(){try{return JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){return{}}}
function put(o){try{localStorage.setItem(K,JSON.stringify(o))}catch(e){}}
function A(){return window.OCAuthGet&&window.OCAuthGet()||{}}
function esc(t){return String(t).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function course(){return window.OCCourse&&window.OCCourse.id||'biochem'}
function nextSkill(){
  try{var O=window.OC;if(!O)return '';var S=O.S(),d=S.done||{},f=null;
    if(S.target)f=O.FIELDS.filter(function(x){return x.id===S.target})[0]||null;
    var ids=f?f.core.concat(f.help):O.SKILLS.map(function(s){return s.id});
    for(var i=0;i<ids.length;i++){if(!d[ids[i]]){var s=O.SKILLS.filter(function(x){return x.id===ids[i]})[0];return s?String(s.title).slice(0,120):''}}
  }catch(e){}return ''}
async function save(on,name){
  var a=A();if(!a.sb||!a.user)return false;
  var row={user_id:a.user.id,first_name:(name||'').trim().slice(0,40)||null,opted_in:!!on,next_skill:nextSkill()||null,course:course(),updated_at:new Date().toISOString()};
  if(on)row.opted_in_at=new Date().toISOString();
  var r;try{r=await a.sb.from('email_prefs').upsert(row,{onConflict:'user_id'})}catch(e){return false}
  return !r.error}
async function touch(){
  var a=A();if(!a.sb||!a.user||busy)return;busy=true;
  try{await a.sb.from('email_prefs').update({next_skill:nextSkill()||null,course:course(),updated_at:new Date().toISOString()}).eq('user_id',a.user.id).eq('opted_in',true)}catch(e){}
  busy=false}
var CONSENT='Email me morning streak reminders. I can stop any time.';
function box(on,name,saveBtn){
  return '<div id="oc-rem" style="margin-top:14px;padding-top:14px;border-top:1px solid var(--line)"><label style="display:flex;gap:10px;align-items:flex-start;font-size:.92rem;line-height:1.45;cursor:pointer"><input type="checkbox" id="oc-rem-on" style="width:20px;height:20px;margin-top:2px;flex:none"'+(on?' checked':'')+'><span>'+CONSENT+'</span></label>'+
  '<div id="oc-rem-f" style="'+(on?'':'display:none;')+'margin-top:10px"><label class="lbl" for="oc-rem-name">First name (used in your reminders)</label><input id="oc-rem-name" class="oc-in" maxlength="40" autocomplete="given-name" placeholder="e.g. Amaka" value="'+esc(name||'')+'"></div>'+
  (saveBtn?'<div class="row" style="margin-top:10px"><button class="btn sm" type="button" data-rem="save">Save reminder settings</button><span id="oc-rem-st" class="mut" style="font-size:.85rem"></span></div>':'')+
  '<p class="mut" style="font-size:.78rem;margin-top:8px">We use your first name and progress only to write these emails. <a href="privacy.html" target="_blank" rel="noopener">Privacy Policy</a></p></div>'}
async function enhance(m){
  if(!m||m.hidden)return;
  var card=m.querySelector('.oc-card');if(!card||card.querySelector('#oc-rem'))return;
  if(card.querySelector('[data-oa="sync"]')){
    var a=A(),on=false,name='';
    try{var r=await a.sb.from('email_prefs').select('first_name,opted_in').eq('user_id',a.user.id).maybeSingle();if(r.data){on=!!r.data.opted_in;name=r.data.first_name||''}}catch(e){}
    if(card.querySelector('#oc-rem')||!card.querySelector('[data-oa="sync"]'))return;
    var wrap=document.createElement('div');wrap.innerHTML=box(on,name,true);card.appendChild(wrap.firstChild);
  }else{
    var form=card.querySelector('form[data-f="email"]');if(!form)return;
    var p=get(),row=form.querySelector('.row');if(!row)return;
    var w=document.createElement('div');w.innerHTML=box(!!p.on,p.name||'',false);row.parentNode.insertBefore(w.firstChild,row);
  }
}
function boot(){
  document.addEventListener('change',function(e){
    if(e.target&&e.target.id==='oc-rem-on'){var f=document.getElementById('oc-rem-f');if(f)f.style.display=e.target.checked?'':'none';
      if(!document.querySelector('[data-oa="sync"]')){var p=get();p.on=e.target.checked;p.synced=false;put(p)}}
  });
  document.addEventListener('input',function(e){
    if(e.target&&e.target.id==='oc-rem-name'&&!document.querySelector('[data-oa="sync"]')){var p=get();p.name=e.target.value;p.synced=false;put(p)}
  });
  document.addEventListener('click',async function(e){
    var b=e.target.closest&&e.target.closest('[data-rem="save"]');if(!b)return;
    var on=document.getElementById('oc-rem-on').checked,name=document.getElementById('oc-rem-name').value;
    var st=document.getElementById('oc-rem-st');if(st)st.textContent='Saving…';
    var ok=await save(on,name);if(st)st.textContent=ok?(on?'Saved. Reminders are on.':'Saved. Reminders are off.'):'Could not save. Try again.';
  });
  new MutationObserver(function(){enhance(document.getElementById('oc-m'))}).observe(document.body,{childList:true,subtree:true});
  setInterval(async function(){
    var a=A();if(!a.user)return;var p=get();
    if(p.on&&!p.synced){var ok=await save(true,p.name||'');if(ok){p.synced=true;put(p)}}
  },3000);
  document.addEventListener('visibilitychange',function(){if(document.hidden)touch()});
  setTimeout(touch,6000);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
