/* OfCourse service worker: opens fast and works offline on weak mobile data.
   Pages: network first (3.5 s), then the saved copy. Everything else: saved copy first, refreshed quietly in the background.
   Account and sync calls (Supabase) are never touched. */
var V='oc-v2';
var CORE=['index.html','app.html','theme.css','premium.css','gamify.js','extras.js','extras-physio.js','auth.js','cv.js','story.js','learn.js','quiz.js','scope.js','landing.js','coursemap.js','coursenav.js','gate.js','ui.js','skillplus.js','edge.json','share.js','remind.js','courses/index.json','quizbank.json','quizbank-physio.json','courses/sociology.quizbank.json','certificate.js','fonts/fonts.css','fonts/bricolage-grotesque.woff','fonts/hanken-grotesk.woff','fonts/ibm-plex-mono.woff','fonts/sora.woff','fonts/plus-jakarta-sans.woff','fonts/cormorant-garamond.woff','fonts/cormorant-garamond-italic.woff','fonts/outfit.woff','fonts/pinyon-script.woff','manifest.json','icon-192.png','favicon-32.png'];
var EXT=/^https:\/\/(fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net)\//;
function put(c,u){return fetch(u).then(function(r){if(r&&r.ok)return c.put(u,r)}).catch(function(){})}
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(V).then(function(c){return Promise.all(CORE.map(function(u){return put(c,u)}))}).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}));
});
self.addEventListener('message',function(e){
  var d=e.data;if(!d||d.type!=='precache'||!Array.isArray(d.urls))return;
  e.waitUntil(caches.open(V).then(function(c){return d.urls.reduce(function(p,u){return p.then(function(){return put(c,u)})},Promise.resolve())}));
});
function netFirst(req){
  return caches.open(V).then(function(c){return c.match(req,{ignoreSearch:true}).then(function(hit){
    var net=fetch(req).then(function(r){if(r&&r.ok)c.put(req,r.clone());return r});
    if(!hit)return net.catch(function(){return c.match('index.html')});
    return Promise.race([net,new Promise(function(ok){setTimeout(function(){ok(hit)},3500)})]).catch(function(){return hit});
  })});
}
function swr(req){
  return caches.open(V).then(function(c){return c.match(req,{ignoreSearch:true}).then(function(hit){
    var net=fetch(req).then(function(r){if(r&&(r.ok||r.type==='opaque'))c.put(req,r.clone());return r}).catch(function(){return hit});
    return hit||net;
  })});
}
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET')return;
  var u=new URL(r.url);
  if(u.origin!==location.origin){if(EXT.test(r.url))e.respondWith(swr(r));return}
  if(u.pathname.indexOf('/_vercel/')===0||u.pathname==='/sw.js')return;
  var html=r.mode==='navigate'||u.pathname==='/'||/\/(index|app)\.html$/.test(u.pathname);
  e.respondWith(html?netFirst(r):swr(r));
});
