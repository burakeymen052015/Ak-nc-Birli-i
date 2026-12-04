import { defineConfig } from 'vite';

export default defineConfig({
  // GitHub Pages needs its repository prefix; Capacitor loads assets locally.
  base: process.env.CAPACITOR ? './' : '/Ak-nc-Birli-i/'
});
