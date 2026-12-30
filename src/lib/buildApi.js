// Datos del servidor al construir el sitio, con copia de un día en node_modules/.cache para no pedirlos en cada build.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { API_URL, fetchPublic } from './api.js';

const base = process.env.BUILD_API_URL || API_URL;
const cacheDir = `node_modules/.cache/cobro-facil/${new URL(base).host.replace(':', '-')}`;
const DAY = 864e5;
const ATTEMPTS = 5;
const PAUSE = 8000; // el servidor deja 60 consultas por minuto

const saved = (file) => { try { const { at, data } = JSON.parse(readFileSync(file, 'utf8')); return Date.now() - at < DAY ? data : null; } catch { return null; } };

async function request(path, isValid) {
    const file = `${cacheDir}/${path.replaceAll('/', '-')}.json`;
    const copy = saved(file);
    if (copy) return copy;
    for (let attempt = 1; ; attempt++) {
        let reason = 'llegó vacío';
        try {
            const data = await fetchPublic(path, { base, timeout: 15000 });
            if (isValid(data)) { mkdirSync(cacheDir, { recursive: true }); writeFileSync(file, JSON.stringify({ at: Date.now(), data })); return data; }
        } catch (error) { reason = error.message; }
        if (attempt === ATTEMPTS) throw new Error(`Sin ${path} (${base}): ${reason}`);
        await new Promise((resolve) => setTimeout(resolve, attempt * PAUSE));
    }
}

const memo = new Map();
/** Pide `path` una sola vez por build. Si el servidor no responde el build falla y sigue publicada la versión anterior. */
export function buildData(path, isValid) {
    if (!memo.has(path)) memo.set(path, request(path, isValid));
    return memo.get(path);
}
