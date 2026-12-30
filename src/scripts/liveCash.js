// La tarjeta "Recaudado hoy" del inicio, en la moneda de quien visita. Las cifras de cada país vienen en la página.
import { HOME } from '../lib/prices.js';
import { onPage } from './dom.js';
import { visitorCountry } from './where.js';

onPage('[data-cash]', (card) => {
    const code = visitorCountry();
    if (code === HOME) return;
    const box = JSON.parse(card.dataset.cash)[code];
    for (const item of card.querySelectorAll('[data-cash-value]')) item.textContent = box[item.dataset.cashValue];
});
