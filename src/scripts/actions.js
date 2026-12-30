// Botones que están en varias páginas: cambiar el tema e imprimir. Un solo oyente en el documento: sigue vivo al navegar sin recargar.
const STORAGE = 'cf:ui'; // la misma clave de la app

function toggleTheme() {
    const root = document.documentElement;
    const dark = !root.classList.contains('dark');
    root.classList.toggle('dark', dark);
    root.dataset.theme = dark ? 'dark' : 'light';
    try { localStorage.setItem(STORAGE, JSON.stringify({ ...JSON.parse(localStorage.getItem(STORAGE) || '{}'), themeMode: root.dataset.theme })); } catch { /* sin almacenamiento: dura esta visita */ }
}

document.addEventListener('click', ({ target }) => {
    if (target.closest('[data-theme-toggle]')) toggleTheme();
    if (target.closest('[data-do-print]')) window.print();
});
