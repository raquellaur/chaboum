// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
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
});
