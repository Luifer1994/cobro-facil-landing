// Formulario de préstamo que comparten la calculadora y la tarjeta de cobro (components/LoanForm.astro).
import { countries, digits, money } from '../lib/countries.js';
import { holidaysOf, loadHolidays } from './holidays.js';
import { dateKey, parseDate, schedule } from '../lib/loan.js';
import { visitorCountry } from './where.js';

export const day = (key, style) => parseDate(key).toLocaleDateString('es-CO', style).replaceAll('.', '');

/** Llama `render(plan)` con cada cambio válido. `plan.rows` son las cuotas y `plan.money` da formato en la moneda elegida. */
export function bindLoanForm(form, render, maxCuotas = 400) {
    const field = (name) => form.elements.namedItem(name);
    const [pais, amount, rounding, holidays] = ['pais', 'monto', 'redondeo', 'festivos'].map(field);
    const error = form.querySelector('[role=alert]');
    const note = form.querySelector('[data-holidays-note]');
    if (!field('inicio').value) field('inicio').value = dateKey(new Date());

    const setCountry = () => {
        const country = countries[pais.value];
        amount.value = country.amount.toLocaleString(country.locale);
        rounding.replaceChildren(...country.rounding.map((r) => new Option(r === 1 ? 'Sin redondeo' : money(r, pais.value), r, false, r === country.round)));
        form.querySelector('[data-holidays]').textContent = country.holidays;
    };
    const update = () => {
        const code = pais.value;
        const { units, min, holidays: word } = countries[code];
        const monto = digits(amount.value);
        const tasa = Number(field('tasa').value.trim().replace(',', '.') || NaN);
        const cuotas = Number(field('cuotas').value.trim());
        const [bad, message] = monto * units < min || monto > 1e10 ? ['monto', `Escribe un monto desde ${money(min, code)}.`]
            : !(tasa >= 0 && tasa <= 1000) ? ['tasa', 'Escribe el interés en porcentaje, por ejemplo 10.']
            : !(Number.isInteger(cuotas) && cuotas >= 1 && cuotas <= maxCuotas) ? ['cuotas', `Las cuotas van de 1 a ${maxCuotas}.`]
            : !field('inicio').value ? ['inicio', 'Elige la fecha del préstamo.'] : ['', ''];
        error.textContent = message;
        for (const name of ['monto', 'tasa', 'cuotas', 'inicio']) field(name).setAttribute('aria-invalid', String(name === bad));
        if (bad) return;
        const skipHolidays = holidays.checked;
        const holidayName = (key) => holidaysOf(code, Number(key.slice(0, 4)))?.get(key) ?? null;
        const plan = schedule({ monto: monto * units, tasa, cuotas, frecuencia: field('frecuencia').value, inicio: field('inicio').value, redondeo: Number(rounding.value), offDays: field('domingos').checked ? [0] : [], skipHolidays, holidayName });
        const [first, last] = [plan.inicio, plan.fin].map((key) => Number(key.slice(0, 4)));
        const years = Array.from({ length: last - first + 1 }, (_, i) => first + i);
        // Al llegar los festivos el plan se alarga y puede entrar en otro año: por eso se vuelve a revisar.
        if (skipHolidays) loadHolidays(code, years).then((changed) => { if (changed) update(); });
        const failed = skipHolidays ? years.filter((year) => holidaysOf(code, year) === null) : [];
        // Mientras llegan, las fechas pueden cambiar: no se muestran (`plan.buscando`).
        const buscando = skipHolidays && years.some((year) => holidaysOf(code, year) === undefined);
        note.textContent = buscando ? `Buscando los ${word}…` : failed.length ? `No tenemos los ${word} de ${failed.length > 2 ? `${failed[0]} a ${failed.at(-1)}` : failed.join(' y ')}: revisa esas fechas a mano.` : '';
        // Con pocas cuotas y mucho redondeo las últimas pueden quedar en cero: esas no se muestran.
        const motivo = [field('domingos').checked && 'domingos', skipHolidays && word].filter(Boolean).join(' y ');
        render({ ...plan, rows: plan.cuotas.filter((c) => c.valor > 0), pedidas: cuotas, buscando, code, motivo: `por ${motivo}`, money: (value) => money(value, code) });
    };
    amount.addEventListener('input', () => { const value = digits(amount.value); amount.value = value ? value.toLocaleString(countries[pais.value].locale) : ''; });
    pais.addEventListener('change', setCountry);
    form.addEventListener('input', update);
    form.addEventListener('change', update);
    form.addEventListener('submit', (event) => event.preventDefault());
    pais.value = visitorCountry();
    if (pais.value !== 'CO') setCountry();
    update();
}
