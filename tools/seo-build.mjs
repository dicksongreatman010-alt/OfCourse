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
footer{border-top:1px solid var(--line);padding:26px 0 40px;font-size:14px;color:var(--mut)}footer a{margin-right:14px}
.tbl{width:100%;border-collapse:collapse;font-size:15px}.tbl td,.tbl th{text-align:left;vertical-align:top;padding:9px 8px;border-bottom:1px solid var(--line)}.tbl th{font-size:12px;letter-spacing:1px;text-transform:uppercase;color:var(--mut)}`;
const MARK = '<svg width="34" height="22" viewBox="0 0 40 24" fill="none" stroke-width="3.6" stroke-linecap="round" aria-hidden="true"><path d="M2 19C12 19 14 3 20 3S28 15 38 15" stroke="#4FC3B5"/><path d="M2 19C12 19 13 11 20 11S28 15 38 15" stroke="#FF8A3D"/></svg>';
const OG = SITE + '/og-default.jpg';
function page({ path, title, desc, h1, eyebrow, lead, crumbs, body, appHref, ctaTitle, ctaText, ld }) {
  const url = SITE + path;
  const bc = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c[0], item: SITE + c[1] })) };
  const page = { '@context': 'https://schema.org', '@type': 'WebPage', name: title, url, description: desc, inLanguage: 'en-NG', isPartOf: { '@type': 'WebSite', name: 'OfCourse', url: SITE + '/' }, ...(ld || {}) };
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url}"><meta name="robots" content="index,follow,max-image-preview:large">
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
<footer><div class="w"><a href="/biochemistry/">Biochemistry</a><a href="/physiology/">Physiology</a><a href="/sociology/">Sociology</a><a href="/privacy.html">Privacy Policy</a><p>OfCourse is a free career-guide app for Nigerian university students. Employers, licensing rules and links change, so confirm details with the organisation or regulator before you act on them.</p></div></footer></body></html>`;
}

