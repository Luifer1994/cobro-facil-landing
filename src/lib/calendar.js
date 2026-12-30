// Festivos por país al construir el sitio, del mismo servidor de la app: nada se escribe a mano.
import { buildData } from './buildApi.js';

const now = new Date();
/** Desde noviembre ya se muestra el año siguiente, que es el que la gente busca. */
export const year = now.getFullYear() + (now.getMonth() >= 10 ? 1 : 0);

/** Festivos del país ese año: [{ date: 'YYYY-MM-DD', name }]. */
export const holidays = (code, y = year) => buildData(`holidays/${code}/${y}`, (days) => days?.length > 0);

/** Los 12 meses con cada día marcado ('' normal, 'd' domingo, 'f' festivo) y cuántos días se cobra, de lunes a sábado. */
export function months(days, y = year) {
    const off = new Set(days.map(({ date }) => date));
    return Array.from({ length: 12 }, (_, m) => {
        const list = Array.from({ length: new Date(Date.UTC(y, m + 1, 0)).getUTCDate() }, (_, i) => {
            const date = new Date(Date.UTC(y, m, i + 1));
            return off.has(date.toISOString().slice(0, 10)) ? 'f' : date.getUTCDay() === 0 ? 'd' : '';
        });
        const name = new Date(Date.UTC(y, m, 1)).toLocaleDateString('es', { month: 'long', timeZone: 'UTC' });
        return { name, blank: (new Date(Date.UTC(y, m, 1)).getUTCDay() + 6) % 7, days: list, work: list.filter((kind) => !kind).length };
    });
}
export const longDate = (date) => new Date(`${date}T12:00:00Z`).toLocaleDateString('es', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).replace(',', '');
