# cobro-facil-landing

Página pública de Cobro Fácil en Astro y Tailwind 4, con los mismos tokens que la app (`src/styles/global.css`), sin PrimeVue. Solo en español.

No hay registro público: los negocios los crea el dueño de la plataforma desde el panel central de la app. Por eso los botones dicen "Solicitar acceso" y abren WhatsApp al `PUBLIC_WHATSAPP` (por defecto 573117952897) con el mensaje ya escrito. "Entrar" lleva a `PUBLIC_APP_URL/login`.

```bash
cp .env.example .env
npm install
npm run dev         # http://localhost:4012
npm run build
npm run check:seo   # revisa dist/: títulos, enlaces, imágenes, datos estructurados y sitemap
```

Con Docker se levanta junto con la API y la app desde [cobro-facil-docker](https://github.com/Luifer1994/cobro-facil-docker).

## Dónde se cambia cada cosa

| Qué | Dónde |
|---|---|
| Precio, WhatsApp, menú y lo que incluye | `src/site.js` (el precio sale de ahí para textos, datos estructurados e imágenes) |
| Funciones y soluciones | `src/content/paginas/**.md`: la ruta del archivo es la URL |
| Guías | `src/content/guias/*.md` |
| Título y descripción de las demás páginas | `src/lib/pages.js` |
| Términos, privacidad y eliminar cuenta | `src/legal/*.js`, iguales a `cobro-facil-app/src/modules/legal/content`: se cambian en los dos |
| Datos estructurados (schema.org) | `src/lib/schema.js` |
| Cuotas de la calculadora | `src/lib/loan.js`, copia de `cobro-facil-app/src/lib/loan/loan.js` |
| Países y monedas | `src/lib/countries.json`, igual a `cobro-facil-api/resources/countries.json` y a la de la app: se cambia en los tres |
| Páginas de países y mapa | `src/lib/places.js` (textos), `src/lib/placeFacts.js` (cifras y ejemplos), `src/components/CountryMap.astro` y `src/lib/countryMap.js` (movimiento), `src/lib/map.json` (formas de Natural Earth, dominio público) |
| Festivos al construir | `src/lib/calendar.js` los pide al servidor. Si no responde, el build falla y sigue publicada la versión anterior. Otro servidor: `HOLIDAYS_API=http://localhost:8010 npm run build` |
| Festivos | Los da el servidor (`/api/public/holidays/PE/2027`), los mismos de la app: `src/lib/holidays.js`. Otra API con `PUBLIC_API_URL` |

## Agregar una guía

Crea `src/content/guias/mi-guia.md` con los mismos campos de las otras (el build avisa si falta uno o si el título pasa de 65 caracteres). La página, la imagen para compartir, el sitemap, el menú del pie y los datos estructurados salen solos. Si después la cambias de fondo, agrega `updated: AAAA-MM-DD`.

## Herramientas gratis

La calculadora y la tarjeta comparten `src/components/LoanForm.astro` y `src/lib/loanForm.js`. Los países salen de `src/lib/countries.json`. Una página con `data-print` solo imprime esa hoja.

## SEO

- Una página por búsqueda. Antes de crear otra, revisa que no compita con una que ya existe.
- Sin calificaciones ni reseñas inventadas: Google las penaliza. Cuando haya reseñas reales se agregan en `src/lib/schema.js`.
- Las capturas de `src/assets/app` son del negocio Demo. No publiques pantallas con nombres o cédulas de clientes.
- La navegación entre páginas no recarga (`ClientRouter` de Astro). Un script nuevo debe escuchar `astro:page-load` o usar un solo oyente en `document`.
