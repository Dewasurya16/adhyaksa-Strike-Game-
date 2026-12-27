import { defineConfig } from 'astro/config';
import { alamatSitus } from './src/pengaturan.js';

export default defineConfig({
  site: alamatSitus || undefined,
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'auto' },
  // Pemadat CSS dimatikan: ia merusak animation-timeline, sehingga gerak yang mengikuti gulir mati
  vite: { build: { chunkSizeWarningLimit: 900, cssMinify: false } },
});