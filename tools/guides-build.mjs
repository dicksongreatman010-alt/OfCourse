// Generates the crawlable career-guide pages, sitemap.xml and robots.txt from the app's own data.
// Run from the repo root:  node tools/seo-build.mjs
import fs from 'fs';
import vm from 'vm';
const SITE = 'https://ofcourse.com.ng';
const TODAY = new Date().toISOString().slice(0, 10);
const read = (p) => fs.readFileSync(p, 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slug = (s) => s.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/* ---------- data ---------- */
const app = read('app.html');
function grab(src, name) {
  const i = src.indexOf('var ' + name + '=[');
  let d = 0, j = src.indexOf('[', i), k = j;
  for (; k < src.length; k++) { const c = src[k]; if (c === '[') d++; else if (c === ']') { d--; if (d === 0) break; } }
  return vm.runInNewContext('(' + src.slice(j, k + 1) + ')');
}
const learnSrc = read('learn.js');
const bioStart = learnSrc.indexOf('var BIO=') + 8;
let depth = 0, bioEnd = bioStart;
for (let i = bioStart; i < learnSrc.length; i++) { const c = learnSrc[i]; if (c === '{') depth++; else if (c === '}') { depth--; if (depth === 0) { bioEnd = i; break; } } }
const BIO = JSON.parse(learnSrc.slice(bioStart, bioEnd + 1));
const jf = (p) => JSON.parse(read(p));

const courses = [
  { id: 'biochem', slug: 'biochemistry', name: 'Biochemistry', fields: grab(app, 'FIELDS'), skills: grab(app, 'SKILLS'), learn: BIO,
    intro: ['A biochemistry degree opens more doors than most students expect, but the doors are not all labelled "biochemist". Hospital and diagnostic labs, food and drink quality control, pharmaceutical manufacturing, research institutes, teaching and data work all hire graduates.',
      'Some routes, such as hospital bench roles, depend on professional registration, so it pays to learn the rules early. These guides cover each field, what the work involves day to day, where Nigerian graduates look, and the skills you can start while still in school.'] },
  { id: 'physio', slug: 'physiology', name: 'Physiology', ...(() => { const d = jf('courses/physio.json'); return { fields: d.fields, skills: d.skills }; })(), learn: jf('courses/physio.learn.json'),
    intro: ['A physiology degree teaches how the body works, which is useful in more places than the lab bench. Graduates work in clinical and diagnostic units, research institutes, universities, fitness and wellness, health business, and further study.',
      'Some of these routes are regulated and some are not, so the guides say clearly where you need to check with a council or employer. Each one covers the work, where Nigerian graduates look and the skills you can start building now.'] },
  { id: 'sociology', slug: 'sociology', name: 'Sociology', ...(() => { const d = jf('courses/sociology.json'); return { fields: d.fields, skills: d.skills }; })(), learn: jf('courses/sociology.learn.json'),
    intro: ['A sociology degree trains you to understand people and systems, and employers in research, development, public service, HR and media look for exactly that. The difference between a graduate who is hired and one who waits is usually a few practical skills.',
      'These guides cover each field, what the work involves day to day, where Nigerian graduates look and the skills you can start learning while still in school.'] },
];
for (const c of courses) {
  c.sMap = Object.fromEntries(c.skills.map((s) => [s.id, s]));
  const used = new Set();
  c.fields.forEach((f) => { let s = slug(f.name); while (used.has(s)) s += '-2'; used.add(s); f.slug = s; });
}

/* ---------- page shell ---------- */
const CSS = `:root{--bg:#F6F8F7;--card:#fff;--ink:#14201E;--mut:#4F615C;--line:#D5E0DC;--teal:#0B6B63;--soft:#E3F1EE;--or:#FF8A3D;--dk:#0B1413}
@media(prefers-color-scheme:dark){:root{--bg:#0A1211;--card:#101B19;--ink:#E6F0ED;--mut:#9DB3AD;--line:#223532;--teal:#4FC3B5;--soft:#12302C}}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}body{margin:0;background:var(--bg);color:var(--ink);font:400 17px/1.65 system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif}
a{color:var(--teal)}.w{max-width:760px;margin:0 auto;padding:0 20px}
header.top{background:var(--dk);color:#F3EEE3}header.top .w{display:flex;align-items:center;justify-content:space-between;height:62px}
.logo{display:flex;align-items:center;gap:9px;color:#F3EEE3;text-decoration:none;font-weight:800;font-size:19px;letter-spacing:-.2px}
.btn{display:inline-block;background:var(--or);color:#14120F;font-weight:700;text-decoration:none;padding:13px 22px;border-radius:12px;font-size:16px}
.btn.sm{padding:9px 16px;font-size:14px;border-radius:10px}
.hero{background:var(--dk);color:#F3EEE3;padding:30px 0 40px}.hero .w{padding-top:6px}
.eyebrow{font:700 12px/1 system-ui,sans-serif;letter-spacing:2.2px;text-transform:uppercase;color:var(--or)}
h1{font-size:clamp(28px,6.4vw,42px);line-height:1.15;margin:12px 0 12px;letter-spacing:-.5px;font-weight:800}
.lead{font-size:18px;color:#B9CCC7;margin:0 0 22px}
nav.bc{font-size:14px;margin:18px 0 0;color:#7FA39C}nav.bc a{color:#9FD8CF;text-decoration:none}nav.bc span{margin:0 6px}
main{padding:10px 0 40px}h2{font-size:24px;line-height:1.25;margin:40px 0 12px;letter-spacing:-.3px}h3{font-size:18px;margin:0 0 4px}
ul.dot{padding-left:20px;margin:0}ul.dot li{margin:0 0 8px}.chips{display:flex;flex-wrap:wrap;gap:8px;list-style:none;padding:0;margin:0}.chips li{background:var(--soft);color:var(--teal);font-weight:600;font-size:15px;padding:7px 13px;border-radius:999px}
.card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px 18px;margin:0 0 12px}.card p{margin:6px 0 0}.mut{color:var(--mut)}.small{font-size:15px}
.note{background:var(--soft);border-left:5px solid var(--or);border-radius:0 12px 12px 0;padding:14px 18px}
ol.path{list-style:none;padding:0;margin:0}ol.path li{display:grid;grid-template-columns:110px 1fr;gap:10px;padding:12px 0;border-bottom:1px solid var(--line)}ol.path b{color:var(--teal)}
@media(max-width:520px){ol.path li{grid-template-columns:1fr;gap:2px}}
.grid{display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(250px,1fr))}.grid a.card{text-decoration:none;color:inherit;display:block}.grid a.card:hover{border-color:var(--teal)}
.grid .t{font-weight:700;font-size:17px;color:var(--ink)}.cta{background:var(--dk);color:#F3EEE3;border-radius:18px;padding:26px 24px;margin:40px 0 0}.cta h2{margin:0 0 8px;color:#F3EEE3}.cta p{margin:0 0 18px;color:#B9CCC7}
footer{border-top:1px solid var(--line);padding:26px 0 40px;font-size:14px;color:var(--mut)}footer a{display:inline-block;margin:0 14px 6px 0}
.tbl{width:100%;border-collapse:collapse;font-size:15px}.tbl td,.tbl th{text-align:left;vertical-align:top;padding:9px 8px;border-bottom:1px solid var(--line)}.tbl th{font-size:12px;letter-spacing:1px;text-transform:uppercase;color:var(--mut)}`;
const MARK = '<svg width="34" height="22" viewBox="0 0 40 24" fill="none" stroke-width="3.6" stroke-linecap="round" aria-hidden="true"><path d="M2 19C12 19 14 3 20 3S28 15 38 15" stroke="#4FC3B5"/><path d="M2 19C12 19 13 11 20 11S28 15 38 15" stroke="#FF8A3D"/></svg>';
const OG = SITE + '/og-default.jpg';
function page({ path, title, desc, h1, eyebrow, lead, crumbs, body, appHref, ctaTitle, ctaText, ld }) {
  const url = SITE + path;
  const bc = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c[0], item: SITE + c[1] })) };
  const page = { '@context': 'https://schema.org', '@type': 'WebPage', name: title, url, description: desc, inLanguage: 'en-NG', isPartOf: { '@type': 'WebSite', name: 'OfCourse', url: SITE + '/' }, ...(ld || {}) };
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="icon" href="/favicon.ico" sizes="any"><link rel="icon" type="image/png" sizes="48x48" href="/favicon-48.png"><link rel="icon" type="image/png" sizes="96x96" href="/favicon-96.png"><link rel="icon" type="image/png" sizes="192x192" href="/favicon-192.png"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="canonical" href="${url}"><meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#0B6B63"><link rel="icon" type="image/png" href="/favicon-32.png"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:type" content="article"><meta property="og:site_name" content="OfCourse"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${OG}"><meta property="og:locale" content="en_NG">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${OG}">
<script type="application/ld+json">${JSON.stringify([page, bc]).replace(/</g, '\\u003c')}</script>
<style>${CSS}</style></head><body>
<header class="top"><div class="w"><a class="logo" href="/">${MARK}OfCourse</a><a class="btn sm" href="${appHref}">Open the app</a></div></header>
<section class="hero"><div class="w"><nav class="bc" aria-label="Breadcrumb">${crumbs.map((c, i) => (i === crumbs.length - 1 ? `<span style="margin:0">${esc(c[0])}</span>` : `<a href="${c[1]}">${esc(c[0])}</a><span>/</span>`)).join('')}</nav>
<div class="eyebrow" style="margin-top:20px">${esc(eyebrow)}</div><h1>${esc(h1)}</h1><p class="lead">${esc(lead)}</p><a class="btn" href="${appHref}">${esc(ctaTitle)}</a></div></section>
<main><div class="w">${body}
<div class="cta"><h2>${esc(ctaText[0])}</h2><p>${esc(ctaText[1])}</p><a class="btn" href="${appHref}">${esc(ctaTitle)}</a></div></div></main>
<footer><div class="w"><a href="/biochemistry/">Biochemistry</a><a href="/physiology/">Physiology</a><a href="/sociology/">Sociology</a><a href="/guides/">Guides</a><a href="/privacy.html">Privacy Policy</a><p>OfCourse is a free career-guide app for Nigerian university students. Employers, licensing rules and links change, so confirm details with the organisation or regulator before you act on them.</p></div></footer></body></html>`;
}

/* ---------- builders ---------- */
const appLink = (c, hash) => (c.id === 'biochem' ? '/' : `/?c=${c.id}`) + hash;

/* ---------- guides ---------- */
import { guides as hand, CHECKED } from './guides-content.mjs';
const licOf = (c, f) => { const x = c.learn && c.learn.cert && c.learn.cert[f.id]; return x && x.lic; };
function degree(c, o) {
  const secs = [{ h: o.introH, p: o.intro }];
  c.fields.forEach((f) => {
    const lic = licOf(c, f);
    secs.push({ h: f.name, p: [f.tag, 'A typical day: ' + f.day], ul: ['Entry roles: ' + f.roles.join('; '), 'Where Nigerian graduates look: ' + f.where.join('; ')], more: lic ? ['Licences and rules: ' + lic] : [], link: `/${c.slug}/${f.slug}/` });
  });
  secs.push({ h: 'How to choose', p: o.choose });
  return { slug: o.slug, title: o.title, desc: o.desc, h1: o.h1, lead: o.lead, group: 'Course careers', checked: false, app: [c.id === 'biochem' ? '/' : `/?c=${c.id}`, '#fields'], course: c, sections: secs, faq: o.faq };
}
const C = Object.fromEntries(courses.map((c) => [c.id, c]));
const all = [
  degree(C.biochem, { slug: 'biochemistry-graduate-jobs-in-nigeria', title: 'Biochemistry graduate jobs in Nigeria: 8 career paths', desc: 'Eight career paths for Nigerian biochemistry graduates: roles, employers, licensing rules and the skills to start learning while still in school.', h1: 'Biochemistry graduate jobs in Nigeria: 8 career paths', lead: 'What you can do with a biochemistry degree in Nigeria, with entry roles, typical employers and the rules to check for each path.',
    introH: 'A degree with more routes than the title suggests', intro: ['Biochemistry sits between biology and chemistry, and employers in health, manufacturing, research and data all use people who understand both. Most graduates know the hospital laboratory route. Fewer see the routes into quality control, regulatory work, bioinformatics or science writing.', 'Below are eight paths. Each lists entry roles and places to look, taken from the OfCourse field guides. Employers, adverts and rules change, so treat names as starting points and confirm current requirements before you apply.'],
    choose: ['Do not pick on job title alone. Ask three questions: what would I do all day, what do I need to learn first, and who can I speak to this month? The OfCourse field-match quiz and the roadmap for each field help you answer them.', 'Use SIWES to test one path, then use NYSC and your final-year project to test another. A path that still interests you after real work is the one to commit to.'],
    faq: [['What can I do with a biochemistry degree in Nigeria?', 'Common routes are clinical and diagnostic laboratories, pharmaceutical and food quality control, biotech and molecular research, bioinformatics, regulatory work, academia and science writing.'], ['Can a biochemistry graduate work in a hospital laboratory?', 'Some roles are open to them, but bench roles that need MLSCN registration generally go to medical laboratory science graduates. Check each employer\'s advert and the council rules.']] }),
  degree(C.physio, { slug: 'physiology-graduate-jobs-in-nigeria', title: 'Physiology graduate jobs in Nigeria: 6 career paths', desc: 'Six career paths for Nigerian physiology graduates: clinical units, research, teaching, wellness, health sales and further study, with rules to check.', h1: 'Physiology graduate jobs in Nigeria: 6 career paths', lead: 'Where a physiology degree can take you in Nigeria, what the entry roles look like and which routes are regulated.',
    introH: 'A degree about how the body works', intro: ['Physiology is the study of how the body functions, and graduates use it in clinics, research units, universities, gyms, and health companies. Unlike some health courses, physiology is not tied to one licensed profession, so the route you take depends on the skills and experience you build.', 'The six paths below come from the OfCourse field guides. Each lists entry roles, places to look and a note on regulation. Check each employer\'s current requirements, since adverts and rules change.'],
    choose: ['Start with what you enjoyed: patient contact, lab work, teaching, coaching or selling. Then look for one person in that area and ask what their first year looked like.', 'If you may switch into a regulated profession such as medicine, nursing, laboratory science or physiotherapy, read that council\'s entry rules early, before you commit time and money.'],
    faq: [['What jobs can a physiology graduate get in Nigeria?', 'Clinical and diagnostic units, research institutes, teaching and academia, fitness and wellness, health business and sales, and postgraduate study.'], ['Is physiology a regulated profession in Nigeria?', 'Physiology graduates are not registered as a health profession by a Nigerian council in the way medical laboratory scientists are. Always ask the employer what supervision and registration a role needs.']] }),
  degree(C.sociology, { slug: 'sociology-graduate-jobs-in-nigeria', title: 'Sociology graduate jobs in Nigeria: 7 career paths', desc: 'Seven career paths for Nigerian sociology graduates: research, NGOs, social work, HR, policy, justice, media and academia, with skills to start now.', h1: 'Sociology graduate jobs in Nigeria: 7 career paths', lead: 'What a sociology degree can lead to in Nigeria: entry roles, typical employers and the skills that turn the degree into a job.',
    introH: 'A degree that trains you to read people and systems', intro: ['Sociology teaches you to study communities, institutions and behaviour. Employers in research, development, public service, human resources and media look for exactly that, but the degree rarely names the job, so you must.', 'The seven paths below come from the OfCourse field guides. Each lists entry roles, places to look and the rules to check. Adverts and regulations change, so confirm current requirements before you apply.'],
    choose: ['Pick the path where you can produce visible work. Research needs a survey or analysis you have run. Development work needs a project report. HR and media need a portfolio or sample. A small real piece of work beats a long list of courses.', 'Learn one data skill, such as Excel or SPSS, and one writing skill. They help in every path.'],
    faq: [['What can I do with a sociology degree in Nigeria?', 'Research and data work, NGOs and development, social welfare, human resources, public policy and civil service, justice and security support, media and communication, and academia.'], ['Do sociology graduates need a licence?', 'Most routes need none, but social work, HR bodies and teaching have their own rules. Check the relevant body\'s current requirements.']] }),
  ...hand.map((g) => ({ ...g, course: null })),
];

const li = (a) => a.map((x) => `<li>${esc(x)}</li>`).join('');
const gpath = (g) => `/guides/${g.slug}/`;
const dateMod = TODAY;
function body(g) {
  let h = '';
  if (g.checked) h += `<p class="note small"><b>${esc(CHECKED)}</b> Rules, fees and dates change, so confirm with the official source before you act.</p>`;
  for (const s of g.sections) {
    h += `<h2 id="${slug(s.h)}"><span class="n"></span>${esc(s.h)}</h2>`;
    (s.p || []).forEach((p) => (h += `<p>${esc(p)}</p>`));
    if (s.ul && s.ul.length) h += `<ul class="ticks">${li(s.ul)}</ul>`;
    (s.more || []).forEach((p) => (h += `<p class="mut small">${esc(p)}</p>`));
    if (s.link) h += `<p><a href="${s.link}">Read the full ${esc(s.h)} guide</a></p>`;
  }
  h += '<h2 id="common-questions"><span class="n"></span>Common questions</h2>' + g.faq.map((q) => `<details class="faq"><summary>${esc(q[0])}</summary><p>${esc(q[1])}</p></details>`).join('');
  const rel = all.filter((x) => x !== g).slice(0, 3);
  h += '<h2 id="keep-reading"><span class="n"></span>Keep reading</h2><div class="grid">' + rel.map((x) => `<a class="card" href="${gpath(x)}"><span class="t">${esc(x.h1)}</span><p class="mut small">${esc(x.lead)}</p></a>`).join('') + '</div>';
  return h;
}
const words = (g) => body(g).replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;

const XCSS = `
.js .rv{opacity:0;transform:translateY(22px);transition:opacity .7s cubic-bezier(.2,.7,.2,1),transform .7s cubic-bezier(.2,.7,.2,1);transition-delay:var(--d,0s)}.js .rv.in{opacity:1;transform:none}
#bar{position:fixed;top:0;left:0;height:4px;width:100%;transform:scaleX(0);transform-origin:0 50%;background:linear-gradient(90deg,#4FC3B5,#FF8A3D);z-index:50}
.hero{position:relative;overflow:hidden;background:radial-gradient(120% 90% at 85% -10%,#12433F 0,#0B1413 60%)}.hero .w{position:relative;z-index:2}
.orb{position:absolute;border-radius:50%;filter:blur(50px);opacity:.5;z-index:1;pointer-events:none}.o1{width:260px;height:260px;background:#0B6B63;right:-70px;top:-60px;animation:fl 11s ease-in-out infinite}.o2{width:200px;height:200px;background:#FF8A3D;opacity:.28;left:-60px;bottom:-80px;animation:fl 14s ease-in-out infinite reverse}
@keyframes fl{50%{transform:translate(26px,22px) scale(1.12)}}
.hp{position:absolute;left:0;right:0;bottom:0;width:100%;height:90px;z-index:1;opacity:.55}.hp path{fill:none;stroke-width:3;stroke-linecap:round;stroke-dasharray:900;stroke-dashoffset:900;animation:dr 3.2s .4s ease forwards}.hp .a{stroke:#4FC3B5}.hp .b{stroke:#FF8A3D;animation-delay:.9s}
@keyframes dr{to{stroke-dashoffset:0}}
.hero .eyebrow,.hero h1,.hero .lead,.hero .btn{animation:up .8s cubic-bezier(.2,.7,.2,1) both}.hero h1{animation-delay:.12s}.hero .lead{animation-delay:.24s}.hero .btn{animation-delay:.36s}
@keyframes up{from{opacity:0;transform:translateY(20px)}}
.hero .btn,.cta .btn{box-shadow:0 8px 24px -8px rgba(255,138,61,.7);transition:transform .2s,box-shadow .2s}.hero .btn:hover,.cta .btn:hover{transform:translateY(-2px);box-shadow:0 12px 28px -8px rgba(255,138,61,.9)}
.meta{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0 0}.meta span{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);color:#CFE3DE;font-size:13px;padding:5px 11px;border-radius:999px}
nav.toc{position:sticky;top:0;z-index:40;background:color-mix(in srgb,var(--bg) 88%,transparent);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}nav.toc .w{display:flex;gap:8px;overflow-x:auto;padding-top:10px;padding-bottom:10px;scrollbar-width:none}nav.toc .w::-webkit-scrollbar{display:none}
nav.toc a{white-space:nowrap;text-decoration:none;font-size:14px;font-weight:600;color:var(--mut);background:var(--card);border:1px solid var(--line);padding:6px 13px;border-radius:999px;transition:all .2s}nav.toc a.on,nav.toc a:hover{background:var(--teal);color:#fff;border-color:var(--teal)}
main{counter-reset:sec}h2{counter-increment:sec;display:flex;align-items:center;gap:12px;scroll-margin-top:70px}h2 .n{flex:none;width:34px;height:34px;border-radius:11px;background:linear-gradient(135deg,var(--teal),#4FC3B5);color:#fff;font:800 15px/34px system-ui,sans-serif;text-align:center;box-shadow:0 6px 14px -6px var(--teal)}h2 .n::before{content:counter(sec)}
ul.ticks{list-style:none;padding:0;margin:14px 0 0;display:grid;gap:10px}ul.ticks li{position:relative;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:13px 16px 13px 46px;transition:transform .25s,border-color .25s,box-shadow .25s}ul.ticks li::before{content:"";position:absolute;left:15px;top:15px;width:20px;height:20px;border-radius:50%;background:var(--soft) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M5.5 10.5l3 3 6-7' fill='none' stroke='%230B6B63' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/20px}
ul.ticks li:hover{transform:translateX(4px);border-color:var(--teal);box-shadow:0 8px 20px -12px var(--teal)}
.note{border-radius:14px;border-left-width:6px;animation:pulse 3.5s ease-in-out infinite}@keyframes pulse{50%{box-shadow:0 0 0 6px rgba(255,138,61,.12)}}
details.faq{background:var(--card);border:1px solid var(--line);border-radius:14px;margin:0 0 10px;overflow:hidden;transition:border-color .2s}details.faq[open]{border-color:var(--teal)}
details.faq summary{cursor:pointer;list-style:none;padding:15px 48px 15px 18px;font-weight:700;position:relative}details.faq summary::-webkit-details-marker{display:none}details.faq summary::after{content:"+";position:absolute;right:16px;top:50%;transform:translateY(-50%);width:26px;height:26px;border-radius:50%;background:var(--soft);color:var(--teal);text-align:center;line-height:26px;transition:transform .3s}details.faq[open] summary::after{transform:translateY(-50%) rotate(45deg)}
details.faq p{margin:0;padding:0 18px 16px;color:var(--mut);animation:up .4s both}
.grid a.card{transition:transform .25s,box-shadow .25s,border-color .25s}.grid a.card:hover{transform:translateY(-4px);box-shadow:0 14px 28px -16px var(--teal)}
.card{border-radius:16px}.cta{position:relative;overflow:hidden;background:radial-gradient(100% 120% at 100% 0,#12433F,#0B1413 65%)}.cta::before{content:"";position:absolute;width:220px;height:220px;right:-60px;top:-80px;border-radius:50%;background:#FF8A3D;opacity:.2;filter:blur(40px);animation:fl 9s ease-in-out infinite}.cta>*{position:relative}
#top{position:fixed;right:16px;bottom:18px;width:46px;height:46px;border-radius:50%;border:0;background:var(--teal);color:#fff;font-size:20px;box-shadow:0 8px 20px -6px rgba(0,0,0,.5);opacity:0;transform:translateY(16px);transition:.3s;pointer-events:none;z-index:45}#top.show{opacity:1;transform:none;pointer-events:auto}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}.js .rv{opacity:1;transform:none}.hp path{stroke-dashoffset:0}}
`;
const XJS = `(function(){var d=document,r=d.documentElement;r.classList.add('js');var bar=d.getElementById('bar'),top=d.getElementById('top');
var els=[].slice.call(d.querySelectorAll('main h2,main .card,main ul.ticks li,main details.faq,main .note,main p,.cta'));els.forEach(function(e,i){e.classList.add('rv');e.style.setProperty('--d',((i%4)*0.06)+'s')});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{rootMargin:'0px 0px -8% 0px'});els.forEach(function(e){io.observe(e)})}else els.forEach(function(e){e.classList.add('in')});
var links=[].slice.call(d.querySelectorAll('nav.toc a')),secs=links.map(function(a){return d.getElementById(a.getAttribute('href').slice(1))});
function on(){var h=r.scrollHeight-innerHeight,y=scrollY;bar.style.transform='scaleX('+(h>0?Math.min(1,y/h):0)+')';top.classList.toggle('show',y>700);var cur=-1;secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<120)cur=i});links.forEach(function(a,i){a.classList.toggle('on',i===cur)});if(cur>-1&&links[cur].scrollIntoView&&!on.l){}}
var t=0;addEventListener('scroll',function(){if(!t){t=requestAnimationFrame(function(){t=0;on()})}},{passive:true});on();
top.addEventListener('click',function(){scrollTo({top:0,behavior:'smooth'})});
setTimeout(function(){els.forEach(function(e){var b=e.getBoundingClientRect();if(b.top<innerHeight)e.classList.add('in')})},60);
})();`;
function enhance(html, g) {
  const toc = g.sections.filter((s) => s.h).map((s) => `<a href="#${slug(s.h)}">${esc(s.h)}</a>`).join('') + '<a href="#common-questions">FAQ</a>';
  const mins = g.hub ? 0 : Math.max(3, Math.round(words(g) / 200));
  const hp = '<svg class="hp" viewBox="0 0 400 90" preserveAspectRatio="none" aria-hidden="true"><path class="a" d="M0 70C70 70 90 20 160 20S250 60 320 50 380 30 400 30"/><path class="b" d="M0 80C80 80 110 45 180 45S260 75 330 66 385 55 400 55"/></svg>';
  return html
    .replace('</style>', XCSS + '</style>')
    .replace('<body>', '<body><div id="bar"></div>')
    .replace('<section class="hero"><div class="w">', '<section class="hero"><div class="orb o1"></div><div class="orb o2"></div>' + hp + '<div class="w">')
    .replace('<div class="eyebrow" style="margin-top:20px">', `${g.hub ? '' : `<div class="meta"><span>${mins} min read</span>${g.checked ? '<span>Checked Dec 2026</span>' : ''}<span>Free</span></div>`}<div class="eyebrow" style="margin-top:14px">`)
    .replace('<main>', g.hub ? '<main>' : `<nav class="toc" aria-label="On this page"><div class="w">${toc}</div></nav><main>`)
    .replace('</body>', `<button id="top" aria-label="Back to top">↑</button><script>${XJS}</script></body>`);
}
const pages = all.map((g) => ({
  path: gpath(g), w: words(g),
  html: enhance(page({ path: gpath(g), title: g.title, desc: g.desc, h1: g.h1, eyebrow: g.group, lead: g.lead, crumbs: [['OfCourse', '/'], ['Guides', '/guides/'], [g.title, gpath(g)]], body: body(g), appHref: g.app[0] + g.app[1] || '/', ctaTitle: 'Open the free app', ctaText: ['Find your path, step by step', 'OfCourse is a free career-guide app for Nigerian students: field guides, skills roadmaps, a CV builder and interview practice.'],
    ld: { '@type': 'Article', headline: g.h1, datePublished: '2026-12-28', dateModified: dateMod, author: { '@type': 'Organization', name: 'OfCourse' }, publisher: { '@type': 'Organization', name: 'OfCourse' }, mainEntityOfPage: SITE + gpath(g) } }), g),
}));
const groups = ['Course careers', 'SIWES and internships', 'CV, interviews and first job', 'Skills and certificates'];
const hubBody = groups.map((gr) => { const a = all.filter((g) => g.group === gr); return a.length ? `<h2>${esc(gr)}</h2><div class="grid">${a.map((g) => `<a class="card" href="${gpath(g)}"><span class="t">${esc(g.h1)}</span><p class="mut small">${esc(g.lead)}</p></a>`).join('')}</div>` : ''; }).join('');
pages.push({ path: '/guides/', w: 0, html: enhance(page({ path: '/guides/', title: 'Career guides for Nigerian students | OfCourse', desc: 'Free guides on graduate jobs, SIWES, NYSC, CVs, interviews and skills for Nigerian university students.', h1: 'Career guides for Nigerian students', eyebrow: 'Guides', lead: 'Plain-language guides on jobs, SIWES, NYSC, CVs, interviews and skills.', crumbs: [['OfCourse', '/'], ['Guides', '/guides/']], body: hubBody, appHref: '/', ctaTitle: 'Open the free app', ctaText: ['Find your path, step by step', 'OfCourse is a free career-guide app for Nigerian students.'] }), { hub: true, sections: [] }) });
fs.rmSync('guides', { recursive: true, force: true });
pages.forEach((p) => { const d = p.path.slice(1); fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(d + 'index.html', p.html); });
let sm = fs.readFileSync('sitemap.xml', 'utf8').replace(/<url><loc>[^<]*\/guides\/[^<]*<\/loc>[^\n]*\n?/g, '');
sm = sm.replace('</urlset>', pages.map((p) => `<url><loc>${SITE}${p.path}</loc><lastmod>${TODAY}</lastmod></url>`).join('\n') + '\n</urlset>');
fs.writeFileSync('sitemap.xml', sm);
pages.forEach((p) => console.log(p.w, p.path, p.html.match(/<title>(.*?)<\/title>/)[1].length));
