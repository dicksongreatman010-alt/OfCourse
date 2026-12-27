(function(){
'use strict';
var g=window.OCG;if(!g)return;
var G=g.G,R=g.R,RANKS=g.RANKS,DF="'Bricolage Grotesque',system-ui,sans-serif",MF="'IBM Plex Mono',ui-monospace,monospace";
var DESIGNS=[['rank','Rank card'],['progress','My progress'],['goal','My goal'],['badge','Badge earned'],['match','Field match'],['roadmap','My roadmap'],['gap','The gap']];
var LOOKS={dark:{bg:'#0B1413',fg:'#F3EEE3',mut:'#9DB3AD',ac:'#4FC3B5',ac2:'#FF8A3D',line:'#24312F'},paper:{bg:'#E6DFD2',fg:'#14120F',mut:'#6F6A60',ac:'#0B6B63',ac2:'#B7432C',line:'#C9C1B1'},orange:{bg:'#FF8A3D',fg:'#14120F',mut:'#5A2A0A',ac:'#14120F',ac2:'#FFFFFF',line:'#E0742A'}};
var ST={d:'rank',size:'post',look:'dark'},cv=null,box=null,imgs={};
var BLEND={'1m':1,'1f':1,'2m':1,'2f':1,'3m':1,'3f':1,'4m':1,'4f':1,'5m':1};
function who(){var n=(G.name||'').trim();if(R.who==='anon'||!n)return '';if(R.who==='init')return n.split(/\s+/).map(function(w){return w[0]}).join('').slice(0,3).toUpperCase();return n}
function course(){var C=window.OCCourse;return C&&(C.name||C.title||C.label)||(window.OC_MAPPED&&window.OC_MAPPED[g.cid()])||'Biochemistry'}
function fit(x,t,font,max,start,min){var px=start;do{x.font=font.replace('{}',px);if(x.measureText(t).width<=max)break;px-=4}while(px>min);return px}
function mark(x,ox,oy,sc,c1,c2){x.save();x.translate(ox,oy);x.scale(sc,sc);x.lineWidth=3.4;x.lineCap='round';x.strokeStyle=c1;x.stroke(new Path2D('M2 19C12 19 14 3 20 3S28 15 38 15'));x.strokeStyle=c2;x.stroke(new Path2D('M2 19C12 19 13 11 20 11S28 15 38 15'));x.restore()}
function frame(x,W,H,P,label,right){
x.fillStyle=P.bg;x.fillRect(0,0,W,H);
mark(x,64,52,1.5,P.ac,P.ac2);
x.fillStyle=P.fg;x.font='500 23px '+MF;x.textBaseline='alphabetic';x.textAlign='left';x.fillText('OFCOURSE',132,84);
x.textAlign='right';x.fillStyle=right||P.mut;x.fillText(label.toUpperCase(),W-64,84);x.textAlign='left';
x.fillStyle=P.mut;x.font='500 24px '+MF;x.fillText('ofcourse.com.ng',64,H-52)}
function img(r,gd,cb){var k=r+gd;if(imgs[k]){cb(imgs[k]);return}var i=new Image();i.onload=function(){imgs[k]=i;cb(i)};i.onerror=function(){cb(null)};i.src='rank/r'+r+'-'+gd+'.webp'}
/* ---------- designs ---------- */
function dRank(x,W,H,P,done){
var I=g.info(),ac=I.rank[2],name=who(),gd=R.g;
x.fillStyle='#080F0E';x.fillRect(0,0,W,H);
var gr=x.createRadialGradient(W*.62,H*.4,10,W*.62,H*.4,720);gr.addColorStop(0,I.r===7?'#5a4410':'#12403b');gr.addColorStop(.55,'#0A1A19');gr.addColorStop(1,'#080F0E');x.fillStyle=gr;x.fillRect(0,0,W,H);
x.save();x.font='700 '+Math.round(H*.56)+'px '+DF;x.lineWidth=3;x.strokeStyle=ac;x.globalAlpha=.26;x.textBaseline='alphabetic';x.strokeText(I.r<10?'0'+I.r:''+I.r,-30,H*.52);x.restore();
mark(x,64,52,1.5,'#4FC3B5','#FF8A3D');x.fillStyle='#F3EEE3';x.font='500 23px '+MF;x.fillText('OFCOURSE',132,84);x.textAlign='right';x.fillStyle=ac;x.fillText('RANK 0'+I.r+' / 07',W-64,84);x.textAlign='left';
/* stamp */
x.save();x.translate(153,H*.2);x.rotate(-.21);x.strokeStyle=ac;x.fillStyle=ac;x.lineWidth=3;x.beginPath();x.arc(0,0,89,0,7);x.stroke();x.lineWidth=1.5;x.globalAlpha=.6;x.setLineDash([5,5]);x.beginPath();x.arc(0,0,81,0,7);x.stroke();x.setLineDash([]);x.globalAlpha=1;x.textAlign='center';x.font='500 17px '+MF;x.fillText('RANK',0,-38);x.font='700 82px '+DF;x.fillText('0'+I.r,0,28);x.font='500 17px '+MF;x.fillText('OF 07',0,58);x.restore();
var panelTop=H-720,figTop=140,figH=panelTop-figTop+60;
var build=function(im){
if(im){var sc=Math.min(760/im.width,figH/im.height),w=im.width*sc,h=im.height*sc,cx=630,by=figTop+figH,tmp=document.createElement('canvas');tmp.width=w;tmp.height=h;var t=tmp.getContext('2d');t.drawImage(im,0,0,w,h);
if(BLEND[I.r+gd]){t.globalCompositeOperation='destination-in';var m=t.createLinearGradient(0,0,w,0);m.addColorStop(0,'rgba(0,0,0,0)');m.addColorStop(.09,'#000');m.addColorStop(.91,'#000');m.addColorStop(1,'rgba(0,0,0,0)');t.fillStyle=m;t.fillRect(0,0,w,h);x.save();x.globalCompositeOperation='lighten';x.drawImage(tmp,cx-w/2,by-h);x.restore()}
else x.drawImage(tmp,cx-w/2,by-h)}
var pg=x.createLinearGradient(0,H-760,0,H-560);pg.addColorStop(0,'rgba(8,15,14,0)');pg.addColorStop(1,'#080F0E');x.fillStyle=pg;x.fillRect(0,H-760,W,760);x.fillStyle='#080F0E';x.fillRect(0,H-560,W,560);
var y=H-540;
x.fillStyle='#F3EEE3';x.font='700 34px '+DF;var nm=name||'OfCourse student';x.fillText(nm,64,y);var nw=x.measureText(nm).width;
x.font='500 20px '+MF;var cs=course(),cw=x.measureText(cs).width+32;x.strokeStyle='#3b4a48';x.lineWidth=1.5;rr(x,64+nw+14,y-30,cw,40,20);x.stroke();x.fillStyle='#CFC8B8';x.fillText(cs,64+nw+30,y-3);
x.fillStyle=ac;var px=fit(x,I.rank[0],'700 {}px '+DF,W-120,150,70);x.fillText(I.rank[0],60,y+px*.82+8);
var ty=y+px*.82+60;x.fillStyle='#E6DFD2';x.font='500 27px '+MF;x.fillText(I.rank[1],64,ty);
/* ladder */
var ly=ty+54,sw=(W-128-48)/7;for(var i=0;i<7;i++){x.fillStyle=i<I.r?ac:'#1d2b29';if(i===I.r-1){x.shadowColor=ac;x.shadowBlur=14}rr(x,64+i*(sw+8),ly,sw,14,7);x.fill();x.shadowBlur=0}
x.fillStyle='#1d2b29';rr(x,64,ly+28,W-128,8,4);x.fill();x.fillStyle=ac;rr(x,64,ly+28,Math.max(8,(W-128)*I.pct),8,4);x.fill();
x.fillStyle='#8A857B';x.font='500 19px '+MF;x.fillText(I.next?'Next: '+I.next[0]+' · needs '+(I.need.join(', ')||'one more action'):'Top rank reached',64,ly+74,W-128);
/* stats */
var sy=H-92,cols=[[I.days,'days active',ac,128],[g.ctx().n,'skills','#F3EEE3',100],[g.ctx().ds,'day streak','#F3EEE3',100],[I.xp,'XP','#F3EEE3',100]],xs=[64,330,560,W-64];
cols.forEach(function(c,i){x.textAlign=i===3?'right':'left';x.fillStyle=c[2];x.font='700 '+c[3]+'px '+DF;x.fillText(String(c[0]),xs[i],sy-24);x.fillStyle='#8A857B';x.font='500 20px '+MF;x.fillText(c[1].toUpperCase(),xs[i],sy+6)});x.textAlign='left';
done()};
img(I.r,gd,build)}
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function title(x,W,P,t,y,max){x.fillStyle=P.mut;x.font='500 26px '+MF;x.fillText(t.toUpperCase(),64,y,max||W-128)}
function big(x,P,t,px,y,col,max){x.fillStyle=col||P.fg;x.font='800 '+px+'px '+DF;x.fillText(t,60,y,max||960)}
function line(x,P,t,y,px,col,max){x.fillStyle=col||P.fg;x.font='500 '+(px||36)+'px '+MF;x.fillText(t,64,y,max||952)}
function field(){var O=window.OC,a=g.A(),f=null;if(O&&a.target)f=O.FIELDS.filter(function(z){return z.id===a.target})[0]||null;return f}
function who2(s){var n=who();return n?n+'’s '+s:'My '+s}
function stats(x,W,H,P,arr){var y=H-150;arr.forEach(function(s,i){var px=64+i*320;x.fillStyle=i===0?P.ac:P.fg;x.font='800 92px '+DF;x.fillText(String(s[0]),px,y);x.fillStyle=P.mut;x.font='500 22px '+MF;x.fillText(s[1].toUpperCase(),px,y+38)})}
function dProgress(x,W,H,P,done){
var c=g.ctx(),f=field(),O=window.OC,r=f?O.ready(f):Math.min(1,c.n/(O?O.SKILLS.length:25));
frame(x,W,H,P,'Progress');title(x,W,P,who2('progress'),170);
var cy=230,sc=W/420*.92;x.save();x.translate(40,cy);x.scale(sc,sc);x.lineCap='round';x.setLineDash([6,6]);x.lineWidth=2;x.strokeStyle=P.mut;x.stroke(new Path2D('M16 150 C100 150 138 30 200 30 C262 30 300 122 384 122'));x.setLineDash([]);x.lineWidth=5;x.strokeStyle=P.ac2;var py=30+88*Math.max(0,Math.min(1,r));x.stroke(new Path2D('M16 150 C100 150 138 '+py+' 200 '+py+' C262 '+py+' 300 122 384 122'));x.restore();
var by=cy+170*sc+250;big(x,P,f?Math.round(r*100)+'%':String(c.n),H>1500?260:210,by,P.ac2);line(x,P,f?'ready for '+f.name:'skills finished',by+62,36,P.fg,952);
stats(x,W,H,P,[[c.ds,'day streak'],[c.ws,'week streak'],[c.n,'skills done']]);done()}
function dGoal(x,W,H,P,done){
var c=g.ctx(),wc=g.weekCounts()[g.wk(new Date())]||0,goal=G.goal;
frame(x,W,H,P,'Weekly goal');title(x,W,P,who2('goal'),170);
var y=H*.36;big(x,P,Math.min(wc,goal)+'/'+goal,380,y+180,P.ac2);line(x,P,'skill'+(goal>1?'s':'')+' this week',y+250,40);
for(var i=0;i<goal;i++){x.fillStyle=i<Math.min(wc,goal)?P.ac:P.line;rr(x,64+i*((W-128)/goal),y+300,(W-128)/goal-14,26,13);x.fill()}
line(x,P,wc>=goal?'Goal hit. On to the next one.':'Showing up every week, one skill at a time.',y+400,28,P.mut);
stats(x,W,H,P,[[c.ws,'week streak'],[c.ds,'day streak'],[c.n,'skills done']]);done()}
function dBadge(x,W,H,P,done){
var best=null;g.BADGES.forEach(function(b){var d=G.got[b[0]];if(d&&(!best||d>=best.d))best={t:b[1],s:b[2],d:d}});
if(!best){g.toast('Earn a badge first, then share it.');done(true);return}
frame(x,W,H,P,'Badge earned');title(x,W,P,who2('latest badge'),170);
var cx=W/2,cy=H*.34,R0=210;x.fillStyle=P.ac2;x.beginPath();x.arc(cx,cy,R0,0,7);x.fill();x.strokeStyle=P.bg;x.lineWidth=8;x.setLineDash([4,14]);x.lineCap='round';x.beginPath();x.arc(cx,cy,R0-26,0,7);x.stroke();x.setLineDash([]);
x.strokeStyle=P.bg;x.lineWidth=34;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(cx-86,cy+4);x.lineTo(cx-18,cy+72);x.lineTo(cx+96,cy-62);x.stroke();
x.textAlign='center';x.fillStyle=P.fg;var px=fit(x,best.t,'800 {}px '+DF,W-128,128,60);x.fillText(best.t,cx,cy+R0+px+30);x.fillStyle=P.mut;x.font='500 30px '+MF;x.fillText(best.s,cx,cy+R0+px+86,W-128);x.fillText(best.d,cx,cy+R0+px+132);x.textAlign='left';
stats(x,W,H,P,[[g.ctx().ds,'day streak'],[g.ctx().n,'skills done'],[Object.keys(G.got).length,'badges']]);done()}
function dMatch(x,W,H,P,done){
var O=window.OC,a=g.A();if(!O||!a.quiz||!a.quiz.scores){g.toast('Take the field quiz first, then share your match.');done(true);return}
var sc=a.quiz.scores,ord=O.FIELDS.slice().sort(function(p,q){return sc[q.id]-sc[p.id]}),mx=sc[ord[0].id]||1;
frame(x,W,H,P,'Field match');title(x,W,P,who2('best-fit fields'),170);
x.fillStyle=P.fg;var px=fit(x,ord[0].name,'800 {}px '+DF,W-128,110,52);x.fillText(ord[0].name,60,300);line(x,P,'is my strongest match',350,30,P.mut);
ord.slice(0,5).forEach(function(f,i){var y=470+i*118,w=Math.max(.12,sc[f.id]/mx);x.fillStyle=P.fg;x.font='500 28px '+MF;x.fillText(f.name,64,y,W-128);x.fillStyle=P.line;rr(x,64,y+18,W-128,22,11);x.fill();x.fillStyle=i===0?P.ac2:P.ac;rr(x,64,y+18,(W-128)*w,22,11);x.fill()});
done()}
function roadmap(){var O=window.OC,f=field();if(!O)return null;if(!f){var a=g.A();if(a.quiz&&a.quiz.scores){var sc=a.quiz.scores;f=O.FIELDS.slice().sort(function(p,q){return sc[q.id]-sc[p.id]})[0]}}return f||null}
function dRoadmap(x,W,H,P,done){
var O=window.OC,f=roadmap();if(!f){g.toast('Set a target field first, then share your roadmap.');done(true);return}
var d=g.A().done||{},ids=f.core.concat(f.help),list=ids.map(function(id){return O.SKILLS.filter(function(s){return s.id===id})[0]}).filter(Boolean).slice(0,H>1500?9:7);
frame(x,W,H,P,'Roadmap');title(x,W,P,who2('roadmap'),170);
x.fillStyle=P.fg;var px=fit(x,f.name,'800 {}px '+DF,W-128,96,50);x.fillText(f.name,60,290);
var y0=380,step=H>1500?122:118;list.forEach(function(s,i){var y=y0+i*step,ok=!!d[s.id];x.strokeStyle=ok?P.ac2:P.mut;x.lineWidth=4;rr(x,64,y,48,48,12);x.stroke();if(ok){x.fillStyle=P.ac2;rr(x,64,y,48,48,12);x.fill();x.strokeStyle=P.bg;x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(76,y+25);x.lineTo(86,y+35);x.lineTo(102,y+14);x.stroke()}
x.fillStyle=ok?P.fg:P.mut;x.font='500 32px '+MF;x.fillText(s.title,140,y+36,W-200)});
var pc=Math.round(O.ready(f)*100);x.fillStyle=P.ac2;x.font='800 80px '+DF;x.fillText(pc+'%',64,H-110);x.fillStyle=P.mut;x.font='500 24px '+MF;x.fillText('READY',64+x.measureText(pc+'%').width+20,H-110);
x.textAlign='left';done()}
function dGap(x,W,H,P,done){
var O=window.OC,f=roadmap();if(!f){g.toast('Set a target field first, then share the gap.');done(true);return}
var d=g.A().done||{},all=f.core.concat(f.help),tot=all.length,dn=all.filter(function(id){return d[id]}).length,left=tot-dn;
frame(x,W,H,P,'The gap');title(x,W,P,who2('gap'),170);
x.fillStyle=P.mut;x.font='500 30px '+MF;x.fillText('From my degree to',64,262);
x.fillStyle=P.fg;var px=fit(x,f.name,'800 {}px '+DF,W-128,104,50);x.fillText(f.name,60,262+px+8,W-124);
var n=Math.max(4,Math.min(12,tot)),fl=left===0?n:Math.min(n-1,Math.round(dn/Math.max(tot,1)*n)),cw=170,gx=cw,gw=W-2*cw,pw=gw/n;
var dy=Math.round(H*.48),cb=dy+Math.round(H*.17);
/* scene */
var S=H>1500?1:.8,lum=function(c){var v=parseInt(c.slice(1),16);return ((v>>16)*.3+((v>>8)&255)*.59+(v&255)*.11)};
var darkBg=lum(P.bg)<90,top=400;
/* sky glow */
var sg=x.createLinearGradient(0,top,0,dy);sg.addColorStop(0,P.bg);sg.addColorStop(1,P.line);x.save();x.globalAlpha=.55;x.fillStyle=sg;x.fillRect(0,top,W,dy-top);x.restore();
var sx=W-cw-40,sy=dy-170*S,rg=x.createRadialGradient(sx,sy,10,sx,sy,330*S);rg.addColorStop(0,P.ac2);rg.addColorStop(1,P.ac2);x.save();x.globalAlpha=.0;x.restore();
x.save();var rg2=x.createRadialGradient(sx,sy,0,sx,sy,340*S);rg2.addColorStop(0,'rgba(255,138,61,.42)');rg2.addColorStop(1,'rgba(255,138,61,0)');if(P.bg==='#FF8A3D'){rg2=x.createRadialGradient(sx,sy,0,sx,sy,340*S);rg2.addColorStop(0,'rgba(255,255,255,.35)');rg2.addColorStop(1,'rgba(255,255,255,0)')}x.fillStyle=rg2;x.fillRect(0,top,W,dy-top);
x.fillStyle=P.ac2;x.globalAlpha=P.bg==='#FF8A3D'?.0:.95;x.beginPath();x.arc(sx,sy,54*S,0,7);x.fill();x.globalAlpha=1;
if(P.bg==='#FF8A3D'){x.fillStyle=P.fg;x.globalAlpha=.9;x.beginPath();x.arc(sx,sy,54*S,0,7);x.fill()}x.restore();
/* stars */
if(darkBg){x.save();x.fillStyle=P.fg;for(var s=0;s<46;s++){var qx=(s*173.7)%W,qy=top+((s*97.3)%(dy-top-190*S));x.globalAlpha=.15+((s*37)%10)/22;x.beginPath();x.arc(qx,qy,s%7===0?3:1.8,0,7);x.fill()}x.restore()}
/* far hills */
function hills(col,al,base,amp,seed){x.save();x.globalAlpha=al;x.fillStyle=col;x.beginPath();x.moveTo(0,dy);for(var i=0;i<=24;i++){var hx=i*W/24;x.lineTo(hx,base-amp*(.5+.5*Math.sin(i*.9+seed))*(.6+.4*Math.sin(i*2.3+seed*2)))}x.lineTo(W,dy);x.closePath();x.fill();x.restore()}
hills(P.mut,.22,dy-30*S,120*S,1.1);hills(P.mut,.34,dy-10*S,80*S,3.4);
/* chasm */
var cg=x.createLinearGradient(0,dy,0,cb);cg.addColorStop(0,P.line);cg.addColorStop(1,P.bg);x.fillStyle=cg;x.fillRect(cw,dy,gw,cb-dy);
x.save();x.strokeStyle=P.mut;x.lineWidth=2;for(var k=0;k<16;k++){var hx=gx+24+k*(gw-48)/15;x.globalAlpha=.10+.08*(k%3);x.beginPath();x.moveTo(hx,dy+70+(k%3)*18);x.lineTo(hx,cb-12-(k%4)*30);x.stroke()}x.restore();
/* mist and river */
x.save();for(var m=0;m<3;m++){var mg=x.createLinearGradient(0,cb-120+m*34,0,cb-40+m*34);mg.addColorStop(0,'rgba(255,255,255,0)');mg.addColorStop(1,'rgba(255,255,255,'+(darkBg?.07:.16)+')');x.fillStyle=mg;x.fillRect(cw,cb-120+m*34,gw,80)}
x.strokeStyle=P.ac;x.lineWidth=4;x.globalAlpha=.8;x.beginPath();for(var rx=cw;rx<=W-cw;rx+=14)x.lineTo(rx,cb-14+Math.sin(rx/26)*5);x.stroke();x.restore();
/* cliffs: jagged inner edge, strata, grass lip */
function cliff(side){x.save();var e=side<0?0:W,ix=side<0?cw:W-cw;x.beginPath();x.moveTo(e,dy);x.lineTo(ix,dy);var pts=[[0,.18],[.5,.3],[-.3,.46],[.6,.62],[-.2,.78],[.3,1]];pts.forEach(function(p){x.lineTo(ix+(side<0?1:-1)*p[0]*18,dy+(cb-dy)*p[1])});x.lineTo(e,cb);x.closePath();x.fillStyle=P.line;x.fill();x.clip();
x.strokeStyle=P.mut;x.lineWidth=2;for(var j=1;j<9;j++){x.globalAlpha=.16;x.beginPath();x.moveTo(side<0?0:W-cw-20,dy+j*(cb-dy)/9);x.lineTo(side<0?cw+20:W,dy+j*(cb-dy)/9+(j%2?10:-8));x.stroke()}
var sh=x.createLinearGradient(side<0?cw-70:W-cw,0,side<0?cw:W-cw+70,0);sh.addColorStop(side<0?0:1,'rgba(0,0,0,0)');sh.addColorStop(side<0?1:0,'rgba(0,0,0,.28)');x.fillStyle=sh;x.fillRect(0,dy,W,cb-dy);x.restore();
x.fillStyle=P.ac;rr(x,side<0?0:W-cw,dy-4,cw,14,6);x.fill();x.fillStyle=P.fg;x.globalAlpha=.9;x.fillRect(side<0?0:W-cw,dy+8,cw,4);x.globalAlpha=1}
cliff(-1);cliff(1);
x.fillStyle=P.mut;x.font='500 22px '+MF;x.textAlign='center';x.fillText('DEGREE',cw/2,dy+58);x.fillText('THE JOB',W-cw/2,dy+58);x.textAlign='left';
/* destination: flag and small building */
var fxx=W-cw/2+14;x.strokeStyle=P.fg;x.lineWidth=5;x.lineCap='round';x.beginPath();x.moveTo(fxx,dy-4);x.lineTo(fxx,dy-118*S);x.stroke();
x.fillStyle=P.ac2;x.beginPath();x.moveTo(fxx,dy-118*S);x.quadraticCurveTo(fxx+34,dy-104*S,fxx+62,dy-112*S);x.lineTo(fxx+62,dy-72*S);x.quadraticCurveTo(fxx+34,dy-64*S,fxx,dy-76*S);x.closePath();x.fill();
var bx=W-cw+18;x.fillStyle=P.fg;x.globalAlpha=.85;x.fillRect(bx,dy-62*S,58,62*S);x.beginPath();x.moveTo(bx-8,dy-62*S);x.lineTo(bx+29,dy-92*S);x.lineTo(bx+66,dy-62*S);x.closePath();x.fill();x.globalAlpha=1;x.fillStyle=P.ac2;x.fillRect(bx+20,dy-40*S,18,40*S);x.fillStyle=P.bg;x.fillRect(bx+6,dy-52*S,10,12);
/* ropes */
var py=dy-96*S,lx=cw-6,rx2=W-cw+6;
function rope(a,b,solid){x.save();x.strokeStyle=P.fg;x.lineWidth=4;x.globalAlpha=solid?.9:.4;if(!solid)x.setLineDash([10,9]);x.beginPath();x.moveTo(a,py);x.quadraticCurveTo((a+b)/2,py+70*S,b,py);x.stroke();x.restore()}
var fxp=gx+fl*pw;rope(lx,rx2,false);
x.strokeStyle=P.fg;x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(lx,dy);x.lineTo(lx,py-8);x.stroke();x.beginPath();x.moveTo(rx2,dy);x.lineTo(rx2,py-8);x.stroke();
/* planks and hangers */
function rp(t){var X=lx+(rx2-lx)*t;return[X,py+2*70*S*t*(1-t)]}
for(var i=0;i<n;i++){var px2=gx+i*pw+4,pl=pw-8;
 if(i<fl){x.save();x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=14;x.shadowOffsetY=8;var pgd=x.createLinearGradient(0,dy,0,dy+24);pgd.addColorStop(0,'#FFB070');pgd.addColorStop(1,P.ac2);x.fillStyle=P.bg==='#FF8A3D'?P.fg:pgd;rr(x,px2,dy,pl,24,6);x.fill();x.restore();
  x.save();x.strokeStyle=P.bg;x.globalAlpha=.3;x.lineWidth=2;x.beginPath();x.moveTo(px2+8,dy+8);x.lineTo(px2+pl-8,dy+8);x.moveTo(px2+12,dy+16);x.lineTo(px2+pl-14,dy+16);x.stroke();x.fillStyle=P.bg;x.beginPath();x.arc(px2+7,dy+12,2.2,0,7);x.arc(px2+pl-7,dy+12,2.2,0,7);x.fill();x.restore();
  var t=(px2+pl/2-lx)/(rx2-lx),rq=rp(t);x.save();x.strokeStyle=P.fg;x.globalAlpha=.55;x.lineWidth=2.5;x.beginPath();x.moveTo(px2+pl/2,dy);x.lineTo(rq[0],rq[1]);x.stroke();x.restore()}
 else{x.strokeStyle=P.mut;x.lineWidth=3;x.setLineDash([9,8]);rr(x,px2,dy,pl,24,6);x.stroke();x.setLineDash([])}}
/* solid rope over laid part */
if(fl>0){var tt=(fxp-lx)/(rx2-lx);x.save();x.strokeStyle=P.fg;x.lineWidth=5;x.globalAlpha=.95;x.beginPath();for(var u=0;u<=24;u++){var q=rp(tt*u/24);x[u?'lineTo':'moveTo'](q[0],q[1])}x.stroke();x.restore()}
/* latest plank glow */
if(fl>0&&left>0){x.save();x.shadowColor=P.ac2;x.shadowBlur=30;x.strokeStyle=P.ac2;x.lineWidth=3;rr(x,gx+(fl-1)*pw+4,dy,pw-8,24,6);x.stroke();x.restore()}
/* traveller */
var fx=fl===0?cw/2+10:gx+fl*pw-pw/2;if(left===0)fx=W-cw/2-60;var sc2=1.35;
x.save();x.translate(fx,dy);x.scale(sc2,sc2);x.lineCap='round';x.lineJoin='round';x.fillStyle=P.fg;x.strokeStyle=P.fg;
x.fillStyle=P.ac2;rr(x,-24,-62,18,34,7);x.fill();x.fillStyle=P.fg;
x.beginPath();x.arc(2,-78,12,0,7);x.fill();x.lineWidth=11;x.beginPath();x.moveTo(2,-64);x.lineTo(0,-30);x.stroke();
x.lineWidth=8;x.beginPath();x.moveTo(0,-30);x.lineTo(-9,-2);x.moveTo(0,-30);x.lineTo(11,-4);x.stroke();
x.lineWidth=7;x.beginPath();x.moveTo(2,-58);x.lineTo(22,-44);x.stroke();x.lineWidth=4;x.beginPath();x.moveTo(24,-48);x.lineTo(30,0);x.stroke();x.restore();
/* label */
if(left>0&&dn>=0){var lt=left===tot?'START HERE':'YOU ARE HERE';x.save();x.font='500 20px '+MF;var tw=x.measureText(lt).width+34,lxp=Math.max(10,Math.min(W-tw-10,fx-tw/2)),lyp=dy-205*S;x.fillStyle=P.fg;rr(x,lxp,lyp,tw,38,19);x.fill();x.beginPath();x.moveTo(fx-9,lyp+38);x.lineTo(fx+9,lyp+38);x.lineTo(fx,lyp+52);x.closePath();x.fill();x.fillStyle=P.bg;x.textAlign='center';x.fillText(lt,lxp+tw/2,lyp+26);x.restore()}
/* number */
var ny=cb+(H>1500?330:250),num=String(left),ns=H>1500?300:250;
if(left===0){big(x,P,'Gap closed',H>1500?150:130,ny,P.ac2);line(x,P,'Every skill for this field is done.',ny+70,34)}
else{x.fillStyle=P.ac2;x.font='800 '+ns+'px '+DF;x.fillText(num,60,ny);var w=x.measureText(num).width;x.fillStyle=P.fg;x.font='500 40px '+MF;x.fillText('skill'+(left===1?'':'s'),60+w+28,ny-ns*.34);x.fillText('to go',60+w+28,ny-ns*.34+54);}
line(x,P,dn+' of '+tot+' planks laid. Building it on OfCourse.',ny+(left===0?140:84),28,P.mut);
done()}
var FN={rank:dRank,progress:dProgress,goal:dGoal,badge:dBadge,match:dMatch,roadmap:dRoadmap,gap:dGap};
var seq=0;
function render(){
var W=1080,H=ST.size==='story'?1920:1350,P=LOOKS[ST.look]||LOOKS.dark,my=++seq,c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');
try{FN[ST.d](x,W,H,P,function(fail){if(my!==seq)return;if(fail){close();return}cv=c;paint()})}catch(e){g.toast('Could not make this card on your device.')}}
function paint(){var s=box&&box.querySelector('#ocs-pv');if(!s||!cv)return;s.width=cv.width/3;s.height=cv.height/3;s.getContext('2d').drawImage(cv,0,0,s.width,s.height)}
function esc(t){return String(t).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function chips(arr,cur,key){return arr.map(function(a){return "<button class='chip' data-k='"+key+"' data-v='"+a[0]+"' aria-pressed='"+(cur===a[0])+"'>"+a[1]+"</button>"}).join('')}
function ui(){
var rank=ST.d==='rank';
box.querySelector('#ocs-ctl').innerHTML="<div class='ocs-r'><b>Design</b><div>"+chips(DESIGNS,ST.d,'d')+"</div></div><div class='ocs-r'><b>Size</b><div>"+chips([['post','Post 4:5'],['story','Story 9:16']],ST.size,'size')+"</div></div>"+(rank?"<div class='ocs-r'><b>Avatar</b><div>"+chips([['m','Boy'],['f','Girl']],R.g,'g')+"</div></div>":"<div class='ocs-r'><b>Look</b><div>"+chips([['dark','Dark'],['paper','Paper'],['orange','Orange']],ST.look,'look')+"</div></div>")+"<div class='ocs-r'><b>Show</b><div>"+chips([['name','My name'],['init','Initials'],['anon','Anonymous']],R.who,'who')+"</div></div>"+(R.who!=='anon'?"<div class='ocs-r'><b>Name on card</b><input id='ocs-nm' class='ocs-in' type='text' maxlength='28' autocomplete='name' placeholder='Type your name, e.g. Amaka O.' value=\""+esc(G.name||'')+"\"><p class='ocs-h2'>Shown only on the image you share. It never leaves your phone unless you post it.</p></div>":"");
var nm=box.querySelector('#ocs-nm');if(nm){var t;nm.oninput=function(){G.name=nm.value.trim().slice(0,28);g.saveG();clearTimeout(t);t=setTimeout(render,250)}}
box.querySelector('#ocs-ctl').querySelectorAll('.chip').forEach(function(b){b.onclick=function(){var k=b.dataset.k,v=b.dataset.v;if(k==='g'){R.g=v;g.saveR()}else if(k==='who'){R.who=v;g.saveR()}else ST[k]=v;ui();render();if(k==='who'&&v!=='anon'&&!G.name){var f=box&&box.querySelector('#ocs-nm');if(f)f.focus()}}})}
function out(save){
if(!cv)return;cv.toBlob(function(b){if(!b)return;var fn='ofcourse-'+ST.d+'.png',f=new File([b],fn,{type:'image/png'});
if(!save&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:'My OfCourse card',text:'Building my skills for my first job on OfCourse. ofcourse.com.ng'}).catch(function(){})}
else{var u=URL.createObjectURL(b),l=document.createElement('a');l.href=u;l.download=fn;document.body.appendChild(l);l.click();l.remove();setTimeout(function(){URL.revokeObjectURL(u)},1500);g.toast('Card saved. Share it on WhatsApp, Instagram or LinkedIn.')}},'image/png')}
function close(){if(box){box.remove();box=null}document.body.style.overflow=''}
function open(d){
close();if(d&&FN[d])ST.d=d;
box=document.createElement('div');box.id='ocs';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','Share graphics');
box.innerHTML="<div class='ocs-in'><div class='ocs-h'><b>Share graphics</b><button class='btn sm' id='ocs-x'>Close</button></div><div class='ocs-p'><canvas id='ocs-pv'></canvas></div><div id='ocs-ctl'></div><div class='ocs-b'><button class='btn pri' id='ocs-s'>Share</button><button class='btn' id='ocs-d'>Save image</button></div></div>";
document.body.appendChild(box);document.body.style.overflow='hidden';
box.querySelector('#ocs-x').onclick=close;box.querySelector('#ocs-s').onclick=function(){out(false)};box.querySelector('#ocs-d').onclick=function(){out(true)};
box.addEventListener('click',function(e){if(e.target===box)close()});
ui();render()}
var css=document.createElement('style');
css.textContent="#ocs{position:fixed;inset:0;background:rgba(5,10,9,.72);z-index:60;display:flex;align-items:flex-end;justify-content:center}.ocs-in{background:var(--bg,#fff);color:var(--ink,#111);width:min(560px,100%);max-height:94vh;overflow:auto;border-radius:18px 18px 0 0;padding:14px 16px 18px}.ocs-h{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}.ocs-p{display:flex;justify-content:center;background:var(--bg,#fff);border-radius:12px;padding:6px 0 10px;position:sticky;top:-14px;z-index:2}.ocs-p:before{content:'';position:absolute;inset:0 0 6px;background:#0002;border-radius:12px;z-index:-1}#ocs-pv{max-height:34vh;max-width:100%;width:auto;height:auto;border-radius:8px}.ocs-r{margin-top:12px}.ocs-r b{font-size:.78rem;letter-spacing:.08em;text-transform:uppercase;color:var(--muted,#667)}.ocs-r div{display:flex;gap:8px;flex-wrap:wrap;margin-top:6px}.ocs-in{scroll-margin:130px 0;display:block;width:100%;min-height:48px;margin-top:6px;padding:0 14px;border:1.5px solid var(--line,#ccd);border-radius:10px;background:var(--surface,#fff);color:var(--ink,#111);font:500 1rem var(--body,system-ui)}.ocs-in:focus-visible{outline:3px solid var(--teal,#0B6B63);outline-offset:1px}.ocs-h2{font-size:.78rem;color:var(--muted,#667);margin:6px 0 0}.ocs-b{display:flex;gap:10px;margin-top:16px;position:sticky;bottom:-18px;background:var(--bg,#fff);padding:10px 0 18px;z-index:2}.ocs-b .btn{flex:1}";
document.head.appendChild(css);
window.OCShare={open:open};
})();
