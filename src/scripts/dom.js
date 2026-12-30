// Lo que comparten los scripts del sitio. La navegación no recarga (ClientRouter): cada página avisa con astro:page-load.

/** Corre `setup(root)` una vez por cada página donde esté `selector`. */
export const onPage = (selector, setup) => document.addEventListener('astro:page-load', () => {
    const root = document.querySelector(selector);
    if (!root || root.dataset.ready) return;
    root.dataset.ready = 'true';
    setup(root);
});

/** Escribe cada valor en su `[data-out="clave"]`. */
export function fill(values) {
    for (const [key, value] of Object.entries(values)) document.querySelector(`[data-out="${key}"]`).textContent = value;
}

export function element(tag, className = '', content = '') {
    const node = document.createElement(tag);
    node.className = className;
    node.append(...[content].flat());
    return node;
}

/** Deja el enlace listo para compartir ese texto por WhatsApp. */
export const shareByWhatsApp = (text) => { document.querySelector('[data-share]').href = `https://wa.me/?text=${encodeURIComponent(text)}`; };
