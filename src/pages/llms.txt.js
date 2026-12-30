// Resumen del sitio para buscadores con IA (ChatGPT, Perplexity, Gemini…).
import { getCollection } from 'astro:content';
import { placeCount, places } from '../lib/countries.js';
import { defaultDescription, included, price, url } from '../site.js';

export async function GET() {
    const by = (a, b) => a.data.order - b.data.order;
    const [paginas, guias] = [(await getCollection('paginas')).sort(by), (await getCollection('guias')).sort(by)];
    const line = (path, title, text) => `- [${title}](${url}${path}): ${text}`;
    return new Response(`# Cobro Fácil

> ${defaultDescription}

Cobro Fácil es un software para negocios de crédito que cobran por cuotas. Funciona en ${placeCount} países: ${places}. No presta dinero ni cobra deudas. Precio único: ${price.plain} COP al mes por negocio, sin planes. El acceso se pide por WhatsApp.

Incluye: ${included.join('; ')}.

## Producto
${line('/precio/', 'Precio', `${price.plain} al mes, todo incluido.`)}
${paginas.map((p) => line(`/${p.id}/`, p.data.nav, p.data.summary)).join('\n')}
${line('/calculadora-de-prestamos/', 'Calculadora de préstamos', `Cuota, total y fechas de pago, con la moneda y los festivos de ${placeCount} países.`)}
${line('/tarjeta-de-cobro-diario/', 'Tarjeta de cobro diario', 'Tarjeta con cuotas y fechas para imprimir o guardar en PDF. Gratis.')}
${line('/recibo-de-pago-de-prestamo/', 'Recibo de pago de préstamo', 'Formato gratis para WhatsApp o PDF.')}
${line('/preguntas-frecuentes/', 'Preguntas frecuentes', 'Precio, registro, cobro sin internet y datos.')}

## Guías
${guias.map((g) => line(`/guias/${g.id}/`, g.data.h1, g.data.summary)).join('\n')}
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
