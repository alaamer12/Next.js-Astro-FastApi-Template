// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
    site: 'https://symphony.dev',
    vite: {
        // @ts-ignore - Vite plugin type mismatch between Astro and Tailwind
        plugins: [tailwindcss({
            // // In Production
            // optimize: true
        })],
        ssr: {
            noExternal: ['lucide-astro']
        }
    },
    integrations: [
        icon({
            iconDir: "src/icons",
            include: {
                mdi: ["*"],
                heroicons: ["*"],
                lucide: ["*"],
                tabler: ["*"],
            },
        }),
        sitemap({
            // Filter out pages that shouldn't be in sitemap
            filter: (page) => {
                // Exclude development, admin, and auth callback pages
                const excludePatterns = [
                    '/dev',
                    '/admin',
                    '/auth/callback',
                    '/auth/verify-email',
                    '/auth/reset-password',
                    '/api/',
                    '/_astro/',
                    '/404',
                    '/500'
                ];

                return !excludePatterns.some(pattern => page.includes(pattern));
            },

            // Use default priority and changefreq - simpler and avoids TypeScript issues
            changefreq: 'weekly',
            priority: 0.7,
            lastmod: new Date()
        })
    ],
    output: 'static',
    compressHTML: true,
    build: {
        inlineStylesheets: 'auto'
    },
    experimental: {
        svgo: true,
    },
});