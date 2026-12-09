import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import { nitro } from 'nitro/vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// Note: the contact form calls the Express API at VITE_API_BASE_URL (see .env.*).
// Vite's `server.proxy` is not used because Nitro's dev server handles requests itself.
export default defineConfig(() => {
  return {
    resolve: {
      // Resolves the `@/*` alias declared in tsconfig.app.json
      tsconfigPaths: true,
    },
    server: {
      port: 3000,
    },
    plugins: [
      tanstackStart({
        // Every page is static content, so render them all to HTML at build time
        prerender: {
          enabled: true,
          crawlLinks: true,
          failOnError: true,
        },
      }),
      nitro(),
      // React's plugin must come after TanStack Start's
      viteReact(),
      tailwindcss(),
    ],
  }
})
