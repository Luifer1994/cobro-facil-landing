// Los 18 países para las páginas /paises/. Los datos (moneda, documento, celular, festivos) salen de countries.json;
// aquí solo va lo que es texto: cómo se habla del negocio allá y algunas ciudades.
import table from './countries.json';
import map from './map.json';
import { countries, placeCount } from './countries.js';

const text = {
    AR: ['Créditos personales en cuotas, con la cobranza a domicilio ordenada por cercanía y la caja de cada cobrador cuadrada al final del día.', ['Buenos Aires', 'Córdoba', 'Rosario', 'Mendoza', 'Tucumán']],
    BO: ['Préstamos en bolivianos con cuotas diarias, semanales o mensuales. El cobrador ve su ruta en el celular y tú ves cada pago al momento.', ['Santa Cruz de la Sierra', 'La Paz', 'El Alto', 'Cochabamba']],
    BR: ['Para quien presta y cobra por cuotas en Brasil y trabaja en español. Todo sale en reales, con CPF y con los feriados nacionales.', ['São Paulo', 'Río de Janeiro', 'Manaos', 'Foz de Iguazú']],
    CL: ['Préstamos en cuotas con cobranza en terreno. Cada cobrador sale con su ruta, cobra aunque no tenga señal y entrega la caja cuadrada.', ['Santiago', 'Valparaíso', 'Concepción', 'Antofagasta']],
    CO: ['Para el paga diario, el cobradiario y el que presta semanal o quincenal. La ruta sale ordenada, el recibo va por WhatsApp y la caja se liquida en minutos.', ['Bogotá', 'Medellín', 'Cali', 'Barranquilla', 'Cartagena']],
    CR: ['Préstamos en colones con abonos diarios, semanales o quincenales. Cada abono queda con su hora y su recibo, y el saldo se actualiza solo.', ['San José', 'Alajuela', 'Cartago', 'Limón']],
    DO: ['Para el prestamista que cobra por cuotas y tiene cobradores en la calle. Cada quien ve su ruta y tú sabes cuánto se cobró sin esperar la noche.', ['Santo Domingo', 'Santiago de los Caballeros', 'La Romana', 'San Pedro de Macorís']],
    EC: ['Créditos diarios, semanales o mensuales en dólares y con centavos exactos. El cobrador sigue su ruta y tú ves la cartera desde el computador.', ['Guayaquil', 'Quito', 'Cuenca', 'Santo Domingo', 'Machala']],
    GT: ['Préstamos en quetzales con cobro diario o semanal. Ideal si tienes clientes en mercados y tiendas, y cobradores que los visitan a pie o en moto.', ['Ciudad de Guatemala', 'Mixco', 'Quetzaltenango', 'Escuintla']],
    HN: ['Préstamos en lempiras con cuotas que se calculan solas. El cobrador trabaja aunque no tenga señal y la información sube cuando vuelve.', ['Tegucigalpa', 'San Pedro Sula', 'La Ceiba', 'Choloma']],
    MX: ['Préstamos con abonos diarios, semanales o quincenales y cobranza en campo. Sabes quién abonó hoy, quién va atrasado y cuánto trae cada cobrador.', ['Ciudad de México', 'Guadalajara', 'Monterrey', 'Puebla', 'Tijuana']],
    NI: ['Préstamos en córdobas para quien cobra casa por casa. La app ordena las visitas, guarda cada pago y calcula cuánto debe entregar el cobrador.', ['Managua', 'León', 'Masaya', 'Matagalpa']],
    PA: ['Préstamos en dólares con abonos diarios o quincenales. Todo el equipo trabaja en la misma app y cada pago queda a nombre de quien lo recibió.', ['Ciudad de Panamá', 'San Miguelito', 'Colón', 'David']],
    PE: ['Préstamos diarios, semanales o mensuales en soles. El cobrador ve a quién visitar primero, registra el pago y manda la constancia por WhatsApp.', ['Lima', 'Arequipa', 'Trujillo', 'Chiclayo', 'Piura']],
    PY: ['Préstamos en guaraníes con cobranza diaria o semanal. Los montos grandes se leen fácil y las cuotas salen redondeadas, sin monedas sueltas.', ['Asunción', 'Ciudad del Este', 'Encarnación', 'San Lorenzo']],
    SV: ['Préstamos en dólares con cobro diario, desde montos pequeños y con centavos. Cada cliente tiene su plan, su saldo y su historial.', ['San Salvador', 'Santa Ana', 'San Miguel', 'Soyapango']],
    UY: ['Créditos en pesos uruguayos con cobranza a domicilio. Las cuotas, los atrasos y la caja se calculan solos, y el dueño ve todo desde el computador.', ['Montevideo', 'Salto', 'Paysandú', 'Maldonado']],
    VE: ['Préstamos en dólares o en bolívares: lo eliges al crear tu negocio. El cobrador sale con su ruta y registra cada pago aunque se quede sin señal.', ['Caracas', 'Maracaibo', 'Valencia', 'Barquisimeto']],
};

const slug = (name) => name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replaceAll(' ', '-');
const flag = (code) => String.fromCodePoint(...[...code].map((letter) => 0x1f1a5 + letter.charCodeAt(0)));
const upper = (value) => value.charAt(0).toUpperCase() + value.slice(1);

export const places = Object.entries(countries).map(([code, base]) => {
    const data = table.countries[code];
    const [lead, cities] = text[code];
    const money = data.currencies.map((currency) => table.currencies[currency]);
    return {
        code, ...base, lead, cities, slug: slug(base.place), path: `/paises/${slug(base.place)}/`, flag: flag(code), lang: code === 'BR' ? 'es' : `es-${code}`,
        dial: `+${data.dial}`, wallet: data.wallet, document: data.document.name, documentRule: data.document.rule,
        business: data.business.map(({ type }) => type), zones: data.timezones, currency: money[0].name, symbol: base.symbol,
        currencies: money.map(({ name, symbol }) => `${upper(name)} (${symbol})`), holiday: base.holidays, shape: map.shapes[code],
    };
}).sort((a, b) => a.place.localeCompare(b.place, 'es'));
export { map, placeCount, upper };

/** Los países más cercanos en el mapa. */
export const neighbors = (place, count = 6) => places.filter((other) => other.code !== place.code)
    .map((other) => ({ other, far: Math.hypot(other.shape.c[0] - place.shape.c[0], other.shape.c[1] - place.shape.c[1]) }))
    .sort((a, b) => a.far - b.far).slice(0, count).map(({ other }) => other);
/** Título, descripción e imagen para compartir de la página de un país. */
export const pageOf = ({ place, currency, document, wallet, holiday, path }) => ({
    path, title: `App para prestamistas en ${place} | Cobro Fácil`, og: `App para prestamistas en ${place}`,
    description: `App de préstamos y cobro diario en ${place}: ${currency}, ${document}, ${wallet}, rutas para cobradores, cobro sin internet y cuotas sin ${holiday}.`,
});
