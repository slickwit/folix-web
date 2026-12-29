// @ts-check
import process from 'node:process';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

const site = (process.env.PUBLIC_SITE_URL || 'https://folixdesk.com').replace(
    /\/+$/,
    '',
);
const buildLastMod = new Date().toISOString();

// https://astro.build/config
export default defineConfig({
    site,
    trailingSlash: 'never',
    integrations: [
        react(),
        sitemap({
            filter: (page) => !page.includes('/404'),
            serialize(item) {
                const normalizedUrl =
                    item.url === `${site}/`
                        ? item.url
                        : item.url.replace(/\/+$/, '');

                return {
                    ...item,
                    url: normalizedUrl,
                    lastmod: buildLastMod,
                };
            },
        }),
    ],
    vite: {
        plugins: [tailwindcss()],
    },
});
