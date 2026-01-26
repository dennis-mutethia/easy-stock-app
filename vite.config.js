import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Proxy ANY request starting with /api to your backend
      '/api': {
        target: 'https://easy-stock-backend.vercel.app',
        changeOrigin: true,
        secure: true,        // Vercel uses HTTPS
        rewrite: (path) => path.replace(/^\/api/, ''),  // IMPORTANT: strips /api prefix
      },
    },
  },
});