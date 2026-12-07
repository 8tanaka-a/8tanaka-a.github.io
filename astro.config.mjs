// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://8tanaka-a.github.io',
  redirects: { '/works': '/works/01' },
});
