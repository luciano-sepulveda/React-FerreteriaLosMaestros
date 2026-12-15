import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
    coverage: {
      provider: 'v8',
      reportOnFailure: true,
      reporter: ['text', 'html', 'json-summary'],
      include: ['src/utils/**', 'src/services/**', 'src/components/**', 'src/context/**', 'src/hooks/**'],
      exclude: ['**/*.test.js', '**/*.test.jsx'],
    },
  },
})