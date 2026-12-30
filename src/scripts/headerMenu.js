// Menús de arriba: se cierran con Escape o al tocar afuera. En computador también abren al pasar el mouse.
const OPEN_MS = 70;
const CLOSE_MS = 180;
const JUST_OPENED_MS = 500;

function close({ focus = false, except = null } = {}) {
    for (const menu of document.querySelectorAll('[data-menu][open]')) {
        if (menu === except) continue;
        menu.open = false;
        if (focus) menu.querySelector('summary')?.focus();
    }
}

function openOnHover(menu) {
    let timer = 0;
    let opened = 0;
    const later = (action, ms) => { clearTimeout(timer); timer = setTimeout(action, ms); };
    menu.addEventListener('pointerenter', () => { clearTimeout(timer); if (!menu.open) later(() => { menu.open = true; opened = performance.now(); }, OPEN_MS); });
    menu.addEventListener('pointerleave', () => later(() => { menu.open = false; }, CLOSE_MS));
    // El clic que llega justo después de abrir con el mouse no lo cierra.
    menu.querySelector('summary').addEventListener('click', (event) => { clearTimeout(timer); if (menu.open && performance.now() - opened < JUST_OPENED_MS) event.preventDefault(); });
}

document.addEventListener('keydown', (event) => event.key === 'Escape' && close({ focus: true }));
document.addEventListener('click', (event) => close({ except: event.target.closest('[data-menu]') }));
document.addEventListener('astro:page-load', () => { if (matchMedia('(hover: hover) and (pointer: fine)').matches) document.querySelectorAll('[data-hover]').forEach(openOnHover); });
