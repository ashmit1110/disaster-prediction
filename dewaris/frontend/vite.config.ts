import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Alias no longer needed for /mapbox sub-path
    }
  },
  server: {
    port: 5173,
    host: true
  }
});
