// El precio en la moneda de cada país. Lo convierte el servidor una vez al día (/api/public/prices): aquí solo se escribe.
// Es un aproximado para orientar; el precio es el de site.js, en pesos colombianos.
import { countries, money } from './countries.js';

export const HOME = 'CO';

/** "S/ 81.70", "$ 466 MXN": varios países usan "$", así que ahí va la moneda. En Colombia, sin nada más. */
export function priceLabel(code, { amount, currency }) {
    const text = money(amount, code);
    return code === HOME || !countries[code].symbol.startsWith('$') ? text : `${text}\u00a0${currency}`;
}
