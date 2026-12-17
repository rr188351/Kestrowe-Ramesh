import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

// Vite config - https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Deploy builds may set BASE_PATH (e.g. "/Kestrowe-Ramesh/demo/" on GitHub Pages).
  const base = process.env.BASE_PATH || '/'

  return {
    base,
    build: {
      // Inline sourcemaps for development builds, minified output otherwise.
      sourcemap: mode === 'development' ? 'inline' : false,
      minify: mode !== 'development',
    },
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    server: {
      host: true,
      port: Number(process.env.PORT || 5174),
      strictPort: true,
    },
    preview: {
      host: true,
      port: Number(process.env.PORT || 5174),
    },
  }
})
