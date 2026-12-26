import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Pages: the "Why Austria" landing page (/), one page per university, and the Leoben guide (/guide.html).
export default defineConfig({
  plugins: [react()],
  build: { rollupOptions: { input: ['index.html', 'leoben.html', 'tu-graz.html', 'tu-wien.html', 'uni-vienna.html', 'jku-linz.html', 'guide.html'] } },
});
