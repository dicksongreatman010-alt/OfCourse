(function(){
'use strict';
/* Certificate of Achievement: opens after a skill quiz is passed. Built in the browser, nothing is sent anywhere. */
var NKEY='ofcourse-cert-name-v1',ov=null,prevOverflow='';
var SEAL='<svg class="ct-seal" viewBox="0 0 200 270" aria-hidden="true"><defs><linearGradient id="ctgd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E9893A"/><stop offset=".5" stop-color="#FFB46E"/><stop offset="1" stop-color="#C9631A"/></linearGradient><linearGradient id="cttl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0F857B"/><stop offset="1" stop-color="#0B6B63"/></linearGradient><path id="ctring" d="M100,100 m-60,0 a60,60 0 1,1 120,0 a60,60 0 1,1 -120,0"/></defs><g><polygon points="62,150 112,150 128,262 98,246 70,262" fill="url(#cttl)" transform="rotate(8 100 150)"/><polygon points="88,150 138,150 130,262 102,246 72,262" fill="#0B1413" opacity=".92" transform="rotate(-8 100 150)"/></g><polygon points="100.00,14.00 106.28,20.25 113.45,15.06 118.68,22.21 126.58,18.21 130.61,26.09 139.04,23.37 141.80,31.79 150.55,30.42 151.96,39.17 160.81,39.19 160.83,48.04 169.58,49.45 168.21,58.20 176.63,60.96 173.91,69.39 181.79,73.42 177.79,81.32 184.94,86.55 179.75,93.72 186.00,100.00 179.75,106.28 184.94,113.45 177.79,118.68 181.79,126.58 173.91,130.61 176.63,139.04 168.21,141.80 169.58,150.55 160.83,151.96 160.81,160.81 151.96,160.83 150.55,169.58 141.80,168.21 139.04,176.63 130.61,173.91 126.58,181.79 118.68,177.79 113.45,184.94 106.28,179.75 100.00,186.00 93.72,179.75 86.55,184.94 81.32,177.79 73.42,181.79 69.39,173.91 60.96,176.63 58.20,168.21 49.45,169.58 48.04,160.83 39.19,160.81 39.17,151.96 30.42,150.55 31.79,141.80 23.37,139.04 26.09,130.61 18.21,126.58 22.21,118.68 15.06,113.45 20.25,106.28 14.00,100.00 20.25,93.72 15.06,86.55 22.21,81.32 18.21,73.42 26.09,69.39 23.37,60.96 31.79,58.20 30.42,49.45 39.17,48.04 39.19,39.19 48.04,39.17 49.45,30.42 58.20,31.79 60.96,23.37 69.39,26.09 73.42,18.21 81.32,22.21 86.55,15.06 93.72,20.25" fill="url(#ctgd)" stroke="#8F4310" stroke-width="1"/><circle cx="100" cy="100" r="70" fill="none" stroke="#FBF7EE" stroke-width="1.6"/><circle cx="100" cy="100" r="64" fill="#0B1413"/><circle cx="100" cy="100" r="62" fill="none" stroke="#FF8A3D" stroke-width=".8"/><text font-family="Outfit,sans-serif" font-size="9.5" font-weight="600" letter-spacing="3.2" fill="#FBF7EE"><textPath href="#ctring" startOffset="2%">OFCOURSE · ACHIEVEMENT · OFCOURSE ·</textPath></text><image href="/email/icon.png" x="72" y="72" width="56" height="56"/></svg>';
var CSS='.ct-ov{position:fixed;inset:0;z-index:1100;background:rgba(11,20,19,.92);overflow:auto;overscroll-behavior:contain;font-family:Outfit,"Helvetica Neue",Arial,sans-serif;color:#14120F}'+
'.ct-bar{max-width:1123px;margin:0 auto;padding:14px 12px 8px;display:flex;gap:10px;align-items:end;flex-wrap:wrap;color:#F3EEE3}'+
'.ct-bar label{display:grid;gap:4px;flex:1 1 220px;font-size:.78rem;font-weight:500}.ct-bar input{font:inherit;font-size:1rem;padding:10px 12px;border-radius:10px;border:1.5px solid #9fb8b2;background:#fff;color:#14120F;width:100%}'+
'.ct-bar button{font:inherit;font-weight:600;padding:11px 16px;border-radius:10px;border:0;cursor:pointer;background:#FF8A3D;color:#14120F}.ct-bar .sec{background:#E6DFD2}'+
'.ct-bar button:focus-visible,.ct-bar input:focus-visible{outline:3px solid #4FC3B5;outline-offset:2px}'+
'.ct-note{max-width:1123px;margin:0 auto;padding:0 12px 10px;font-size:.78rem;color:#B9CCC7}'+
'.ct-stage{display:grid;justify-content:center;padding:0 0 30px}'+
'.ct-sheet{--paper:#FBF7EE;--ink:#14120F;--teal:#0B6B63;--deep:#0B1413;--gold:#B4551A;--mute:#4A4F4C;--serif:"Cormorant Garamond",Georgia,"Times New Roman",serif;--sans:Outfit,"Helvetica Neue",Arial,sans-serif;--hand:"Pinyon Script","Snell Roundhand",cursive;position:relative;width:297mm;height:210mm;background:var(--paper);overflow:hidden;box-shadow:0 12px 40px rgba(0,0,0,.4);-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box;text-align:center}'+
'.ct-sheet *{box-sizing:border-box;margin:0;padding:0}'+
'.ct-frame{position:absolute;inset:8mm;border:1.4mm solid var(--teal);outline:.35mm solid var(--teal);outline-offset:1.6mm}.ct-frame::before{content:"";position:absolute;inset:1.6mm;border:.35mm solid var(--gold)}'+
'.ct-c{position:absolute;width:12mm;height:12mm;border:0 solid var(--gold)}.ct-c.a{top:4.4mm;left:4.4mm;border-top-width:.9mm;border-left-width:.9mm}.ct-c.b{top:4.4mm;right:4.4mm;border-top-width:.9mm;border-right-width:.9mm}.ct-c.c{bottom:4.4mm;left:4.4mm;border-bottom-width:.9mm;border-left-width:.9mm}.ct-c.d{bottom:4.4mm;right:4.4mm;border-bottom-width:.9mm;border-right-width:.9mm}'+
'.ct-mount{position:absolute;left:9.6mm;right:9.6mm;bottom:9.6mm;height:44mm;opacity:.07;background:var(--teal);clip-path:polygon(0 100%,0 70%,14% 40%,24% 58%,38% 18%,52% 52%,64% 30%,78% 62%,90% 36%,100% 64%,100% 100%)}'+
'.ct-body{position:absolute;inset:16mm 22mm 14mm;display:flex;flex-direction:column;align-items:center}'+
'.ct-logo{height:11mm;width:auto;display:block}.ct-kick{margin-top:5mm;font:500 3mm var(--sans);letter-spacing:.42em;text-transform:uppercase;color:var(--gold)}'+
'.ct-award{margin-top:3mm;font:700 21mm/1.02 var(--serif);color:var(--deep)}.ct-pres{margin-top:6mm;font:italic 500 5.6mm var(--serif);color:var(--mute)}'+
'.ct-name{margin-top:2mm;font:italic 600 18mm/1.1 var(--serif);color:var(--teal);padding:0 10mm 1.5mm;border-bottom:.35mm solid var(--gold);min-width:150mm;max-width:240mm;overflow-wrap:anywhere}'+
'.ct-cite{margin-top:6mm;max-width:178mm;font:400 4.5mm/1.55 var(--sans);color:var(--ink)}'+
'.ct-foot{margin-top:auto;width:100%;display:grid;grid-template-columns:1fr 46mm 1fr;align-items:end;gap:6mm}'+
'.ct-sig{display:grid;justify-items:center;padding-bottom:6mm}.ct-v{font:600 4.4mm var(--sans);color:var(--deep);min-height:9mm;display:flex;align-items:flex-end}.ct-v.h{font:400 8.6mm/1 var(--hand);white-space:nowrap}'+
'.ct-ln{display:block;width:62mm;border-top:.35mm solid var(--deep);margin-top:1mm}.ct-l{margin-top:1.6mm;font:500 2.9mm var(--sans);letter-spacing:.2em;text-transform:uppercase;color:var(--mute)}'+
'.ct-sealwrap{display:flex;justify-content:center;margin-bottom:-2mm}.ct-seal{width:44mm;height:auto;display:block}'+
'.ct-fine{margin-top:3mm;position:relative;font:400 2.5mm var(--sans);color:var(--mute)}'+
'@media print{@page{size:A4 landscape;margin:0}html,body{background:#fff!important}body>*:not(.ct-ov){display:none!important}.ct-ov{position:static!important;background:none!important;overflow:visible!important}.ct-bar,.ct-note{display:none!important}.ct-stage{display:block!important;zoom:1!important;padding:0!important}.ct-sheet{box-shadow:none!important}}';
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function fonts(){if(document.getElementById('ct-fonts'))return;var l=document.createElement('link');l.id='ct-fonts';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Outfit:wght@400;500;600&family=Pinyon+Script&display=swap';document.head.appendChild(l)}
function savedName(){try{var n=localStorage.getItem(NKEY);if(n)return n}catch(e){}
  try{var u=window.OCAuthGet&&window.OCAuthGet().user,m=u&&u.user_metadata||{};return String(m.full_name||m.name||'').trim()}catch(e){return ''}}
function hash(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))%10000;return('000'+h).slice(-4)}
function fit(){if(!ov)return;var w=document.documentElement.clientWidth-24;ov.querySelector('.ct-stage').style.zoom=Math.min(1,w/1123)}
function sheet(o,name){
  var d=new Date(o.date),date='';try{date=d.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}catch(e){}
  var no='OC-'+d.getFullYear()+'-'+hash((o.skill||'')+(name||'')+d.getTime());
  return '<section class="ct-sheet"><div class="ct-frame"><i class="ct-c a"></i><i class="ct-c b"></i><i class="ct-c c"></i><i class="ct-c d"></i></div><div class="ct-mount"></div><div class="ct-body">'+
  '<img class="ct-logo" alt="OfCourse" src="/email/logo-dark.png"><p class="ct-kick">Awarded by OfCourse</p><h1 class="ct-award">Certificate of Achievement</h1><p class="ct-pres">is proudly presented to</p>'+
  '<p class="ct-name">'+esc(name||'Your name')+'</p>'+
  '<p class="ct-cite">For passing the '+esc(o.skill)+' quiz in the '+esc(o.course)+' course on OfCourse, with a score of '+esc(o.score)+' out of 10.</p>'+
  '<div class="ct-foot"><div class="ct-sig"><p class="ct-v">'+esc(date)+'</p><span class="ct-ln"></span><p class="ct-l">Date</p></div><div class="ct-sealwrap">'+SEAL+'</div><div class="ct-sig"><p class="ct-v h">The OfCourse Team</p><span class="ct-ln"></span><p class="ct-l">OfCourse</p></div></div>'+
  '<p class="ct-fine">This certificate recognises achievement within the OfCourse programme and is not an academic qualification. Certificate no. '+no+'</p></div></section>';
}
function close(){if(!ov)return;ov.remove();ov=null;document.body.style.overflow=prevOverflow;window.removeEventListener('resize',fit);document.removeEventListener('keydown',key,true)}
function key(e){if(e.key==='Escape'){e.stopPropagation();close()}}
function open(o){
  close();fonts();
  if(!document.getElementById('ct-css')){var s=document.createElement('style');s.id='ct-css';s.textContent=CSS;document.head.appendChild(s)}
  ov=document.createElement('div');ov.className='ct-ov';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Your certificate');
  var name=savedName();
  ov.innerHTML='<div class="ct-bar"><label for="ct-name">Name on certificate<input id="ct-name" maxlength="60" autocomplete="name" placeholder="Your full name" value="'+esc(name)+'"></label><button type="button" id="ct-print">Print or save as PDF</button><button type="button" class="sec" id="ct-x">Close</button></div><p class="ct-note">Type your name as you want it to appear. To keep a copy, choose Print, then Save as PDF and set the paper to A4 landscape.</p><div class="ct-stage">'+sheet(o,name)+'</div>';
  prevOverflow=document.body.style.overflow;document.body.style.overflow='hidden';document.body.appendChild(ov);
  var inp=ov.querySelector('#ct-name');
  inp.addEventListener('input',function(){var v=inp.value.trim();try{localStorage.setItem(NKEY,v)}catch(e){}ov.querySelector('.ct-stage').innerHTML=sheet(o,v)});
  ov.querySelector('#ct-x').addEventListener('click',close);
  ov.querySelector('#ct-print').addEventListener('click',function(){
    if(!inp.value.trim()){inp.focus();return}
    var go=function(){window.print()};(document.fonts&&document.fonts.ready?document.fonts.ready.then(go,go):go())});
  document.addEventListener('keydown',key,true);window.addEventListener('resize',fit);fit();
  (name?ov.querySelector('#ct-print'):inp).focus();
}
window.OCCert={open:open,close:close};
})();
