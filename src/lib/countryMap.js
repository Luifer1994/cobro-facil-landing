// Movimiento del mapa de países (components/CountryMap.astro). Solo se dibuja mientras vuela: quieto no gasta nada.
import { visitorCountry } from './where.js';

const FULL = [-56, -52, 752, 890]; // el mapa (640 de ancho) con aire a los lados; igual en CountryMap.astro
const RATIO = FULL[3] / FULL[2];
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const mix = (a, b, t) => a + (b - a) * t;
const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/** Encuadre de ese ancho centrado en un punto, sin salirse del mapa. */
const inside = ([x, y], width) => {
    const height = width * RATIO;
    return [clamp(x - width / 2, FULL[0], FULL[0] + FULL[2] - width), clamp(y - height / 2, FULL[1], FULL[1] + FULL[3] - height), width, height];
};

export function startCountryMap() {
    const root = document.querySelector('[data-country-map]');
    if (!root || root.dataset.ready) return;
    root.dataset.ready = 'true';
    const places = JSON.parse(root.dataset.places);
    const one = (selector) => root.querySelector(selector);
    const [svg, trail, pin, tag, reset, chips, stage] = ['[data-svg]', '[data-trail]', '[data-pin]', '[data-tag]', '[data-reset]', '[data-chips]', '[data-stage]'].map(one);
    const dots = [...root.querySelectorAll('[data-dot]')];
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    let view = [...FULL];
    let current = null;
    let frame = 0;

    /** Encuadre de un país: los pequeños se acercan más, con sus vecinos a la vista. */
    const frameOf = ({ c, b }) => {
        const width = clamp(Math.max(b[2] * 2.6, (b[3] * 1.7) / RATIO), 190, FULL[2]);
        return inside(c, width);
    };
    const paint = (x, y) => {
        const scale = view[2] / FULL[2];
        svg.setAttribute('viewBox', view.map((n) => n.toFixed(2)).join(' '));
        pin.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${(scale * 1.12).toFixed(4)})`);
        trail.setAttribute('stroke-width', (3.8 * scale).toFixed(2));
        for (const dot of dots) dot.setAttribute('r', (3.8 * scale).toFixed(2));
    };
    /** El nombre va en una etiqueta sobre el punto y no se sale del mapa. */
    const label = (name, [x, y]) => {
        const [rect, text] = tag.children;
        const width = name.length * 11.5 + 34;
        const scale = (view[2] / FULL[2]) * 1.12;
        const edge = FULL[2] / 1.12;
        const left = (x - view[0]) / scale;
        const shift = clamp(0, width / 2 + 8 - left, edge - width / 2 - 8 - left);
        const below = (y - view[1]) / scale < 76 ? 86 : 0;
        text.textContent = name;
        rect.setAttribute('width', width);
        rect.setAttribute('x', shift - width / 2);
        text.setAttribute('x', shift);
        tag.setAttribute('transform', `translate(0 ${below})`);
        tag.style.opacity = 1;
    };
    const fly = (to, from, target, name) => {
        cancelAnimationFrame(frame);
        const start = [...view];
        const far = Math.hypot(to[0] - from[0], to[1] - from[1]);
        const bend = Math.min(90, far * 0.28);
        const control = [(from[0] + to[0]) / 2 + (bend * (to[1] - from[1])) / (far || 1), (from[1] + to[1]) / 2 - (bend * (to[0] - from[0])) / (far || 1)];
        const lift = clamp(far * 1.1, 0, FULL[2] - Math.max(start[2], target[2])); // toma altura en los viajes largos
        const length = 620 + Math.min(680, far * 1.6);
        trail.setAttribute('d', far > 1 ? `M${from}Q${control} ${to}` : '');
        const total = far > 1 ? trail.getTotalLength() : 0;
        trail.style.transition = 'none';
        trail.style.opacity = 1;
        tag.style.opacity = 0;
        const begin = performance.now();
        const step = (now) => {
            const time = still.matches ? 1 : clamp((now - begin) / length, 0, 1);
            const t = ease(time);
            const width = mix(start[2], target[2], t) + lift * Math.sin(Math.PI * t);
            const center = [mix(start[0] + start[2] / 2, target[0] + target[2] / 2, t), mix(start[1] + start[3] / 2, target[1] + target[3] / 2, t)];
            view = inside(center, width);
            const spot = total ? trail.getPointAtLength(total * t) : { x: to[0], y: to[1] };
            trail.setAttribute('stroke-dasharray', `${total * t} ${total + 1}`);
            paint(spot.x, spot.y);
            if (time < 1) { frame = requestAnimationFrame(step); return; }
            view = [...target];
            paint(...to);
            trail.style.transition = 'opacity .9s .3s';
            trail.style.opacity = 0;
            if (name) label(name, to);
        };
        frame = requestAnimationFrame(step);
    };
    const select = (code) => {
        if (!places[code]) return;
        const from = current ? places[current].c : places[code].c;
        current = code;
        for (const shape of root.querySelectorAll('[data-shape]')) shape.toggleAttribute('data-on', shape.dataset.shape === code);
        for (const card of root.querySelectorAll('[data-card]')) card.classList.toggle('off', card.dataset.card !== code);
        for (const chip of root.querySelectorAll('[data-pick]')) {
            const on = chip.dataset.pick === code;
            chip.setAttribute('aria-pressed', String(on));
            if (on) chips.scrollTo({ left: chip.offsetLeft - chips.offsetLeft - (chips.clientWidth - chip.offsetWidth) / 2, behavior: still.matches ? 'auto' : 'smooth' });
        }
        pin.classList.remove('opacity-0');
        reset.hidden = false;
        fly(places[code].c, from, frameOf(places[code]), places[code].n);
    };

    let chosen = false;
    const pick = (code) => { chosen = true; select(code); };
    chips.addEventListener('click', (event) => { const chip = event.target.closest('[data-pick]'); if (chip) pick(chip.dataset.pick); });
    // En el celular los países pequeños no caben en un dedo: un toque cerca elige el más próximo.
    svg.addEventListener('click', (event) => {
        const box = svg.getBoundingClientRect();
        const x = view[0] + ((event.clientX - box.left) / box.width) * view[2];
        const y = view[1] + ((event.clientY - box.top) / box.height) * view[3];
        const [near, far] = Object.entries(places).map(([code, { c }]) => [code, Math.hypot(c[0] - x, c[1] - y)]).sort((a, b) => a[1] - b[1])[0];
        const touched = event.target.closest('[data-shape]')?.dataset.shape;
        const code = (far / view[2]) * box.width < 20 ? near : touched;
        if (code) pick(code);
    });
    reset.addEventListener('click', () => { chosen = true; reset.hidden = true; if (current) fly(places[current].c, places[current].c, [...FULL], places[current].n); });
    if (matchMedia('(hover: hover)').matches) {
        stage.addEventListener('pointermove', (event) => {
            const box = stage.getBoundingClientRect();
            svg.style.setProperty('--ry', `${(((event.clientX - box.left) / box.width - 0.5) * 9).toFixed(1)}deg`);
            svg.style.setProperty('--rx', `${((0.5 - (event.clientY - box.top) / box.height) * 7).toFixed(1)}deg`);
        }, { passive: true });
        stage.addEventListener('pointerleave', () => { svg.style.removeProperty('--rx'); svg.style.removeProperty('--ry'); });
    }
    // Al llegar a la sección vuela una vez al país de quien visita. Después manda la persona.
    const seen = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) return; seen.disconnect(); if (!chosen) select(visitorCountry()); }, { threshold: 0.45 });
    seen.observe(stage);
}
