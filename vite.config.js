import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import { editorial } from './scripts/editorial.mjs'
import path from 'path'

export default defineConfig(() => ({
  server: {
    host: '::',
    port: 8080,
    allowedHosts: ['lorvix-solutions.onrender.com'], // <-- Add your Render domain here
  },
  preview: {
    port: Number(process.env.PORT) || 4173,
    allowedHosts: ['lorvix-solutions.onrender.com'], // <-- Also allow on preview server
  },
  plugins: [react(), editorial()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
}))
