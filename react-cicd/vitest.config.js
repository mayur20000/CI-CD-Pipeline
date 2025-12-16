import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.js'
  },
  resolve: {
    alias: {
      '\\.(css|less|scss|sass)$': '/src/test/__mocks__/fileMock.js',
      '\\.(svg|png|jpg|jpeg)$': '/src/test/__mocks__/fileMock.js'
    }
  }
})
