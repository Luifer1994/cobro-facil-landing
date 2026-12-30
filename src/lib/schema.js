// Datos estructurados (schema.org). Un solo grafo por página, unido por @id. Nada de calificaciones ni reseñas
// inventadas: Google las penaliza. Cuando haya reseñas reales se agregan en `software`.
import { countries } from './countries.js';
import { defaultDescription, included, name, price, url, whatsapp } from '../site.js';

const id = (hash) => `${url}/#${hash}`;
const abs = (path) => new URL(path, url).href;

export const organization = {
    '@type': 'Organization', '@id': id('organizacion'), name, url: `${url}/`,
    logo: { '@type': 'ImageObject', url: abs('/icon-512.png'), width: 512, height: 512 },
    areaServed: Object.values(countries).map(({ place }) => ({ '@type': 'Country', name: place })),
    contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: `+${whatsapp.phone}`, url: `https://wa.me/${whatsapp.phone}`, areaServed: Object.keys(countries), availableLanguage: 'es' },
};
export const website = { '@type': 'WebSite', '@id': id('sitio'), url: `${url}/`, name, inLanguage: 'es-CO', publisher: { '@id': id('organizacion') } };
export const software = {
    '@type': 'SoftwareApplication', '@id': id('app'), name, url: `${url}/`, description: defaultDescription,
    applicationCategory: 'BusinessApplication', applicationSubCategory: 'Software para préstamos y cobro diario', operatingSystem: 'Android, iOS, Web',
    inLanguage: 'es-CO', featureList: included, image: abs('/og/inicio.png'), publisher: { '@id': id('organizacion') },
    offers: {
        '@type': 'Offer', url: abs('/precio/'), price: price.value, priceCurrency: price.currency, availability: 'https://schema.org/InStock', category: 'subscription',
        priceSpecification: { '@type': 'UnitPriceSpecification', price: price.value, priceCurrency: price.currency, billingDuration: 'P1M', unitText: 'mes' },
    },
};
export const faqPage = (items) => ({ '@type': 'FAQPage', mainEntity: items.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
export const breadcrumbs = (trail) => ({
    '@type': 'BreadcrumbList',
    itemListElement: [['/', 'Inicio'], ...trail].map(([path, label], i) => ({ '@type': 'ListItem', position: i + 1, name: label, item: abs(path) })),
});
export const article = ({ path, title, description, published, updated, image }) => ({
    '@type': 'Article', headline: title, description, inLanguage: 'es-CO', datePublished: published, dateModified: updated ?? published, image,
    mainEntityOfPage: abs(path), author: { '@id': id('organizacion') }, publisher: { '@id': id('organizacion') },
});
export const webPage = ({ path, title, description, image, type = 'WebPage', lang = 'es-CO', about }) => ({
    '@type': type, '@id': `${abs(path)}#pagina`, url: abs(path), name: title, description, inLanguage: lang, isPartOf: { '@id': id('sitio') },
    about: about ? [{ '@id': id('app') }, about] : { '@id': id('app') }, primaryImageOfPage: { '@type': 'ImageObject', url: image, width: 1200, height: 630 },
});
/** Herramienta gratis de la página. */
export const webApp = ({ path, name, category = 'BusinessApplication' }) => ({
    '@type': 'WebApplication', name, url: abs(path), applicationCategory: category, operatingSystem: 'Web', inLanguage: 'es', isAccessibleForFree: true, offers: { '@type': 'Offer', price: 0, priceCurrency: price.currency },
});
/** `items`: [[nombre, ruta]…] */
export const itemList = (name, items) => ({ '@type': 'ItemList', name, numberOfItems: items.length, itemListElement: items.map(([label, path], i) => ({ '@type': 'ListItem', position: i + 1, name: label, url: abs(path) })) });
export const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes.flat().filter(Boolean) });
