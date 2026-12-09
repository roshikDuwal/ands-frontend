import { defineConfig } from 'vitest/config'
import viteReact from '@vitejs/plugin-react'

// Kept separate from vite.config.ts so tests don't boot TanStack Start / Nitro
export default defineConfig({
  plugins: [viteReact()],
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.{ts,tsx}'],
    setupFiles: ['tests/setup/setupTests.ts'],
  },
})
