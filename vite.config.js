import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Two pages: the "Why Austria" landing page (/) and the Leoben guide (/guide.html).
export default defineConfig({
  plugins: [react()],
  build: { rollupOptions: { input: ['index.html', 'guide.html'] } },
});
