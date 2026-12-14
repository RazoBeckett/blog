// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://blog.razobeckett.com',
	integrations: [mdx(), sitemap()],
	fonts: [
		{
			provider: fontProviders.local(),
			name: 'TsangerJinKai02',
			cssVariable: '--font-tsanger',
			fallbacks: ['Georgia', 'serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/TsangerJinKai02-W04-latin.woff2'],
						weight: '400',
						style: 'normal',
					},
				],
			},
		},
		{
			provider: fontProviders.local(),
			name: 'Source Serif 4',
			cssVariable: '--font-source-serif',
			fallbacks: ['Georgia', 'serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/source-serif-4-vf-latin.woff2'],
						weight: '200 900',
						style: 'normal',
					},
				],
			},
		},
	],
	vite: {
		plugins: [tailwindcss()],
	},
});
