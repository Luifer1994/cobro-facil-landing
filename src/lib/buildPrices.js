// Precio de cada país al construir. En el navegador lo pone al día lib/livePrices.js.
import { price } from '../site.js';
import { buildData } from './buildApi.js';
import { countries } from './countries.js';
import { HOME, priceLabel } from './prices.js';

const { base, countries: prices } = await buildData('prices', (data) => Object.keys(countries).every((code) => data?.countries?.[code]));
if (base.amount !== price.value || base.currency !== price.currency) throw new Error(`El precio de src/site.js (${price.value} ${price.currency}) no es el del servidor (${base.amount} ${base.currency}).`);

/** El precio al mes en ese país, ya escrito. */
export const priceIn = (code = HOME) => priceLabel(code, prices[code]);
