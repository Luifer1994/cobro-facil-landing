// Países de la calculadora, la tarjeta y el recibo. countries.json es la misma tabla de la API y de la app
// (cobro-facil-api/resources/countries.json): si cambia una, cambian las tres. Aquí no se escribe ningún dato a mano.
import table from './countries.json';

/** `units`: unidades por peso (100 = con centavos). `rounding`, `round` y `min` van en la unidad mínima; `amount`, en pesos. */
const entry = ({ name, currencies, holiday, timezones }) => {
    const { symbol, decimals, locale, roundings, sample, min_loan: min, name: currency } = table.currencies[currencies[0]];
    const units = 10 ** decimals;
    return { place: name, zones: timezones.map(({ id }) => id), name: `${name} (${currency.split(' ')[0]})`, symbol, units, locale, min, amount: (sample * 5) / units, rounding: [...new Set([1, ...roundings])], round: roundings.at(-1), holidays: holiday.split(' ').map((word) => `${word}s`).join(' ') };
};
export const countries = Object.fromEntries(Object.entries(table.countries).map(([code, data]) => [code, entry(data)])
    .sort(([a, x], [b, y]) => (b === 'CO') - (a === 'CO') || x.name.localeCompare(y.name, 'es')));

/** "Argentina, Bolivia, …y Venezuela", para los textos. */
export const placeCount = Object.keys(countries).length;
export const places = new Intl.ListFormat('es', { type: 'conjunction' }).format(Object.values(countries).map(({ place }) => place).sort((a, b) => a.localeCompare(b, 'es')));

/** `value` en la unidad mínima (pesos en Colombia, centavos en Ecuador). Sin centavos cuando el valor es entero. */
export function money(value, code = 'CO') {
    const { symbol, units, locale } = countries[code];
    const amount = value / units;
    const decimals = Number.isInteger(amount) ? 0 : 2;
    return `${symbol}\u00a0${amount.toLocaleString(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}`;
}
export const digits = (value) => Number(String(value ?? '').replace(/\D/g, ''));
