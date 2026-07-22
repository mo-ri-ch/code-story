/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Precaches every built asset — including the lazy-loaded camp
    // chunks — so a camp visited for the first time while offline still
    // loads, not just camps already opened in the current session
    // (PRD §8: "after first load, camps should work without network").
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'Code Story — How Humans Taught Machines',
        short_name: 'Code Story',
        description: 'An interactive journey through the history of programming, for kids 10-15.',
        start_url: '/',
        display: 'standalone',
        background_color: '#fafaf8',
        theme_color: '#0072b2',
        icons: [],
      },
      workbox: {
        // Precache the whole build output, camp chunks included, so any
        // camp works offline after the very first visit to the app.
        globPatterns: ['**/*.{js,css,html,svg}'],
      },
    }),
  ],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    // Several camp tests drive real (non-fake) timers through multi-step
    // animations. The default 5s timeout gets flaky once enough test files
    // run in parallel and contend for CPU — give them more headroom.
    testTimeout: 15000,
  },
});
