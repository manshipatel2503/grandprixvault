import { defineConfig,configDefaults } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    globals: true,
    coverage: {
      enabled: false,
      reporter: ['text', 'lcov','cobertura'],
      provider: 'istanbul',
      reportsDirectory: './coverage',
      exclude:[
        ...configDefaults.exclude, 
        'src/provider/*',
        'src/styles/**',
        'src/main.tsx'
      ]
    },
    exclude:[
      ...configDefaults.exclude, 
      'src/config/*',
      'src/styles/**',
      'src/main.tsx'
    ]
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
