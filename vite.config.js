import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The site is published at the root of a custom domain
// (https://excellencypucollege.com), so assets use absolute paths ("/").
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    target: 'es2020',
    sourcemap: false, // don't publish source code maps
    cssCodeSplit: true,
  },
  test: {
    environment: 'jsdom',
    // Tests never post to the real Google Sheet, even when .env holds the endpoint.
    env: { VITE_SHEET_ENDPOINT: '' },
    setupFiles: ['./src/test/setup.js'],
    globals: true,
    css: false,
    include: ['src/**/*.test.{js,jsx}'],
    coverage: { reporter: ['text', 'html'], include: ['src/**/*.{js,jsx}'], exclude: ['src/test/**', 'src/**/*.test.*'] },
  },
});
