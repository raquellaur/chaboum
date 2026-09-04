// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

/**
 * URL publique du site (sans slash final).
 * À définir dans `.env` : SITE=https://ton-domaine.fr
 * Obligatoire pour le sitemap et les URLs absolues (OG, canonical).
 */
const siteUrl = process.env.SITE?.replace(/\/$/, '');

// https://astro.build/config
export default defineConfig({
	site: siteUrl,
	redirects: {
		'/association': '/qui-sommes-nous',
	},
	vite: {
		plugins: [tailwindcss()],
	},
	fonts: [
		{
			name: 'Syne',
			cssVariable: '--font-syne',
			provider: fontProviders.fontsource(),
			weights: [600, 700],
			styles: ['normal'],
			subsets: ['latin', 'latin-ext'],
		},
		{
			name: 'DM Sans',
			cssVariable: '--font-dm-sans',
			provider: fontProviders.fontsource(),
			weights: [400, 500, 600, 700],
			styles: ['normal'],
			subsets: ['latin', 'latin-ext'],
		},
	],
	integrations: [sitemap()],
});
