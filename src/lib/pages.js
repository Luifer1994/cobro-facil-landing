import { getCollection } from 'astro:content';
import { price } from '../site.js';
import { legal } from '../legal/index.js';

/** Título y descripción de las páginas que no salen de una colección. La imagen para compartir también sale de aquí. */
export const pages = {
    '/': { title: 'App de cobro diario para prestamistas | Cobro Fácil', og: 'App de cobro diario para prestamistas' },
    '/precio/': { title: `Precio de Cobro Fácil: ${price.plain} al mes, todo incluido`, og: `${price.plain} al mes, todo incluido`, description: `Un solo precio: ${price.plain} al mes por negocio, con cobradores, rutas, clientes y créditos sin límite. Sin planes ni funciones bloqueadas.` },
    '/funciones/': { title: 'Funciones de la app de cobro diario | Cobro Fácil', og: 'Todo lo que hace Cobro Fácil', description: 'Rutas por cercanía, cobro sin internet, cobradores en vivo, cuotas automáticas, liquidación de caja y control de clientes, en una sola app.' },
    '/calculadora-de-prestamos/': { title: 'Calculadora de préstamos diarios, semanales y mensuales', og: 'Calculadora de préstamos y cuotas', description: 'Calcula gratis la cuota, el total y las fechas de pago de un préstamo diario, semanal, quincenal o mensual, sin domingos ni festivos de Colombia.' },
    '/guias/': { title: 'Guías para prestamistas y cobradores | Cobro Fácil', og: 'Guías para prestar, cobrar y cuadrar', description: 'Guías prácticas para llevar el control de préstamos, organizar rutas de cobro, liquidar cobradores, calcular cuotas y bajar la mora.' },
    '/preguntas-frecuentes/': { title: 'Preguntas frecuentes sobre Cobro Fácil', og: 'Preguntas frecuentes', description: 'Respuestas sobre precio, registro, cobro sin internet, cuotas, cobradores, caja y seguridad de los datos en Cobro Fácil.' },
    ...Object.fromEntries(Object.values(legal).map((d) => [d.path, { title: `${d.title} | Cobro Fácil`, og: d.title, description: d.description }])),
};

export const ogSlug = (path) => path.replace(/^\/|\/$/g, '').replaceAll('/', '--') || 'inicio';

/** Todas las rutas del sitio con el título de su imagen para compartir. */
export async function allPages() {
    const [paginas, guias] = await Promise.all([getCollection('paginas'), getCollection('guias')]);
    return [
        ...Object.entries(pages).map(([path, p]) => ({ path, og: p.og })),
        ...paginas.map((p) => ({ path: `/${p.id}/`, og: p.data.h1 })),
        ...guias.map((g) => ({ path: `/guias/${g.id}/`, og: g.data.h1 })),
    ];
}
