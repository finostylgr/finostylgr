import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),
	kit: {
		// Custom domain is served from the site root. A /<repo> base makes
		// client-side asset() URLs 404 after navigation. relative: false keeps
		// image srcs root-absolute so they survive back/forward navigation.
		paths: { base: '', relative: false },
		adapter: adapter({
			pages: 'build',
			assets: 'build',
			strict: true
		}),
		prerender: {
			handleHttpError: ({ path, message }) => {
				// Photos are optional. Drop a file in static/media/ and it replaces the placeholder.
				if (path.includes('/media/')) return;
				throw new Error(message);
			}
		}
	}
};

export default config;
