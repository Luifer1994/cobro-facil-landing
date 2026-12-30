// Lo público del servidor de Cobro Fácil (festivos y precios): un solo lugar para la dirección, la espera y la respuesta.
export const API_URL = import.meta.env?.PUBLIC_API_URL || 'https://api.cobrofacil.co';

/** El `data` de `/api/public/{path}`. Falla si el servidor no responde bien o tarda más de `timeout` ms. */
export async function fetchPublic(path, { base = API_URL, timeout = 8000 } = {}) {
    const response = await fetch(`${base}/api/public/${path}`, { signal: AbortSignal.timeout(timeout) });
    if (!response.ok) throw new Error(`respondió ${response.status}`);
    return (await response.json()).data;
}
