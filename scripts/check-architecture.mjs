// Guardián de arquitectura de la página: node scripts/check-architecture.mjs. Corre antes de cada build.
//  · Un .astro pinta: su <script> solo importa de src/scripts, y las preguntas y textos largos van en src/data.
//  · src/lib y src/data son cálculo y contenido: no tocan el navegador (eso va en src/scripts).
//  · El servidor se consulta en un solo lugar: src/lib/api.js.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const walk = (dir) => readdirSync(dir).flatMap((name) => (statSync(join(dir, name)).isDirectory() ? walk(join(dir, name)) : [join(dir, name)]));
const withoutComments = (source) => source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
const MAX_COMPONENT = 130;

/** [archivos, qué se busca, mensaje] */
const RULES = [
    [/^src\/(lib|data)\/.+\.js$/, /(?<![.\w])(document|window|localStorage|location)\.|\baddEventListener\(/, 'toca el navegador: va en src/scripts'],
    [/^src\/scripts\/.+\.js$/, /from 'node:/, 'usa Node: lo del build va en src/lib'],
    [/^src\/(?!lib\/api\.js).+\.(js|astro)$/, /\bfetch\(|api\/public/, 'llama al servidor directo: usa fetchPublic o buildData'],
    [/^src\/.+\.astro$/, /\{ q: /, 'tiene preguntas escritas: van en src/data/faqs.js'],
];
const errors = [];
for (const file of walk('src')) {
    if (!/\.(js|astro)$/.test(file)) continue;
    const source = withoutComments(readFileSync(file, 'utf8'));
    for (const [files, pattern, message] of RULES) if (files.test(file) && pattern.test(source)) errors.push(`${file}: ${message}`);
    if (!file.endsWith('.astro')) continue;
    // Los `is:inline` de la cabeza (tema y datos estructurados) tienen que ir en la página: son los únicos con código.
    for (const [, attributes, body] of source.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
        if (!attributes.includes('is:inline') && body.replace(/import '[^']*\/scripts\/[^']+';/g, '').trim()) errors.push(`${file}: su <script> tiene lógica: va en src/scripts`);
    }
    const lines = source.split('\n').length;
    if (lines > MAX_COMPONENT) errors.push(`${file}: ${lines} líneas (máximo ${MAX_COMPONENT}): divídelo`);
}
console.log(errors.length ? errors.join('\n') : 'Arquitectura en regla.');
process.exit(errors.length ? 1 : 0);
