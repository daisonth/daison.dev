// @ts-check
import { defineConfig } from 'astro/config';

import svelte from '@astrojs/svelte';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://daison.dev',
  integrations: [svelte()],
  // Fetch a page when its link is pointed at, so it's there when the sheet turns.
  prefetch: { prefetchAll: true },

  vite: {
    plugins: [tailwindcss()]
  }
});
