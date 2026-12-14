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
			name: 'Libron',
			cssVariable: '--font-libron',
			fallbacks: ['Georgia', 'serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/libron-regular.woff2'],
						weight: '400',
						style: 'normal',
					},
					{
						src: ['./src/assets/fonts/libron-bold.woff2'],
						weight: '700',
						style: 'normal',
					},
					{
						src: ['./src/assets/fonts/libron-italic.woff2'],
						weight: '400',
						style: 'italic',
					},
					{
						src: ['./src/assets/fonts/libron-bold-italic.woff2'],
						weight: '700',
						style: 'italic',
					},
				],
			},
		},
	],
	vite: {
		plugins: [tailwindcss()],
	},
});
