// Imagen de 1200×630 para compartir (WhatsApp, Facebook, X, Google) de cada página, hecha al construir.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { allPages, ogSlug } from '../../lib/pages.js';
import { price } from '../../site.js';

const require = createRequire(`${process.cwd()}/package.json`);
const font = (path) => readFileSync(require.resolve(path));
const fonts = [
    { name: 'Sora', weight: 700, data: font('@fontsource/sora/files/sora-latin-700-normal.woff') },
    { name: 'Jakarta', weight: 600, data: font('@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-600-normal.woff') },
];
const mark = `data:image/svg+xml;base64,${Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path d="M35.3 12.7A16 16 0 1 0 35.3 35.3" fill="none" stroke="#fff" stroke-width="6.4" stroke-linecap="round"/><path d="M16.6 24.6l5.8 5.6 18.1-18.6" fill="none" stroke="#f2b231" stroke-width="6.4" stroke-linecap="round" stroke-linejoin="round"/></svg>').toString('base64')}`;
const h = (type, style, children, props = {}) => ({ type, props: { style, children, ...props } });

export async function getStaticPaths() {
    return (await allPages()).map(({ path, og, shape }) => ({ params: { slug: ogSlug(path) }, props: { og, shape } }));
}

/** Silueta del país, a la derecha del título. */
const outline = ({ box: [x, y, w, h], d }) => `data:image/svg+xml;base64,${Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="390" viewBox="${x} ${y} ${w} ${h}"><path d="${d}" fill="#2f7a5e"/></svg>`).toString('base64')}`;

export async function GET({ props }) {
    const svg = await satori(
        h('div', { width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxSizing: 'border-box', padding: 72, background: '#0c3a2b', color: '#fff', fontFamily: 'Jakarta', position: 'relative' }, [
            h('div', { position: 'absolute', right: -190, top: -300, width: 560, height: 560, borderRadius: 560, border: '62px solid rgba(242,178,49,.13)', display: 'flex' }),
            props.shape && h('img', { position: 'absolute', right: 56, top: 56 }, undefined, { src: outline(props.shape), width: 400, height: 390 }),
            h('div', { display: 'flex', alignItems: 'center', gap: 18, fontFamily: 'Sora', fontSize: 46, letterSpacing: -1.4 }, [
                h('img', {}, undefined, { src: mark, width: 72, height: 72 }), h('div', { display: 'flex' }, 'Cobro'), h('div', { display: 'flex', color: '#f2b231', marginLeft: -6 }, 'Fácil'),
            ]),
            h('div', { display: 'flex', position: 'relative', fontFamily: 'Sora', fontSize: props.shape ? 64 : props.og.length > 46 ? 62 : 74, lineHeight: 1.1, letterSpacing: -2.5, maxWidth: props.shape ? 640 : 980 }, props.og),
            h('div', { display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 28 }, [
                h('div', { display: 'flex', color: '#9fc0b1' }, 'cobrofacil.co'),
                h('div', { display: 'flex', background: '#f2b231', color: '#241a00', borderRadius: 60, padding: '14px 30px' }, props.shape ? 'Rutas, cobros y caja' : `Todo incluido · ${price.label} al mes`),
            ]),
        ].filter(Boolean)),
        { width: 1200, height: 630, fonts },
    );
    return new Response(new Resvg(svg).render().asPng(), { headers: { 'Content-Type': 'image/png' } });
}
