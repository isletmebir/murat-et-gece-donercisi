import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Site www.muratetgecedonercisi.com kök adresinden yayınlanıyor (public/CNAME)
export default defineConfig({
  base: '/',
  plugins: [react()],
})
