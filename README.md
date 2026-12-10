# cobro-facil-landing

Página pública de Cobro Fácil en Astro y Tailwind 4, con los mismos tokens que la app (`src/styles/global.css`), sin PrimeVue. Solo en español.

No hay registro público: los negocios los crea el dueño de la plataforma desde el panel central de la app. Por eso los botones dicen "Solicitar acceso" y llevan a `PUBLIC_CONTACT_URL` (un `mailto:` o un enlace de WhatsApp como `https://wa.me/57300…`). "Entrar" lleva a `PUBLIC_APP_URL/login`.

Los textos están en `src/content.js`.

```bash
cp .env.example .env
npm install
npm run dev   # http://localhost:4012
```

Con Docker se levanta junto con la API y la app desde [cobro-facil-docker](https://github.com/Luifer1994/cobro-facil-docker).
