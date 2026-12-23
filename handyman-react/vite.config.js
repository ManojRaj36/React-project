
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/React-project/',
  devtools: {
    apply: 'serve',
  },
  plugins: [react()],
})
