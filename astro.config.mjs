import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// lastmod real de cada guía (published/updated del archivo). Las demás páginas no lo llevan: una fecha inventada
// en cada build hace que Google deje de creerle al sitemap.
const guides = new Map(readdirSync('./src/content/guias').filter((f) => f.endsWith('.md')).map((file) => {
    const text = readFileSync(`./src/content/guias/${file}`, 'utf8');
    const date = text.match(/^updated: *(\S+)/m)?.[1] ?? text.match(/^published: *(\S+)/m)?.[1];
    return [`/guias/${file.replace(/\.md$/, '')}/`, date];
}));

// "$ 80.000" con espacio duro en las guías: el signo nunca queda solo al final de una línea.
const hardMoney = () => function walk(node) {
    if (node.type === 'text') node.value = node.value.replace(/\$ (?=\d)/g, '$\u00a0');
    node.children?.forEach(walk);
};

// Las tablas anchas se desplazan dentro de su caja en el celular; con tabindex también se puede con el teclado.
const scrollableTables = () => (tree) => {
    tree.children = tree.children.map((node) => (node.tagName === 'table'
        ? { type: 'element', tagName: 'div', properties: { className: ['table-scroll'], tabIndex: 0, role: 'region', ariaLabel: 'Tabla' }, children: [node] }
        : node));
};

export default defineConfig({
    markdown: { rehypePlugins: [hardMoney, scrollableTables] },
    site: 'https://cobrofacil.co',
    trailingSlash: 'always',
    prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
    build: { inlineStylesheets: 'always' },
    integrations: [sitemap({
        serialize(item) {
            const date = guides.get(new URL(item.url).pathname);
            return date ? { ...item, lastmod: new Date(date).toISOString() } : item;
        },
    })],
    server: { host: true, port: 4012 },
    vite: { plugins: [tailwindcss()] },
});
