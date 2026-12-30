// Pone al día los precios de components/Price.astro con los del servidor, después de que la página ya cargó.
// En Colombia el precio es fijo: a quien visita desde allá no se le descarga nada, salvo que mire los de otros países.
const HOME_ZONE = 'America/Bogota';
const idle = () => new Promise((resolve) => ('requestIdleCallback' in window ? requestIdleCallback(resolve, { timeout: 2500 }) : setTimeout(resolve, 600)));

document.addEventListener('astro:page-load', async () => {
    const abroad = location.search.includes('pais=') || Intl.DateTimeFormat().resolvedOptions().timeZone !== HOME_ZONE;
    const prices = [...document.querySelectorAll('[data-price]')].filter(({ dataset }) => dataset.price || abroad);
    if (!prices.length) return;
    await idle();
    const { updatePrices } = await import('./updatePrices.js');
    updatePrices(prices);
});
