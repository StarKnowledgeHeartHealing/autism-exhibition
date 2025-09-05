import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages 如非根域名，请将 base 改为仓库名，例如 '/autism-exhibition/'
export default defineConfig({
  plugins: [react()],
  base: '/autism-exhibition/',
});


