import { defineConfig } from 'vite';
import vituum from 'vituum';
import pug from '@vituum/vite-plugin-pug';

export default defineConfig({
  base: './',

  plugins: [
    vituum({
      pages: {
        dir: 'src/pages',
      },
    }),

    pug({
      root: 'src',
    }),
  ],

  server: {
    open: true,
  },
});
