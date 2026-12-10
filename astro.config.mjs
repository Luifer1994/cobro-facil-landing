import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    site: 'https://cobrofacil.co',
    integrations: [sitemap()],
    server: { host: true, port: 4012 },
    vite: { plugins: [tailwindcss()] },
});
