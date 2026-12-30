// Lo que se calcula de cada país al construir: días de cobro del año y un préstamo de ejemplo con sus fechas reales.
import { holidays, months, year } from './calendar.js';
import { money } from './countries.js';
import { parseDate, schedule } from './loan.js';

const plans = [['diario', 'Diario', 24], ['semanal', 'Semanal', 8], ['quincenal', 'Quincenal', 4], ['mensual', 'Mensual', 3]];
/** Primer lunes después de Reyes: una fecha normal de trabajo en los 18 países. */
const start = (() => { const date = new Date(Date.UTC(year, 0, 7)); date.setUTCDate(date.getUTCDate() + ((8 - date.getUTCDay()) % 7)); return date.toISOString().slice(0, 10); })();
const text = (key) => parseDate(key).toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric' });

export async function factsOf(place) {
    const { code, units, round } = place;
    const days = await holidays(code);
    const names = new Map(days.map(({ date, name }) => [date, name]));
    const calendar = months(days);
    const amount = place.amount * units;
    const loans = plans.map(([frecuencia, label, cuotas]) => {
        const plan = schedule({ monto: amount, tasa: 10, cuotas, frecuencia, inicio: start, redondeo: round, offDays: [0], holidayName: (key) => names.get(key) ?? null });
        return { label, cuotas, valor: money(plan.valorCuota, code), fin: text(plan.fin) };
    });
    const step = amount / 50;
    const sample = (times) => money(Math.round((amount * times) / step) * step, code);
    return {
        year, days, calendar, work: calendar.reduce((sum, month) => sum + month.work, 0),
        loan: { amount: money(amount, code), total: money(Math.round(amount * 1.1), code), start: text(start), plans: loans },
        // Cifras de ejemplo para la tarjeta "Recaudado hoy".
        box: { collected: sample(5.7), goal: sample(7.8), left: sample(2.1), lent: sample(6.4), spent: sample(0.2), next: money(loans.length ? Math.round((amount * 1.1) / 24 / round) * round : 0, code) },
    };
}
