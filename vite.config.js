import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist', // Vercel looks for this by default
    emptyOutDir: true, // Clears old files before build
  },
  server: {
    port: 3000, // Optional: Sets dev server port
  },
  preview: {
    port: 3000, // Optional: Sets preview port
  },
});