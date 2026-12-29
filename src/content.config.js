import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const faq = z.array(z.object({ q: z.string(), a: z.string() })).default([]);
const seo = { title: z.string().max(65), description: z.string().min(70).max(165), h1: z.string(), faq };

/** Páginas de funciones y soluciones: la ruta del archivo es la URL. */
const paginas = defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/paginas' }),
    schema: ({ image }) => z.object({
        ...seo, lead: z.string(), nav: z.string(), summary: z.string(), icon: z.string(), order: z.number(),
        image: image(), imageAlt: z.string(), related: z.array(z.string()).default([]), whatsapp: z.string().optional(),
        download: z.object({ href: z.string(), label: z.string() }).optional(),
    }),
});
const guias = defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/guias' }),
    schema: z.object({ ...seo, summary: z.string(), published: z.coerce.date(), updated: z.coerce.date().optional(), minutes: z.number(), order: z.number(), related: z.array(z.string()).default([]) }),
});
export const collections = { paginas, guias };
