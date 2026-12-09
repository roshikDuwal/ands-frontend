import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import { nitro } from 'nitro/vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'


export default defineConfig(() => {
  return {
    resolve: {
      tsconfigPaths: true,
    },
    server: {
      port: 3000,
    },
    plugins: [
      tanstackStart({
        prerender: {
          enabled: true,
          crawlLinks: true,
          failOnError: true,
        },
      }),
      nitro(),
      viteReact(),
      tailwindcss(),
    ],
  }
})
