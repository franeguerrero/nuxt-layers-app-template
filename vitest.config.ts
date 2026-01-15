import { defineConfig } from 'vitest/config'
import { defineVitestProject } from '@nuxt/test-utils/config'

export default defineConfig({
  test: {
    // Configuración de coverage
    coverage: {
      provider: 'v8',
      enabled: false, // Habilitar con: pnpm run test:coverage
      reporter: ['text', 'html', 'lcov', 'json'],
      reportsDirectory: './coverage',
      // Umbrales de cobertura mínimos (80%)
      thresholds: {
        lines: 80,
        functions: 80,
        branches: 80,
        statements: 80
      },
      // Archivos a incluir en el coverage
      include: [
        'app/composables/**/*.ts',
        'app/utils/**/*.ts',
        'layers/**/app/composables/**/*.ts',
        'layers/**/shared/**/*.ts',
        'server/api/**/*.ts',
        'layers/**/server/api/**/*.ts',
        'shared/**/*.ts'
      ],
      // Archivos a excluir del coverage
      exclude: [
        'node_modules/**',
        'test/**',
        '**/*.d.ts',
        '**/*.test.ts',
        '**/*.spec.ts',
        '.nuxt/**',
        '.output/**',
        'coverage/**',
        '**/*.config.ts',
        '**/types/**',
        '**/index.ts' // Re-exports
      ]
    },
    projects: [
      {
        test: {
          name: 'unit',
          include: ['test/{e2e,unit}/*.{test,spec}.ts'],
          environment: 'node'
        }
      },
      await defineVitestProject({
        test: {
          name: 'nuxt',
          include: ['test/nuxt/*.{test,spec}.ts'],
          environment: 'nuxt'
        }
      })
    ]
  }
})
