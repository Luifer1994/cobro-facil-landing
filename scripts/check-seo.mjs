// Revisa el sitio construido: node scripts/check-seo.mjs [carpeta]. Sale con error si algo falla.
// Títulos y descripciones (largo y sin repetir), un solo h1, canónica, imagen para compartir, alt, datos
// estructurados, enlaces internos y anclas, y que el sitemap tenga todas las páginas.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.argv[2] ?? 'dist';
const site = 'https://cobrofacil.co';
const errors = [];
const walk = (dir) => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]));
const decode = (s) => s.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
// google*.html es la verificación de Search Console, no una página. No se borra: Google la revisa cada tanto.
const htmls = walk(root).filter((f) => f.endsWith('.html') && !/\/google[0-9a-f]+\.html$/.test(f));
const pages = new Map(htmls.map((f) => [`/${relative(root, f).replace(/index\.html$/, '')}`, readFileSync(f, 'utf8')]));
const sitemap = readFileSync(join(root, 'sitemap-0.xml'), 'utf8');
const seen = { title: new Map(), description: new Map() };
const linked = new Set(['/']);

for (const [path, html] of pages) {
    const fail = (msg) => errors.push(`${path}: ${msg}`);
    const pick = (re) => decode(html.match(re)?.[1] ?? '');
    const noindex = /name="robots" content="noindex/.test(html);
    const title = pick(/<title>([^<]*)</);
    const description = pick(/name="description" content="([^"]*)"/);
    if (title.length < 20 || title.length > 65) fail(`título de ${title.length} caracteres: ${title}`);
    if (!noindex && (description.length < 70 || description.length > 165)) fail(`descripción de ${description.length} caracteres`);
    for (const [kind, value] of [['title', title], ['description', description]]) { if (seen[kind].has(value)) fail(`${kind} repetido con ${seen[kind].get(value)}`); seen[kind].set(value, path); }
    const h1 = html.match(/<h1[\s>]/g)?.length ?? 0;
    if (h1 !== 1) fail(`${h1} h1`);
    const levels = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
    levels.forEach((l, i) => { if (i && l > levels[i - 1] + 1) fail(`salta de h${levels[i - 1]} a h${l}`); });
    if (!noindex && pick(/rel="canonical" href="([^"]*)"/) !== site + path) fail('canónica incorrecta');
    if (!noindex && !sitemap.includes(`<loc>${site}${path}</loc>`)) fail('no está en el sitemap');
    if (noindex && sitemap.includes(`<loc>${site}${path}</loc>`)) fail('noindex dentro del sitemap');
    const og = pick(/property="og:image" content="([^"]*)"/).replace(site, '');
    if (!og || !existsSync(join(root, og)) || !statSync(join(root, og)).isFile()) fail(`falta la imagen ${og}`);
    for (const [img] of html.matchAll(/<img\b[^>]*>/g)) if (!/\balt="[^"]+"/.test(img) || !/\bwidth=/.test(img) || !/\bheight=/.test(img)) fail(`imagen sin alt o sin medidas: ${img.slice(0, 80)}`);
    for (const [, json] of html.matchAll(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)) { try { JSON.parse(json); } catch { fail('JSON-LD inválido'); } }
    for (const [, raw] of html.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)) {
        const href = decode(raw);
        if (!/^[/#]/.test(href)) continue;
        const [target, hash] = [href.split('#')[0] || path, href.split('#')[1]];
        if (target !== path) linked.add(target);
        if (/\.xlsx$/.test(target) && existsSync(join(root, target))) continue;
        if (!pages.has(target)) fail(`enlace roto ${href}`);
        else if (hash && !pages.get(target).includes(`id="${hash}"`)) fail(`ancla que no existe ${href}`);
    }
}
for (const [path, html] of pages) if (!linked.has(path) && !/content="noindex/.test(html)) errors.push(`${path}: ninguna página la enlaza`);
console.log(errors.length ? errors.join('\n') : `Todo bien: ${pages.size} páginas, ${linked.size} enlazadas.`);
process.exit(errors.length ? 1 : 0);
