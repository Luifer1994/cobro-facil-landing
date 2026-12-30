// Festivos de cada país, del mismo servidor que usa la app. Cada año se pide una sola vez por visita.
// Colombia tiene además su cálculo propio (loan.js): sale completa desde el primer momento y aunque el servidor no responda.
import { festivos } from './loan.js';

const base = import.meta.env?.PUBLIC_API_URL || 'https://api.cobrofacil.co';
const AHEAD = 3; // el servidor publica el año actual y los tres siguientes
const RETRY = 30_000;
const loaded = new Map();
const pending = new Map();

const local = (code, year) => (code === 'CO' ? festivos(year) : null);
const isPublished = (year) => { const now = new Date().getFullYear(); return year >= now && year <= now + AHEAD; };

async function request(code, year) {
    try {
        const response = await fetch(`${base}/api/public/holidays/${code}/${year}`, { signal: AbortSignal.timeout(8000) });
        const { data } = response.ok ? await response.json() : {};
        return Array.isArray(data) && data.length ? new Map(data.map(({ date, name }) => [date, name])) : null;
    } catch {
        return null;
    }
}

/** Festivos de ese año: Map 'YYYY-MM-DD' → nombre; null si no los tenemos; undefined mientras llegan. */
export function holidaysOf(code, year) {
    const key = `${code}${year}`;
    if (loaded.has(key)) return loaded.get(key) ?? local(code, year);
    return local(code, year) ?? (isPublished(year) ? undefined : null);
}

/** Pide los años que falten y resuelve true si llegó alguno nuevo: hay que volver a hacer la cuenta. */
export async function loadHolidays(code, years) {
    const missing = years.filter((year) => isPublished(year) && !loaded.has(`${code}${year}`) && !pending.has(`${code}${year}`));
    await Promise.all(missing.map((year) => {
        const key = `${code}${year}`;
        const job = request(code, year).then((days) => {
            loaded.set(key, days);
            pending.delete(key);
            if (!days) setTimeout(() => loaded.delete(key), RETRY); // sin red un momento: el próximo cambio lo intenta otra vez
        });
        pending.set(key, job);
        return job;
    }));
    return missing.length > 0;
}
