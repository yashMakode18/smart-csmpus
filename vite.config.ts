import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  root: 'client',       // 👈 If index.html is in client/
  build: {
    outDir: '../dist',  // 👈 Adjust path if needed
  },
  plugins: [react()],
});
