import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: { proxy: { '/api': 'http://localhost:4000' } },
  ssgOptions: {
    // Set the correct <html lang> on every prerendered page
    onPageRendered: (route, html) =>
      html.replace('<html lang="en">', `<html lang="${route.startsWith('/pt') ? 'pt' : 'en'}">`),
  },
})
