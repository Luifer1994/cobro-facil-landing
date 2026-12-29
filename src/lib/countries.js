// Moneda de cada país para la calculadora, la tarjeta y el recibo. `units`: unidades por peso (100 = con centavos).
// Los festivos solo los conocemos en Colombia: en los demás países esa opción se oculta.
const big = [1, 100, 500, 1000];
const small = [1, 25, 50, 100, 500];
const c = (name, symbol, amount, { units = 100, rounding = units === 1 ? big : small, round = units === 1 ? 1000 : 100, locale = 'es-MX' } = {}) => ({ name, symbol, amount, units, rounding, round, locale });
const dot = 'es-CO';

export const countries = {
    CO: c('Colombia (pesos)', '$', 500000, { units: 1, locale: dot }),
    AR: c('Argentina (pesos)', '$', 200000, { units: 1, locale: dot }),
    BO: c('Bolivia (bolivianos)', 'Bs', 2000, { locale: dot }),
    CL: c('Chile (pesos)', '$', 200000, { units: 1, locale: dot }),
    CR: c('Costa Rica (colones)', '₡', 100000, { units: 1, locale: dot }),
    EC: c('Ecuador (dólares)', 'US$', 300),
    SV: c('El Salvador (dólares)', 'US$', 300),
    GT: c('Guatemala (quetzales)', 'Q', 2000),
    HN: c('Honduras (lempiras)', 'L', 5000),
    MX: c('México (pesos)', '$', 5000),
    NI: c('Nicaragua (córdobas)', 'C$', 8000),
    PA: c('Panamá (dólares)', 'US$', 300),
    PY: c('Paraguay (guaraníes)', '₲', 1000000, { units: 1, locale: dot }),
    PE: c('Perú (soles)', 'S/', 1000),
    DO: c('República Dominicana (pesos)', 'RD$', 10000),
    UY: c('Uruguay (pesos)', '$U', 10000, { units: 1, locale: dot, rounding: [1, 10, 50, 100], round: 10 }),
    VE: c('Venezuela (dólares)', 'US$', 200),
};

/** `value` en la unidad mínima (pesos en Colombia, centavos en Ecuador). Sin centavos cuando el valor es entero. */
export function money(value, code = 'CO') {
    const { symbol, units, locale } = countries[code];
    const amount = value / units;
    const decimals = Number.isInteger(amount) ? 0 : 2;
    return `${symbol}\u00a0${amount.toLocaleString(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}`;
}
export const digits = (value) => Number(String(value ?? '').replace(/\D/g, ''));
