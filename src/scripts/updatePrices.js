import { fetchPublic } from '../lib/api.js';
import { HOME, priceLabel } from '../lib/prices.js';
import { visitorCountry } from './where.js';

let request;

/** Cada `[data-price]` lleva el código de su país; vacío es el de quien visita. Sin respuesta se queda lo que ya dice la página. */
export async function updatePrices(nodes) {
    const here = visitorCountry();
    const pending = nodes.map((node) => [node, node.dataset.price || here]).filter(([, code]) => code !== HOME);
    if (!pending.length) return;
    try {
        const { countries } = await (request ??= fetchPublic('prices'));
        for (const [node, code] of pending) if (countries[code]) node.textContent = priceLabel(code, countries[code]);
        // Los textos que solo aplican fuera de Colombia (.if-abroad en global.css).
        if (here !== HOME && countries[here]) document.documentElement.dataset.abroad = here;
    } catch { request = undefined; }
}
