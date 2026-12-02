import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/setupTests.ts'],
    // Les tests qui rendent toute l'application prennent ~1 s seuls, mais peuvent dépasser
    // les 5 s par défaut quand toute la suite tourne en parallèle (machine ou CI chargée).
    testTimeout: 15000,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'lcov'],
      thresholds: {
        lines: 75,
        functions: 55,
        statements: 75,
        branches: 70
      }
    }
  }
})
