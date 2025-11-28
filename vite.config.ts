import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000, // ← Change to any port you want (3000, 5173, 4000, etc.)
  }
})
