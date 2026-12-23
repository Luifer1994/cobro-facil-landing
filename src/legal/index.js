// Los textos son los mismos de la app (cobro-facil-app/src/modules/legal/content): si cambias uno, cambia el otro.
import { name, whatsapp } from '../site.js';
import terms from './terms.js';
import privacy from './privacy.js';
import deleteAccount from './deleteAccount.js';

export const LEGAL_VERSION = '1.0';
export const LEGAL_DATE = '2026-12-23';

const fill = (text) =>
    String(text ?? '')
        .replaceAll('{app}', name)
        .replaceAll('{responsible}', name)
        .replaceAll('{contact}', `WhatsApp ${whatsapp.label}`)
        .replaceAll('{location}', 'Colombia')
        .replaceAll('{site}', 'cobrofacil.co');

const resolve = (doc) => ({
    title: fill(doc.title),
    intro: fill(doc.intro),
    sections: doc.sections.map((s) => ({ title: fill(s.title), paragraphs: (s.paragraphs ?? []).map(fill), items: (s.items ?? []).map(fill), footer: s.footer ? fill(s.footer) : '' })),
});

export const legal = {
    terms: { path: '/terminos-y-condiciones/', description: 'Condiciones de uso de Cobro Fácil: qué incluye el servicio, qué responde el software y qué responde cada negocio.', ...resolve(terms) },
    privacy: { path: '/politica-de-privacidad/', description: 'Qué datos maneja Cobro Fácil, para qué se usan, con quién se comparten y cómo pedir que se corrijan o se borren.', ...resolve(privacy) },
    deleteAccount: { path: '/eliminar-cuenta/', description: 'Cómo pedir que eliminemos tu cuenta de Cobro Fácil y tus datos personales, sin costo.', ...resolve(deleteAccount) },
};
