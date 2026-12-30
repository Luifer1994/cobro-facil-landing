# cobro-facil-landing

Página pública de Cobro Fácil en Astro y Tailwind 4, con los mismos tokens que la app (`src/styles/global.css`), sin PrimeVue. Solo en español.

No hay registro público: los negocios los crea el dueño de la plataforma desde el panel central de la app. Por eso los botones dicen "Solicitar acceso" y abren WhatsApp al `PUBLIC_WHATSAPP` (por defecto 573117952897) con el mensaje ya escrito. "Entrar" lleva a `PUBLIC_APP_URL/login`.

```bash
cp .env.example .env
npm install
npm run dev         # http://localhost:4012
npm run build
npm run lint:arch   # arquitectura (corre sola antes de cada build)
npm run check:seo   # revisa dist/: títulos, enlaces, imágenes, datos estructurados y sitemap
```

Con Docker se levanta junto con la API y la app desde [cobro-facil-docker](https://github.com/Luifer1994/cobro-facil-docker).

## Dónde se cambia cada cosa

| Qué | Dónde |
|---|---|
| Precio, WhatsApp y lo que incluye | `src/site.js` (el precio sale de ahí para textos, datos estructurados e imágenes, y tiene que ser el mismo de `config/pricing.php` del API) |
| Precio en cada país | Lo da el servidor (`/api/public/prices`) una vez al día. `src/lib/buildPrices.js` lo pide al construir, `src/components/Price.astro` lo pinta y `src/scripts/livePrices.js` lo pone al día en el navegador |
| Preguntas frecuentes, portada y herramientas | `src/data/` |
| Funciones y soluciones | `src/content/paginas/**.md`: la ruta del archivo es la URL |
| Guías | `src/content/guias/*.md` |
| Título y descripción de las demás páginas | `src/lib/pages.js` |
| Términos, privacidad y eliminar cuenta | `src/legal/*.js`, iguales a `cobro-facil-app/src/modules/legal/content`: se cambian en los dos |
| Datos estructurados (schema.org) | `src/lib/schema.js` |
| Cuotas de la calculadora | `src/lib/loan.js`, copia de `cobro-facil-app/src/lib/loan/loan.js` |
| Países y monedas | `src/lib/countries.json`, igual a `cobro-facil-api/resources/countries.json` y a la de la app: se cambia en los tres |
| Páginas de países y mapa | `src/lib/places.js` (textos), `src/lib/placePage.js` (lo que dice cada página), `src/lib/placeFacts.js` (cifras y ejemplos), `src/components/CountryMap.astro` y `src/scripts/countryMap.js` (movimiento), `src/lib/map.json` (formas de Natural Earth, dominio público) |
| Datos del servidor al construir | `src/lib/buildApi.js`, con copia de un día. Si no responde, el build falla y sigue publicada la versión anterior. Otro servidor: `BUILD_API_URL=http://localhost:8010 npm run build` |
| Festivos en el navegador | `src/scripts/holidays.js`, los mismos de la app. Otro servidor con `PUBLIC_API_URL` |

## Cómo está organizado

| Carpeta | Qué va |
|---|---|
| `src/components`, `src/pages`, `src/layouts` | Solo pintan. Su `<script>` únicamente importa de `src/scripts` |
| `src/data` | Contenido fijo: preguntas, portada, herramientas |
| `src/lib` | Cálculo y datos, sin tocar el navegador |
| `src/scripts` | Lo que corre en el navegador. `dom.js` tiene lo común (`onPage`, `fill`, `element`) |

`scripts/check-architecture.mjs` revisa estas reglas y detiene el build si se rompen. El sitio se reconstruye en cada push y solo cada lunes, para que Google también vea los precios y festivos al día.

## Agregar una guía

Crea `src/content/guias/mi-guia.md` con los mismos campos de las otras (el build avisa si falta uno o si el título pasa de 65 caracteres). La página, la imagen para compartir, el sitemap, el menú del pie y los datos estructurados salen solos. Si después la cambias de fondo, agrega `updated: AAAA-MM-DD`.

## Herramientas gratis

La calculadora y la tarjeta comparten `src/components/LoanForm.astro` y `src/scripts/loanForm.js`. Los países salen de `src/lib/countries.json`. Una página con `data-print` solo imprime esa hoja.

## SEO

- Una página por búsqueda. Antes de crear otra, revisa que no compita con una que ya existe.
- Sin calificaciones ni reseñas inventadas: Google las penaliza. Cuando haya reseñas reales se agregan en `src/lib/schema.js`.
- Las capturas de `src/assets/app` son del negocio Demo. No publiques pantallas con nombres o cédulas de clientes.
- La navegación entre páginas no recarga (`ClientRouter` de Astro). Un script nuevo debe escuchar `astro:page-load` o usar un solo oyente en `document`.
