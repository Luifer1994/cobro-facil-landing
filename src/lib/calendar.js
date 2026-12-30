// Festivos por país al construir el sitio, del mismo servidor de la app: nada se escribe a mano.
// Si el servidor no responde, el build falla y se queda publicada la versión anterior, en vez de salir sin festivos.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const base = process.env.HOLIDAYS_API || 'https://api.cobrofacil.co';
const cacheDir = 'node_modules/.cache/festivos';
const DAY = 864e5;
const now = new Date();
/** Desde noviembre ya se muestra el año siguiente, que es el que la gente busca. */
export const year = now.getFullYear() + (now.getMonth() >= 10 ? 1 : 0);

async function request(code, y) {
    const file = `${cacheDir}/${code}-${y}.json`;
    try { const saved = JSON.parse(readFileSync(file, 'utf8')); if (Date.now() - saved.at < DAY) return saved.days; } catch { /* sin copia */ }
    for (let attempt = 1; ; attempt++) {
        let reason;
        try {
            const response = await fetch(`${base}/api/public/holidays/${code}/${y}`, { signal: AbortSignal.timeout(15000) });
            const days = response.ok ? (await response.json()).data : [];
            if (days.length) { mkdirSync(cacheDir, { recursive: true }); writeFileSync(file, JSON.stringify({ at: Date.now(), days })); return days; }
            reason = `respondió ${response.status}`;
        } catch (error) { reason = error.message; }
        if (attempt === 5) throw new Error(`Sin festivos de ${code} ${y} (${base}): ${reason}`);
        await new Promise((resolve) => setTimeout(resolve, attempt * 8000)); // el servidor deja 60 consultas por minuto
    }
}

const memo = new Map();
/** Festivos del país ese año: [{ date: 'YYYY-MM-DD', name }]. */
export function holidays(code, y = year) {
    const key = `${code}${y}`;
    if (!memo.has(key)) memo.set(key, request(code, y));
    return memo.get(key);
}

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
