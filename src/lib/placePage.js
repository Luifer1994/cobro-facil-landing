// Todo lo que dice la página de un país (/paises/…), armado con sus datos. La página solo lo pinta.
import { price } from '../site.js';
import { priceIn } from './buildPrices.js';
import { factsOf } from './placeFacts.js';
import { pageOf, upper } from './places.js';
import { HOME } from './prices.js';

/** [ícono, título, texto] */
const features = ({ place, currency, currencies, document, documentRule, dial, wallet, holiday, zones }, { days, year }) => [
    ['icon-[solar--wallet-money-linear]', 'Tu moneda', currencies.length > 1 ? `${currencies.join(' o ')}. La eliges al crear el negocio y todo sale en ella.` : `${currencies[0]}. Cuotas, caja y recibos salen en ${currency}, con el redondeo que uses.`],
    ['icon-[solar--user-id-linear]', `Clientes con ${document}`, `La app sabe cómo es: ${documentRule}. Si ya le prestaste a esa persona, te avisa.`],
    ['icon-[solar--chat-round-dots-linear]', `WhatsApp con ${dial}`, 'Escribes el celular como siempre y el recibo sale con el prefijo correcto.'],
    ['icon-[solar--card-transfer-linear]', `Efectivo y ${wallet}`, 'Creas los medios de pago que uses y la caja separa cuánto entró por cada uno.'],
    ['icon-[solar--calendar-linear]', `${upper(holiday)} de ${place}`, `${days.length} en ${year}. Si la cuota cae en uno, pasa al siguiente día de cobro.`],
    ['icon-[solar--clock-circle-linear]', 'Tu hora local', zones.length > 1 ? `Eliges tu zona: ${zones.map(({ name }) => name).join(', ')}.` : 'La caja abre y cierra con la hora local, aunque estés de viaje.'],
];

const cost = ({ code, place }) => {
    const all = 'al mes por negocio, con todo incluido y sin límite de cobradores.';
    return code === HOME ? `${price.label} ${all}` : `Unos ${priceIn(code)} ${all} Son ${price.long} al cambio del día. Escríbenos por WhatsApp y te decimos cómo pagarlo desde ${place}.`;
};

const questions = (data, { days, work, year }) => {
    const { place, currency, document, dial, holiday } = data;
    return [
        { q: `¿Cobro Fácil funciona en ${place}?`, a: `Sí. Al crear tu negocio se elige ${place} y la app trabaja con ${currency}, ${document}, celulares ${dial} y los ${holiday} del país.` },
        { q: `¿Cuánto cuesta en ${place}?`, a: cost(data) },
        { q: `¿Cuántos ${holiday} hay en ${place} en ${year}?`, a: `Son ${days.length}. Sin domingos ni ${holiday} quedan ${work} días de cobro en el año.` },
        { q: '¿Sirve si el cobrador no tiene internet?', a: 'Sí. Cobra, presta y anota gastos sin señal. Todo queda en el celular con su hora y sube solo cuando vuelve la conexión.' },
        { q: '¿Cobro Fácil presta dinero?', a: 'No. Es un software para negocios que prestan su propio dinero. No entrega créditos ni cobra deudas.' },
    ];
};

/** Encuadre del dibujo del país, con un poco de aire. */
const viewBox = ({ box: [x, y, width, height] }) => {
    const pad = Math.max(width, height) * 0.06;
    return `${x - pad} ${y - pad} ${width + pad * 2} ${height + pad * 2}`;
};

export async function placePage(place) {
    const facts = await factsOf(place);
    return {
        facts, page: pageOf(place), trail: [['/paises/', 'Países'], [place.path, place.place]], about: { '@type': 'Country', name: place.place },
        message: place.code === HOME ? undefined : `Hola, tengo un negocio de préstamos en ${place.place} y quiero usar Cobro Fácil.`,
        calculator: `/calculadora-de-prestamos/?pais=${place.code}`,
        viewBox: viewBox(place.shape), features: features(place, facts), faq: questions(place, facts),
    };
}
