// Vygeneruje web/sitemap.xml ze seznamu sportovců, projektů a akcí v web/content.js.
// Spuštění: node tools/sitemap.js   (po přidání sportovce / projektu / akce, nebo po změně domény)
const fs = require('fs');
const path = require('path');
const SITE = 'https://morgenster95.github.io/pushing-renegades-web/'; // při přechodu na vlastní doménu změnit (i v index.html a robots.txt)
global.window = {};
eval(fs.readFileSync(path.join(__dirname, '../web/content.js'), 'utf8'));
const C = window.CONTENT;
const q = ['', '&page=athletes', '&page=media',
  ...C.athletes.map(a => '&athlete=' + a.slug),
  ...(C.projects || []).map(p => '&project=' + p.slug),
  ...(C.events || []).map(e => '&event=' + e.slug)];
const esc = s => s.replace(/&/g, '&amp;');
let x = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';
for (const u of q) {
  const cs = SITE + '?lang=cs' + u, en = SITE + '?lang=en' + u;
  for (const loc of [cs, en]) x += `  <url><loc>${esc(loc)}</loc><xhtml:link rel="alternate" hreflang="cs" href="${esc(cs)}"/><xhtml:link rel="alternate" hreflang="en" href="${esc(en)}"/></url>\n`;
}
x += '</urlset>\n';
fs.writeFileSync(path.join(__dirname, '../web/sitemap.xml'), x);
console.log(`sitemap.xml: ${q.length * 2} adres`);