/* ---------- builders ---------- */
const appLink = (c, hash) => (c.id === 'biochem' ? '/' : `/?c=${c.id}`) + hash;
const li = (a) => a.map((x) => `<li>${esc(x)}</li>`).join('');
function skillCard(c, id, full) {
  const s = c.sMap[id]; if (!s) return '';
  const l = c.learn.skills && c.learn.skills[id];
  return `<div class="card"><h3>${esc(s.title)}</h3><p class="mut small">About ${s.hrs} hours</p><p>${esc(s.why)}</p>${full && l ? `<p>${esc(l.l)}</p>` : ''}<p class="small"><b>First step:</b> ${esc(s.first)}</p></div>`;
}
function fieldPage(c, f) {
  const path = `/${c.slug}/${f.slug}/`;
  let title = `${f.name}: ${c.name} careers in Nigeria`; if (title.length <= 56) title += ' | OfCourse';
  const tries = [`${f.tag} Entry roles, employers, skills and next steps for Nigerian ${c.name} graduates.`, `${f.tag} Roles, employers and skills for Nigerian ${c.name} graduates.`, `${f.tag} A career guide for Nigerian ${c.name} graduates.`];
  const desc = tries.find((t) => t.length <= 155) || tries[2];
  const cert = c.learn.cert && c.learn.cert[f.id];
  const others = c.fields.filter((x) => x.id !== f.id);
  const body = `<h2>What you actually do</h2><ul class="dot">${li(f.does)}</ul>
<h2>A day in the work</h2><p>${esc(f.day)}</p>
<h2>Entry roles</h2><ul class="chips">${li(f.roles)}</ul>
<h2>Where to look in Nigeria</h2><ul class="dot">${li(f.where)}</ul>
<h2>Skills to start with</h2><p class="mut">These core skills matter most for ${esc(f.name.toLowerCase())}.</p>${f.core.map((id) => skillCard(c, id, true)).join('')}
<h2>Skills that help</h2>${f.help.map((id) => skillCard(c, id, false)).join('')}
<h2>Your pathway</h2><ol class="path">${f.path.map((p) => `<li><b>${esc(p[0])}</b><span>${esc(p[1])}</span></li>`).join('')}</ol>
${cert && cert.c && cert.c.length ? `<h2>Certifications worth knowing</h2><table class="tbl"><tr><th>Certificate</th><th>Cost and level</th></tr>${cert.c.map((x) => `<tr><td><b>${esc(x.n)}</b><br><span class="mut small">${esc(x.by)}</span></td><td class="small">${esc(x.cost)}<br><span class="mut">${esc(x.lvl)}</span></td></tr>`).join('')}</table><p class="mut small">Prices and requirements change, so check with the issuer.</p>` : ''}
${cert && cert.lic ? `<h2>Licences and registration in Nigeria</h2><div class="note">${esc(cert.lic)}</div>` : ''}
<h2>Reality check</h2><div class="note">${esc(f.real)}</div>
<h2>Other ${esc(c.name.toLowerCase())} fields</h2><div class="grid">${others.map((x) => `<a class="card" href="/${c.slug}/${x.slug}/"><span class="t">${esc(x.name)}</span><p class="mut small">${esc(x.tag)}</p></a>`).join('')}</div>`;
  return { path, html: page({ path, title, desc, h1: f.name, eyebrow: `${c.name} career guide`, lead: f.tag, crumbs: [['OfCourse', '/'], [c.name, `/${c.slug}/`], [f.name, path]], body, appHref: appLink(c, '#field-' + f.id), ctaTitle: 'Open this roadmap', ctaText: ['Track your skills for this field', 'Open the free OfCourse app to see your readiness, tick off skills and follow the roadmap on your phone.'] }) };
}
function hubPage(c) {
  const path = `/${c.slug}/`;
  const title = `What can you do with a ${c.name} degree in Nigeria?`;
  const desc = `${c.fields.length} career fields for ${c.name} graduates in Nigeria: entry roles, employers, certifications and skills to learn while still in school.`;
  const body = c.intro.map((t) => `<p>${esc(t)}</p>`).join('') +
    `<h2>${c.fields.length} career fields for ${esc(c.name)} graduates</h2><div class="grid">${c.fields.map((f) => `<a class="card" href="/${c.slug}/${f.slug}/"><span class="t">${esc(f.name)}</span><p class="mut small">${esc(f.tag)}</p></a>`).join('')}</div>` +
    `<h2>Skills employers ask for</h2><p class="mut">${c.skills.length} short skills you can start with a phone or laptop:</p><ul class="dot">${c.skills.map((s) => `<li><b>${esc(s.title)}</b>: ${esc(s.why)}</li>`).join('')}</ul>`;
  return { path, html: page({ path, title, desc, h1: `What can you do with a ${c.name} degree in Nigeria?`, eyebrow: `${c.name} students`, lead: `${c.fields.length} fields, the entry roles, the employers and the skills to start now.`, crumbs: [['OfCourse', '/'], [c.name, path]], body, appHref: appLink(c, '#fields'), ctaTitle: 'Find my field', ctaText: [`Not sure which ${c.name.toLowerCase()} field fits you?`, 'Take the quick field match in the free OfCourse app and get a skills roadmap for your best fit.'] }) };
}

/* ---------- write ---------- */
const out = [];
for (const c of courses) {
  const h = hubPage(c); out.push(h);
  c.fields.forEach((f) => out.push(fieldPage(c, f)));
}
const clean = (p) => { try { fs.rmSync(p, { recursive: true, force: true }); } catch (e) {} };
courses.forEach((c) => clean(c.slug));
out.forEach((p) => { const dir = p.path.slice(1); fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(dir + 'index.html', p.html); });
const urls = ['/', ...out.map((p) => p.path), '/privacy.html'];
fs.writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${SITE}${u}</loc><lastmod>${TODAY}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log('pages:', out.length, 'urls in sitemap:', urls.length);
