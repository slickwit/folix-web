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

// https://astro.build/config
export default defineConfig({
    site,
    integrations: [react(), sitemap()],
    vite: {
        plugins: [tailwindcss()],
    },
});
