import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' makes the build work at any URL:
// username.github.io/any-repo-name/, a custom domain, or plain file hosting.
export default defineConfig({
  plugins: [react()],
  base: './',
})
