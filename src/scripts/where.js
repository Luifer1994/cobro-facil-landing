// País de quien visita la página, para empezar en su moneda: el del enlace (?pais=PE) o el de la hora de su celular.
// Se decide en el navegador y no se envía a ningún lado. Si no se sabe, Colombia.
import { countries } from '../lib/countries.js';

const canonical = (zone) => { try { return new Intl.DateTimeFormat('en', { timeZone: zone }).resolvedOptions().timeZone; } catch { return zone; } };

export function visitorCountry() {
    const asked = new URLSearchParams(location.search).get('pais')?.toUpperCase();
    if (countries[asked]) return asked;
    const zone = canonical(Intl.DateTimeFormat().resolvedOptions().timeZone);
    // Cada provincia argentina tiene su zona, y algunos navegadores aún usan el nombre viejo (America/Cordoba).
    if (/^America\/(Argentina\/|Cordoba|Mendoza|Catamarca|Jujuy|Rosario)/.test(zone)) return 'AR';
    return Object.keys(countries).find((code) => countries[code].zones.some((id) => canonical(id) === zone)) ?? 'CO';
}
