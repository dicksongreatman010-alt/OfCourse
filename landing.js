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
'@media (prefers-reduced-motion:reduce){.ld-r,.ld-gap img,.ld-barrier,.ld-rf,.ld-fork path,.ld-fork .pk,.ld-fork .pl,.ld-ck path{transition:none!important}.ld-r{opacity:1;transform:none}.ld-gap img{transform:none}.ld-barrier{display:none}.ld-fork path{stroke-dashoffset:0}.ld-rf{stroke-dashoffset:38}.ld-ml li.d .ld-ck path{stroke-dashoffset:0}}',
'.ld{--pop:cubic-bezier(.34,1.56,.64,1)}',
'.ld-hero{position:relative}.ld-hero .ld-in{position:relative;z-index:1}',
'.ld-deco{position:absolute;inset:0;pointer-events:none;overflow:hidden}',
'.ld-deco i{position:absolute;display:block;will-change:transform;animation:ldfloat var(--t,7s) ease-in-out var(--dl,0s) infinite alternate}',
'.ld-deco i:nth-child(1){left:4%;top:4%;width:16px;height:16px;border-radius:50%;background:var(--or);opacity:.7;--t:6s}',
'.ld-deco i:nth-child(2){right:9%;top:10%;width:34px;height:34px;border:3px solid var(--teal);border-radius:50%;opacity:.45;--t:8s;--dl:-2s}',
'.ld-deco i:nth-child(3){left:44%;top:6%;width:12px;height:12px;background:var(--teal);border-radius:3px;transform:rotate(20deg);opacity:.5;--t:5s;--dl:-1s}',
'.ld-deco i:nth-child(4){right:4%;bottom:20%;width:22px;height:22px;border-radius:50%;background:var(--or);opacity:.45;--t:9s;--dl:-3s}',
'.ld-deco i:nth-child(5){left:3%;bottom:12%;width:44px;height:44px;border:3px dashed var(--or);border-radius:50%;opacity:.4;--t:10s;--dl:-4s}',
'.ld-deco i:nth-child(6){left:55%;bottom:8%;width:14px;height:14px;background:var(--teal);border-radius:50%;opacity:.4;--t:7s;--dl:-2.5s}',
'@keyframes ldfloat{from{translate:0 0;rotate:0deg}to{translate:10px -22px;rotate:25deg}}',
'.ld-w{display:inline-block;opacity:0}',
'.ld-on .ld-w{animation:ldword .8s var(--pop) calc(.15s + var(--w)*65ms) both}',
'@keyframes ldword{from{opacity:0;transform:translateY(.7em) rotate(5deg) scale(.9)}to{opacity:1;transform:none}}',
'.ld-h em{background:linear-gradient(var(--or),var(--or)) 0 100%/0 40% no-repeat;transition:background-size .9s var(--e) .9s}',
'.ld-on em{background-size:100% 40%}',
'.ld-btn{position:relative;overflow:hidden}',
'.ld-btn:after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.4) 50%,transparent 65%);transform:translateX(-130%);animation:ldshine 4s ease-in-out 1.8s infinite;pointer-events:none}',
'@keyframes ldshine{0%,55%{transform:translateX(-130%)}100%{transform:translateX(130%)}}',
'.ld-hero .ld-btn.ld-on{animation:ldbtn 2.4s ease-in-out 2s infinite}',
'@keyframes ldbtn{0%,100%{box-shadow:0 14px 30px -14px rgba(11,107,99,.8),0 0 0 0 rgba(11,107,99,.35)}50%{box-shadow:0 14px 30px -14px rgba(11,107,99,.8),0 0 0 12px rgba(11,107,99,0)}}',
'.ld-hero .ld-av.ld-on{animation:ldbob 4.5s ease-in-out 1.2s infinite alternate}',
'@keyframes ldbob{from{translate:0 0;rotate:-1.5deg}to{translate:0 -14px;rotate:2deg}}',
'.ld-gap{position:relative}.ld-gap.ld-on img{animation:ldstep .55s ease-in-out 1.4s 3 alternate}',
'@keyframes ldstep{to{translate:0 -10px}}',
'.ld-barrier{transition:transform .9s var(--pop) 1.5s,opacity .9s var(--e) 1.5s,rotate .9s var(--e) 1.5s}.ld-gap.ld-on .ld-barrier{rotate:-6deg}',
'.ld-sp{position:absolute;left:190px;bottom:70px;width:10px;height:10px;border-radius:50%;background:var(--or);opacity:0}',
'.ld-sp:nth-of-type(odd){background:var(--bt);width:8px;height:8px}',
'.ld-gap.ld-on .ld-sp{animation:ldspark .95s ease-out 1.55s both}',
'@keyframes ldspark{0%{opacity:1;transform:translate(0,0) scale(1)}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.2)}}',
'.ld-t.ld-r{transform:translateY(30px) scale(.88);transition:opacity .6s var(--e) calc(var(--i)*90ms),transform .8s var(--pop) calc(var(--i)*90ms),border-color .3s,box-shadow .45s var(--e)}',
'.ld-t.ld-on{transform:none}.ld-t.ld-done{transition-delay:0s!important}',
'.ld-t:hover .ld-ic img,.ld-t:focus-visible .ld-ic img{animation:ldwig .6s ease}',
'@keyframes ldwig{25%{transform:rotate(-12deg) scale(1.1)}60%{transform:rotate(9deg) scale(1.1)}100%{transform:none}}',
'.ld-ic{transition:transform .4s var(--pop)}.ld-t:hover .ld-ic{transform:scale(1.08)}',
'.ld-fork.ld-on .pl.pk2{transform-box:fill-box;transform-origin:center;animation:ldpulse 1.8s ease-in-out 2.6s infinite}',
'@keyframes ldpulse{50%{transform:scale(1.12)}}',
'.ld-on .ld-ml li.d .ld-ck{animation:ldck .55s var(--pop) calc(.45s + var(--i)*.45s) both}',
'@keyframes ldck{from{transform:scale(.4)}to{transform:none}}',
'.ld-ring.ld-on{animation:ldglow 2.2s ease-out 1.8s 2}',
'@keyframes ldglow{0%{filter:drop-shadow(0 0 0 rgba(11,107,99,0))}40%{filter:drop-shadow(0 0 16px rgba(11,107,99,.55))}100%{filter:drop-shadow(0 0 0 rgba(11,107,99,0))}}',
'.ld-end{position:relative}.ld-end .ld-in{position:relative;z-index:1}',
'.ld-conf{position:absolute;inset:0;pointer-events:none;overflow:hidden}',
'.ld-conf i{position:absolute;left:var(--x);top:-14px;width:9px;height:14px;border-radius:2px;background:var(--c);opacity:0}',
'.ld-fire .ld-conf i{animation:ldconf 2.6s ease-in var(--d) both}',
'@keyframes ldconf{0%{opacity:1;transform:translate(0,0) rotate(0)}100%{opacity:0;transform:translate(var(--dx),520px) rotate(var(--r))}}',
'.ld-fire .ld-end-av,.ld-end.ld-fire img.ld-av{animation:ldjump .8s var(--pop) .15s 2}',
'@keyframes ldjump{40%{translate:0 -26px}}',
'.ld-lite *,.ld-lite *:before,.ld-lite *:after{animation:none!important}.ld-lite .ld-deco,.ld-lite .ld-conf,.ld-lite .ld-sp{display:none}.ld-lite .ld-w{opacity:1}',
'@media (prefers-reduced-motion:reduce){.ld *,.ld *:before,.ld *:after{animation:none!important}.ld-deco,.ld-conf,.ld-sp{display:none}.ld-w{opacity:1!important}.ld-h em{background-size:100% 40%;transition:none}.ld-t.ld-r{transform:none}}',
'.ld-hc{display:grid;gap:18px;justify-items:start;width:100%}',
'.ld-sb{width:100%;max-width:540px;position:relative;display:grid;gap:8px}',
'.ld-sl{font:700 .9rem var(--body);letter-spacing:.01em}',
'.ld-sw{display:flex;gap:8px;align-items:stretch}',
'.ld-si{flex:1;min-width:0;min-height:56px;padding:0 16px;border-radius:16px;border:2px solid rgba(20,18,15,.2);background:#fff;color:#14120F;font:600 1rem var(--body);box-shadow:0 10px 24px -16px rgba(20,18,15,.5);transition:border-color .25s,box-shadow .25s}',
'.ld-si:focus{outline:none;border-color:var(--teal);box-shadow:0 0 0 4px rgba(11,107,99,.18),0 10px 24px -16px rgba(20,18,15,.5)}',
'.ld-go{flex:none;min-height:56px;padding:0 18px;border:0;border-radius:16px;background:var(--or);color:#14120F;font:800 .95rem var(--body);cursor:pointer;box-shadow:0 12px 24px -14px rgba(255,138,61,.9);transition:transform .3s var(--pop),filter .2s}',
'.ld-go:hover{filter:brightness(1.05)}.ld-go:active{transform:scale(.96)}',
'.ld-sh{margin:0;font-size:.82rem;opacity:.7}',
'.ld-sr{position:absolute;left:0;right:0;top:calc(100% - 28px);z-index:8;margin:0;padding:6px;list-style:none;background:#fff;color:#14120F;border:1px solid rgba(20,18,15,.14);border-radius:16px;box-shadow:0 24px 40px -18px rgba(20,18,15,.55);max-height:280px;overflow:auto;animation:ldpopin .25s var(--pop)}',
'.ld-sr[hidden]{display:none}',
'@keyframes ldpopin{from{opacity:0;transform:translateY(-6px) scale(.98)}}',
'.ld-sr button{display:flex;align-items:center;gap:10px;width:100%;min-height:48px;padding:6px 10px;border:0;border-radius:12px;background:transparent;color:inherit;font:600 .98rem var(--body);text-align:left;cursor:pointer}',
'.ld-sr button:hover,.ld-sr button[aria-selected=true]{background:#E3F1EE}',
'.ld-sr img{width:30px;height:30px;border-radius:8px;background:#E6DFD2;padding:3px;flex:none}',
'.ld-sr b{flex:1;font-weight:700}.ld-sr em{font:700 .68rem var(--body);font-style:normal;letter-spacing:.08em;text-transform:uppercase;padding:3px 8px;border-radius:99px;background:#E6DFD2;color:#14120F}.ld-sr em.ok{background:#0B6B63;color:#fff}',
'.ld-tr{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px}',
'.ld-tr li{display:inline-flex;align-items:center;gap:6px;font:600 .8rem var(--body);padding:6px 11px;border-radius:99px;border:1.5px solid rgba(20,18,15,.16);background:rgba(255,255,255,.5)}',
'.ld-tr li:before{content:"";width:7px;height:7px;border-radius:50%;background:var(--teal)}',
'@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .ld-a .ld-tr li{background:rgba(255,255,255,.06);border-color:rgba(230,223,210,.22)}}',
':root[data-theme=dark] .ld-a .ld-tr li{background:rgba(255,255,255,.06);border-color:rgba(230,223,210,.22)}',
'.ld-hero .ld-av{width:min(46vw,210px)}',
'@media (min-width:760px){.ld-hero .ld-av{width:min(100%,320px)}}',
'.ld-steps{display:grid;gap:14px;width:100%;grid-template-columns:1fr}',
'@media (min-width:760px){.ld-steps{grid-template-columns:repeat(3,1fr)}}',
'.ld-stp{display:grid;gap:8px;padding:20px;border-radius:22px;border:1.5px solid rgba(20,18,15,.16);position:relative}',
'.ld-stp i{font:800 .8rem var(--body);font-style:normal;width:34px;height:34px;border-radius:12px;display:grid;place-items:center;background:var(--teal);color:#fff}',
'.ld-stp b{font:800 1.15rem var(--display)}.ld-stp p{margin:0;font-size:.95rem;line-height:1.5;opacity:.82}',
'@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .ld-a .ld-stp{border-color:rgba(230,223,210,.2)}}',
':root[data-theme=dark] .ld-a .ld-stp{border-color:rgba(230,223,210,.2)}',
'.ld-gap{height:190px}.ld-gap img{height:180px}.ld-barrier{height:120px}',
'.ld-pv .ld-two{align-items:center}',
'.ld-tabs{display:grid;gap:8px;width:100%;max-width:420px}',
'.ld-tab{display:flex;align-items:center;gap:12px;text-align:left;padding:12px 14px;border-radius:16px;border:1.5px solid rgba(230,223,210,.2);background:transparent;color:inherit;font:700 .98rem var(--body);cursor:pointer;transition:background .3s,border-color .3s,transform .3s var(--pop)}',
'.ld-tab small{display:block;font-weight:500;font-size:.8rem;opacity:.7;margin-top:2px}',
'.ld-tab span{flex:none;width:30px;height:30px;border-radius:10px;display:grid;place-items:center;background:rgba(79,195,181,.18);color:var(--bt);font-weight:800}',
'.ld-tab[aria-selected=true]{background:rgba(79,195,181,.14);border-color:var(--bt);transform:translateX(4px)}',
'.ld-phone{position:relative;width:min(70vw,268px);aspect-ratio:9/18.2;border-radius:38px;border:9px solid #1d2b29;background:#E6DFD2;box-shadow:0 40px 60px -28px rgba(0,0,0,.8),0 0 0 2px #2a3d3a;overflow:hidden;justify-self:center;color:#14120F}',
'.ld-phone:before{content:"";position:absolute;left:50%;top:6px;transform:translateX(-50%);width:70px;height:16px;border-radius:99px;background:#1d2b29;z-index:3}',
'.ld-pg{position:absolute;inset:0;padding:34px 12px 12px;opacity:0;transform:translateX(22px);transition:opacity .5s var(--e),transform .6s var(--e);pointer-events:none;display:grid;gap:8px;align-content:start}',
'.ld-pg.on{opacity:1;transform:none}',
'.ld-pg h4{margin:0 0 2px;font:800 .95rem var(--display)}.ld-pg h4 small{display:block;font:600 .62rem var(--body);opacity:.6;letter-spacing:.08em;text-transform:uppercase;margin-top:2px}',
'.ld-fc{background:#fff;border-radius:14px;padding:9px 10px;border:1px solid rgba(20,18,15,.1);display:grid;gap:3px}.ld-fc b{font:800 .74rem var(--display)}.ld-fc span{font-size:.6rem;opacity:.7;line-height:1.3}',
'.ld-fc i{font:700 .56rem var(--body);font-style:normal;color:#0B6B63}',
'.ld-sk{display:flex;align-items:center;gap:8px;background:#fff;border-radius:12px;padding:9px 10px;border:1px solid rgba(20,18,15,.1);font:700 .7rem/1.25 var(--body)}',
'.ld-sk em{margin-left:auto;font:600 .58rem var(--body);font-style:normal;opacity:.6;white-space:nowrap}',
'.ld-sk u{flex:none;width:18px;height:18px;border-radius:50%;border:2px solid #0B6B63;display:grid;place-items:center;text-decoration:none;font-size:.6rem;color:#fff}.ld-sk.d u{background:#0B6B63}',
'.ld-pr{display:grid;justify-items:center;gap:8px;margin-top:6px}.ld-pr svg{width:112px;height:112px;transform:rotate(-90deg)}.ld-pr circle{fill:none;stroke-width:10;stroke-linecap:round}',
'.ld-pr .t{stroke:rgba(20,18,15,.12)}.ld-pr .f{stroke:#0B6B63;stroke-dasharray:100;stroke-dashoffset:100;transition:stroke-dashoffset 1.2s var(--e) .3s}.ld-pg.on .f{stroke-dashoffset:38}',
'.ld-pn{position:absolute;left:0;right:0;top:42px;text-align:center;font:800 1.5rem var(--display)}',
'.ld-ch{display:flex;gap:6px;justify-content:center;flex-wrap:wrap}.ld-ch span{font:700 .6rem var(--body);padding:5px 9px;border-radius:99px;background:#fff;border:1px solid rgba(20,18,15,.12)}',
'.ld-gd{display:grid;gap:12px;width:100%;grid-template-columns:1fr}',
'@media (min-width:640px){.ld-gd{grid-template-columns:repeat(2,1fr)}}@media (min-width:980px){.ld-gd{grid-template-columns:repeat(4,1fr)}}',
'.ld-g{display:grid;gap:6px;padding:18px;border-radius:20px;border:1.5px solid rgba(230,223,210,.2);color:inherit;text-decoration:none;transition:transform .4s var(--pop),border-color .3s,background .3s}',
'.ld-g:hover,.ld-g:focus-visible{transform:translateY(-4px);border-color:var(--bt);background:rgba(79,195,181,.08)}',
'.ld-g small{font:700 .68rem var(--body);letter-spacing:.1em;text-transform:uppercase;color:var(--or)}.ld-g b{font:800 1.05rem/1.25 var(--display)}.ld-g span{font-size:.88rem;opacity:.75;line-height:1.45}',
'.ld-faq{display:grid;gap:10px;width:100%;max-width:760px}',
'.ld-faq details{border-radius:16px;border:1.5px solid rgba(20,18,15,.16);padding:0;overflow:hidden;transition:border-color .3s,background .3s}',
'.ld-faq details[open]{border-color:var(--teal);background:rgba(11,107,99,.06)}',
'.ld-faq summary{cursor:pointer;list-style:none;padding:16px 50px 16px 18px;font:700 1rem/1.3 var(--body);position:relative}.ld-faq summary::-webkit-details-marker{display:none}',
'.ld-faq summary:after{content:"+";position:absolute;right:16px;top:50%;translate:0 -50%;width:26px;height:26px;border-radius:50%;background:var(--teal);color:#fff;text-align:center;line-height:26px;transition:transform .35s var(--pop)}',
'.ld-faq details[open] summary:after{transform:rotate(45deg)}',
'.ld-faq p{margin:0;padding:0 18px 18px;font-size:.96rem;line-height:1.55;opacity:.85}',
'@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .ld-a .ld-faq details{border-color:rgba(230,223,210,.2)}}',
':root[data-theme=dark] .ld-a .ld-faq details{border-color:rgba(230,223,210,.2)}',
'.ld-btn2{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 24px;border-radius:999px;border:2px solid currentColor;background:transparent;color:inherit;font:700 1rem var(--body);cursor:pointer;text-decoration:none;transition:transform .3s var(--pop),background .3s}',
'.ld-btn2:hover{background:rgba(255,255,255,.08)}.ld-btn2:active{transform:scale(.97)}',
'.ld-bs{display:flex;flex-wrap:wrap;gap:12px;justify-content:center}',
'@media (prefers-reduced-motion:reduce){.ld-pg{transition:none}.ld-sr{animation:none}}',
].join('');
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function t(id,label,tag,i){return '<button class="ld-t ld-r" style="--i:'+i+'" data-oc-c="'+id+'"><span class="ld-ic"><img src="'+I+'icon-'+id+'.png" alt="" width="48" height="48"></span><b>'+label+'</b><small>'+tag+'</small></button>'}
function pill(cx,label,k){return '<g class="pl'+(k?' pk2':'')+'"><rect x="'+(cx-40)+'" y="10" width="80" height="30" rx="15"/><text x="'+cx+'" y="29">'+label+'</text></g>'}
var SPK='<i class="ld-sp" style="--dx:60px;--dy:-70px"></i><i class="ld-sp" style="--dx:-30px;--dy:-90px"></i><i class="ld-sp" style="--dx:90px;--dy:-30px"></i><i class="ld-sp" style="--dx:20px;--dy:-110px"></i><i class="ld-sp" style="--dx:-60px;--dy:-40px"></i><i class="ld-sp" style="--dx:110px;--dy:-80px"></i><i class="ld-sp" style="--dx:40px;--dy:-20px"></i><i class="ld-sp" style="--dx:-20px;--dy:-60px"></i>';
var CRS=[['med', 'Medicine and Surgery'], ['nurs', 'Nursing'], ['pharm', 'Pharmacy'], ['mls', 'Medical Laboratory Science'], ['ph', 'Public Health'], ['biochem', 'Biochemistry'], ['physio', 'Physiology'], ['micro', 'Microbiology'], ['chem', 'Chemistry'], ['phys', 'Physics'], ['cs', 'Computer Science'], ['eng', 'Engineering'], ['acc', 'Accounting'], ['econ', 'Economics'], ['biz', 'Business Administration'], ['law', 'Law'], ['sociology', 'Sociology'], ['mass', 'Mass Communication']];
function html(){
var gp='/guides/';
var rows=[['pre','SIWES','SIWES guide for Nigerian students','How long it lasts, how to get a placement and fill the logbook.','siwes-guide-for-nigerian-students'],['cv','CV','CV for fresh graduates in Nigeria','What goes on it when you have no work experience.','cv-for-fresh-graduates-in-nigeria'],['iv','Interviews','Interview questions for fresh graduates','How to answer the ones that come up every time.','job-interview-questions-for-fresh-graduates-nigeria'],['ny','NYSC','NYSC and your career','Use camp, SAED and your placement on purpose.','nysc-service-year-career-guide']];
var guides=rows.map(function(r,n){return '<a class="ld-g ld-r" style="--i:'+(n+1)+'" href="'+gp+r[4]+'/"><small>'+r[1]+'</small><b>'+r[2]+'</b><span>'+r[3]+'</span></a>'}).join('');
var faq=[['Is OfCourse really free?','Yes. The guides, roadmaps, quizzes and CV builder are free to use. You do not need a card.'],['Which courses are ready?','Biochemistry, Physiology and Sociology are fully mapped, and you can pick from 18 courses. If yours is not ready, tell us and we will email you when it is.'],['Do I need an account?','No. Your progress is saved on your phone. A free account (email code or Google) lets you keep it on every device.'],['Does it work offline?','Yes. Install it from your browser menu and it keeps working on weak data after the first load.'],['Is my data safe?','Your progress stays in your browser unless you sign in. Read the privacy policy for what is stored and how to delete it.'],['Where do the facts come from?','From real adverts, regulator pages and university sources, and the guides show the month they were checked. Rules change, so always confirm with the employer or council.']].map(function(f){return '<details class="ld-r"><summary>'+f[0]+'</summary><p>'+f[1]+(f[0]==='Is my data safe?'?' <a href="/privacy.html" style="color:inherit">Privacy policy</a>':'')+'</p></details>'}).join('');
var steps=[['1','Pick your course','Search for it above. Biochemistry, Physiology and Sociology are fully mapped.'],['2','Take the 2-minute quiz','See which career tracks fit you, with the real jobs and employers in each.'],['3','Build skills and your CV','Follow free skills in order, tick them off and watch your readiness grow.']].map(function(x,n){return '<div class="ld-stp ld-r" style="--i:'+n+'"><i>'+x[0]+'</i><b>'+x[1]+'</b><p>'+x[2]+'</p></div>'}).join('');
return '<div class="ld" id="ld">'+
'<section class="ld-s ld-a ld-hero"><div class="ld-deco" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="ld-in"><div class="ld-hc"><p class="ld-k ld-r">For Nigerian university students</p><h1 class="ld-h ld-r" style="--i:1">Your degree is the start. Your <em>skills</em> take you further.</h1><p class="ld-p ld-r" style="--i:2">See the real jobs in your field, take a 2-minute quiz to find the one that fits, and start the free skills that get you hired.</p>'+
'<div class="ld-sb ld-r" style="--i:3"><label class="ld-sl" for="oc-o">Start here: what do you study?</label><div class="ld-sw"><input id="oc-o" class="ld-si" type="text" role="combobox" aria-expanded="false" aria-controls="ld-sr" aria-autocomplete="list" autocomplete="off" autocapitalize="words" maxlength="60" placeholder="Type your course"><button class="ld-go" type="button" id="ld-go">Take the quiz</button></div><ul class="ld-sr" id="ld-sr" role="listbox" hidden></ul><p class="ld-sh">2 minutes. Free. No account needed.</p></div>'+
'<ul class="ld-tr ld-r" style="--i:4"><li>100+ students already waiting</li><li>Free</li><li>No card</li><li>Works offline</li><li>Saved on your phone</li></ul></div><img class="ld-av ld-r" style="--i:2" src="'+A+'avatar-think.webp" alt="A student in a graduation cap, thinking about what comes next" width="395" height="720"></div></section>'+
'<section class="ld-s ld-b"><div class="ld-in"><h2 class="ld-h2 ld-r">A degree opens the door. The first job asks for more.</h2><p class="ld-p ld-r" style="--i:1">Employers look for experience, practical skills and a clear CV. Many courses never spell out which ones.</p><div class="ld-gap ld-r" style="--i:2"><img src="'+A+'avatar-walk.webp" alt="" width="121" height="220"><div class="ld-barrier">Experience<br>Skills<br>A CV</div>'+SPK+'</div></div></section>'+
'<section class="ld-s ld-a"><div class="ld-in"><p class="ld-k ld-r">How it works</p><h2 class="ld-h2 ld-r" style="--i:1">Three steps from confused to ready.</h2><div class="ld-steps">'+steps+'</div></div></section>'+
'<section class="ld-s ld-b ld-pv"><div class="ld-in ld-two"><div style="display:grid;gap:18px;justify-items:start;width:100%"><p class="ld-k ld-r">See it first</p><h2 class="ld-h2 ld-r" style="--i:1">Everything you need, on your phone.</h2><p class="ld-p ld-r" style="--i:2">Tap a tab to preview the app. These are examples from the real content.</p><div class="ld-tabs ld-r" style="--i:3" role="tablist"><button class="ld-tab" role="tab" aria-selected="true" data-pv="0"><span>1</span><div>Career fields<small>Roles, employers and rules</small></div></button><button class="ld-tab" role="tab" aria-selected="false" data-pv="1"><span>2</span><div>Skills roadmap<small>Free lessons in order</small></div></button><button class="ld-tab" role="tab" aria-selected="false" data-pv="2"><span>3</span><div>Your progress<small>Readiness and streaks</small></div></button></div></div>'+
'<div class="ld-phone ld-r" style="--i:2" aria-hidden="true">'+
'<div class="ld-pg on"><h4>Career fields<small>Example: Biochemistry</small></h4><div class="ld-fc"><b>Clinical and diagnostic biochemistry</b><span>Hospital and private laboratories</span><i>Chemical pathology analyst</i></div><div class="ld-fc"><b>Pharma and drug discovery</b><span>Manufacturers and research institutes</span><i>QC analyst · Research associate</i></div><div class="ld-fc"><b>Biotech and molecular biology</b><span>Genomics centres and research units</span><i>Molecular lab technician</i></div><div class="ld-fc"><b>Bioinformatics and data</b><span>Public-health labs and remote teams</span><i>Bioinformatics assistant</i></div></div>'+
'<div class="ld-pg"><h4>Skills roadmap<small>Example: Physiology</small></h4><div class="ld-sk d"><u>&#10003;</u>Spreadsheets for lab data<em>8 h</em></div><div class="ld-sk d"><u>&#10003;</u>Vital signs and BP technique<em>4 h</em></div><div class="ld-sk"><u></u>ECG basics<em>10 h</em></div><div class="ld-sk"><u></u>Spirometry basics<em>6 h</em></div><div class="ld-sk"><u></u>Biostatistics essentials<em>10 h</em></div></div>'+
'<div class="ld-pg"><h4>Your progress<small>Example</small></h4><div class="ld-pr"><svg viewBox="0 0 120 120"><circle class="t" cx="60" cy="60" r="52"/><circle class="f" cx="60" cy="60" r="52" pathLength="100"/></svg><div class="ld-pn">62%</div><b style="font:700 .72rem var(--body)">ready for this track</b></div><div class="ld-ch"><span>5-day streak</span><span>3 of 8 skills</span></div><div class="ld-sk d"><u>&#10003;</u>Lesson quiz passed<em>8/10</em></div></div></div></div></section>'+
'<section class="ld-s ld-a"><div class="ld-in"><p class="ld-k ld-r">Courses</p><h2 class="ld-h2 ld-r" style="--i:1">Start with your course.</h2><p class="ld-p ld-r" style="--i:2">Pick yours and see what is mapped for it. We add more courses every week or two.</p><div class="ld-tiles">'+t('biochem','Biochemistry','Career tracks, quiz and skills roadmap',3)+t('physio','Physiology','Career tracks, quiz and skills roadmap',4)+t('sociology','Sociology','Career tracks, quiz and skills roadmap',5)+'<a class="ld-t ld-r" style="--i:6" href="#pick"><span class="ld-ic"><img src="'+I+'icon-other.png" alt="" width="48" height="48"></span><b>All 18 courses</b><small>Not yet mapped? Tell us yours.</small></a></div></div></section>'+
'<section class="ld-s ld-b"><div class="ld-in"><p class="ld-k ld-r">Free guides</p><h2 class="ld-h2 ld-r" style="--i:1">Read these before your first application.</h2><div class="ld-gd">'+guides+'</div><a class="ld-r" style="--i:5;color:inherit;font-weight:700" href="/guides/">See all guides</a></div></section>'+
'<section class="ld-s ld-a"><div class="ld-in"><p class="ld-k ld-r">Questions</p><h2 class="ld-h2 ld-r" style="--i:1">Good to know.</h2><div class="ld-faq">'+faq+'</div></div></section>'+
'<section class="ld-s ld-b ld-end"><div class="ld-conf" aria-hidden="true"></div><div class="ld-in" style="justify-items:center;text-align:center"><img class="ld-av ld-r" src="'+A+'avatar-cheer.webp" alt="" width="395" height="720"><h2 class="ld-h2 ld-r" style="--i:1">Ready when you are.</h2><p class="ld-p ld-r" style="--i:2">Pick your course, take the quiz and get your first roadmap in two minutes.</p><div class="ld-bs ld-r" style="--i:3"><a class="ld-btn" href="#top-pick" data-ld="start">Take the quiz</a><button class="ld-btn2" type="button" data-ld="auth">Create a free account</button></div><p class="ld-p" style="margin-top:22px;font-size:.9rem">Career guides: <a style="color:inherit" href="/biochemistry/">Biochemistry</a> · <a style="color:inherit" href="/physiology/">Physiology</a> · <a style="color:inherit" href="/sociology/">Sociology</a></p></div></section></div>';
}
function tween(el){var b=el.querySelector('.ld-pc b'),n=+el.getAttribute('data-n'),s=null;function f(ts){if(!s)s=ts;var p=Math.min(1,(ts-s)/1500),e=1-Math.pow(1-p,3);b.textContent=Math.round(n*e)+'%';if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
function on(el){el.classList.add('ld-on');if(el.classList.contains('ld-t'))setTimeout(function(){el.classList.add('ld-done')},1600);if(el.hasAttribute('data-n'))tween(el)}
function words(h){var n=0;(function walk(p){[].slice.call(p.childNodes).forEach(function(c){if(c.nodeType===3){var f=document.createDocumentFragment();c.nodeValue.split(/(\s+)/).forEach(function(w){if(!w)return;if(/^\s+$/.test(w)){f.appendChild(document.createTextNode(' '));return}var sp=document.createElement('span');sp.className='ld-w';sp.style.setProperty('--w',n++);sp.textContent=w;f.appendChild(sp)});p.replaceChild(f,c)}else if(c.nodeType===1)walk(c)})})(h)}
function confetti(root){var box=root.querySelector('.ld-conf');if(!box)return;var cols=['#FF8A3D','#4FC3B5','#E6DFD2','#0B6B63'],h='';for(var i=0;i<26;i++){h+='<i style="--x:'+(4+i*3.7)%100+'%;--dx:'+(((i*37)%90)-45)+'px;--r:'+(((i*53)%720)-360)+'deg;--d:'+((i%9)*0.12).toFixed(2)+'s;--c:'+cols[i%4]+'"></i>'}box.innerHTML=h}

function wire(root){
var inp=root.querySelector('#oc-o'),list=root.querySelector('#ld-sr'),go=root.querySelector('#ld-go');
if(!inp||!list)return;
var mp=window.OC_MAPPED||{biochem:1},sel=-1;
function esc2(x){return String(x).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function match(q){q=q.trim().toLowerCase();var a=CRS.filter(function(c){return !q||c[1].toLowerCase().indexOf(q)>-1||c[0].indexOf(q)===0});return a.sort(function(x,y){return (mp[y[0]]?1:0)-(mp[x[0]]?1:0)}).slice(0,7)}
function render(){
 var q=inp.value,a=match(q),h=a.map(function(c,i){return '<li role="presentation"><button type="button" role="option" aria-selected="'+(i===sel)+'" data-oc-c="'+c[0]+'" data-go="quiz"><img src="'+I+'icon-'+c[0]+'.png" alt="" width="30" height="30" onerror="this.style.display=\'none\'"><b>'+c[1]+'</b><em class="'+(mp[c[0]]?'ok':'')+'">'+(mp[c[0]]?'Ready':'Soon')+'</em></button></li>'}).join('');
 var exact=a.some(function(c){return c[1].toLowerCase()===q.trim().toLowerCase()});
 if(q.trim()&&!exact)h+='<li role="presentation"><button type="button" role="option" data-oc-other="1" data-go="quiz"><img src="'+I+'icon-other.png" alt="" width="30" height="30" onerror="this.style.display=\'none\'"><b>Use \u201c'+esc2(q.trim().slice(0,40))+'\u201d as my course</b><em>Tell us</em></button></li>';
 list.innerHTML=h;list.hidden=!h;inp.setAttribute('aria-expanded',h?'true':'false');
}
function pickFirst(){var b=list.querySelector('[aria-selected=true]')||list.querySelector('button');if(b)b.click();else{inp.focus();render()}}
function mark(n){var bs=list.querySelectorAll('button');if(!bs.length)return;sel=(n+bs.length)%bs.length;[].forEach.call(bs,function(b,i){b.setAttribute('aria-selected',i===sel)});bs[sel].scrollIntoView&&bs[sel].scrollIntoView({block:'nearest'})}
inp.addEventListener('focus',function(){sel=-1;render()});
inp.addEventListener('input',function(){sel=-1;render()});
inp.addEventListener('keydown',function(e){if(e.key==='ArrowDown'){e.preventDefault();if(list.hidden)render();mark(sel+1)}else if(e.key==='ArrowUp'){e.preventDefault();mark(sel-1)}else if(e.key==='Enter'){e.preventDefault();pickFirst()}else if(e.key==='Escape'){list.hidden=true;inp.setAttribute('aria-expanded','false')}});
go.addEventListener('click',function(){if(!inp.value.trim()){inp.focus();render();return}pickFirst()});
document.addEventListener('click',function(e){if(!root.contains(e.target)||(!e.target.closest('.ld-sb'))){list.hidden=true;inp.setAttribute('aria-expanded','false')}});
}
/* remember that the visitor came for the quiz, so the app opens it after they pick a course */
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-go="quiz"]');if(t){try{sessionStorage.setItem('oc-go','quiz:'+Date.now())}catch(x){}}},true);
document.addEventListener('click',function(e){
 var a=e.target.closest&&e.target.closest('[data-ld]');if(!a)return;
 var k=a.getAttribute('data-ld');
 if(k==='start'){e.preventDefault();var i=document.getElementById('oc-o');if(i){i.scrollIntoView({behavior:'smooth',block:'center'});setTimeout(function(){i.focus()},500)}}
 if(k==='auth'){e.preventDefault();var b=document.getElementById('oc-ab');if(b)b.click()}
});
function phone(root){
 var tabs=[].slice.call(root.querySelectorAll('.ld-tab')),pgs=[].slice.call(root.querySelectorAll('.ld-pg')),cur=0,timer=null,user=false;
 if(!tabs.length)return;
 function show(n){cur=n;tabs.forEach(function(t,i){t.setAttribute('aria-selected',i===n)});pgs.forEach(function(p,i){p.classList.toggle('on',i===n)})}
 tabs.forEach(function(t,i){t.addEventListener('click',function(){user=true;clearInterval(timer);show(i)})});
 var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
 var ph=root.querySelector('.ld-phone');
 if(!calm&&'IntersectionObserver' in window){new IntersectionObserver(function(es){es.forEach(function(e){clearInterval(timer);if(e.isIntersecting&&!user)timer=setInterval(function(){show((cur+1)%tabs.length)},4200)})},{threshold:.4}).observe(ph)}
}
function mount(root){wire(root);phone(root);
var lite=false;try{var cn=navigator.connection||{};lite=!!(cn.saveData||(navigator.deviceMemory&&navigator.deviceMemory<=2)||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=2))}catch(e){}
var rc=root.classList?root:document.getElementById('ld');if(lite&&rc)rc.classList.add('ld-lite');
var hh=root.querySelector('h1.ld-h');if(hh&&!hh.querySelector('.ld-w'))words(hh);
confetti(root);
var endSec=root.querySelector('.ld-end');
if(endSec&&'IntersectionObserver' in window){var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){endSec.classList.add('ld-fire');io2.disconnect()}})},{threshold:.45});io2.observe(endSec)}
var els=root.querySelectorAll('.ld-r'),calm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!('IntersectionObserver' in window)||calm){[].forEach.call(els,function(e){e.classList.add('ld-on');var b=e.querySelector&&e.querySelector('.ld-pc b');if(b)b.textContent=e.getAttribute('data-n')+'%'});return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){on(e.target);io.unobserve(e.target)}})},{threshold:.2});
[].forEach.call(els,function(e){io.observe(e)});
}
window.OCLanding={html:html,mount:mount};
})();
