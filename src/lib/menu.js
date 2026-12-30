// Menú de arriba, igual en computador y celular. Las páginas salen de las colecciones: una nueva entra sola.
import { getCollection } from 'astro:content';
import { tools } from '../data/tools.js';
import { places } from './places.js';

export async function menu() {
    const paginas = (await getCollection('paginas')).sort((a, b) => a.data.order - b.data.order);
    const card = ({ id, data }) => ({ href: `/${id}/`, label: data.nav, text: data.summary, icon: data.icon });
    return [
        { label: 'Funciones', base: '/funciones/', links: paginas.filter(({ id }) => id.startsWith('funciones/')).map(card), all: ['/funciones/', 'Ver todas las funciones'] },
        { label: 'Para quién', links: paginas.filter(({ id }) => !id.startsWith('funciones/')).map(card) },
        { label: 'Países', base: '/paises/', compact: true, links: places.map(({ path, place, flag }) => ({ href: path, label: place, flag })), all: ['/paises/', 'Ver el mapa y comparar'] },
        { label: 'Herramientas', links: tools, all: ['/herramientas/', 'Todas las herramientas gratis'] },
        { label: 'Precio', href: '/precio/' },
        { label: 'Guías', href: '/guias/' },
    ];
}
