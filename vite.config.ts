import { statSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // The build stops when the app file is missing, so the site never goes out with a dead download button
  define: { __APP_SIZE__: Math.round(statSync('public/temhiro.apk').size / 1_000_000) },
})
