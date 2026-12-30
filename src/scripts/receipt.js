// Recibo de pago: copia lo escrito a la hoja y arma el texto para WhatsApp.
import { countries, digits, money } from '../lib/countries.js';
import { dateKey } from '../lib/loan.js';
import { fill, onPage, shareByWhatsApp } from './dom.js';
import { day } from './loanForm.js';
import { visitorCountry } from './where.js';

const AMOUNTS = ['valor', 'saldo'];
const LINES = [['cliente', 'Recibí de'], ['valor', 'Valor'], ['fecha', 'Fecha'], ['cuota', 'Cuota'], ['medio', 'Forma de pago'], ['saldo', 'Saldo'], ['recibio', 'Recibió']];

onPage('#recibo', (form) => {
    const field = (name) => form.elements.namedItem(name);
    const text = (name) => field(name).value.trim();
    if (!field('fecha').value) field('fecha').value = dateKey(new Date());
    field('pais').value = visitorCountry();

    const update = () => {
        const code = field('pais').value;
        const { units, locale } = countries[code];
        for (const name of AMOUNTS) if (field(name).value) field(name).value = digits(field(name).value).toLocaleString(locale);
        const amount = (name) => (field(name).value ? money(digits(field(name).value) * units, code) : '');
        const values = {
            cliente: text('cliente'), cuota: text('cuota'), medio: text('medio'), recibio: text('recibio'), valor: amount('valor'), saldo: amount('saldo'),
            fecha: field('fecha').value ? day(field('fecha').value, { day: 'numeric', month: 'long', year: 'numeric' }) : '',
        };
        const business = text('negocio');
        fill({ ...values, negocio: business || 'Tu negocio' });
        shareByWhatsApp(['*Recibo de pago*', ...(business ? [business] : []), ...LINES.filter(([key]) => values[key]).map(([key, label]) => `${label}: ${values[key]}`)].join('\n'));
    };
    form.addEventListener('input', update);
    form.addEventListener('change', update);
    form.addEventListener('submit', (event) => event.preventDefault());
    update();
});
