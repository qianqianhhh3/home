import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://xn--twt-zz0ja.xyz/',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
