import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwind from '@tailwindcss/vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// The build writes one self-contained file to M1/prototype/index.html.
export default defineConfig({
  plugins: [react(), tailwind(), viteSingleFile()],
  build: { outDir: '..', emptyOutDir: false, assetsInlineLimit: 100_000_000 },
  test: { include: ['tests/**/*.test.ts'] },
});
