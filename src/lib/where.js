// País de quien visita la página, para empezar en su moneda: el del enlace (?pais=PE) o el de la hora de su celular.
// Se decide en el navegador y no se envía a ningún lado. Si no se sabe, Colombia.
import { countries } from './countries.js';

const canonical = (zone) => { try { return new Intl.DateTimeFormat('en', { timeZone: zone }).resolvedOptions().timeZone; } catch { return zone; } };

export function visitorCountry() {
    const asked = new URLSearchParams(location.search).get('pais')?.toUpperCase();
    if (countries[asked]) return asked;
    const zone = canonical(Intl.DateTimeFormat().resolvedOptions().timeZone);
    if (zone?.startsWith('America/Argentina/')) return 'AR';
    return Object.keys(countries).find((code) => countries[code].zones.some((id) => canonical(id) === zone)) ?? 'CO';
}
