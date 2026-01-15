// https://nuxt.com/docs/api/configuration/nuxt-config
import pkg from './package.json'

export default defineNuxtConfig({
  // Compatibility

  // Layers
  extends: [
    './layers/auth'
    // Ejemplo de layer remota desde GitHub (descomentar para usar):
    // ['github:dforce2055/app-remota-2#main', { install: true }]
  ],

  // Modules
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@nuxt/image',
    '@nuxt/scripts',
    '@nuxt/test-utils/module',
    '@vueuse/nuxt',
    '@pinia/nuxt'
  ],

  // Dev Tools
  devtools: {
    enabled: true
  },

  // CSS
  css: ['~/assets/css/main.css'],

  /**
   * Runtime Config - Variables de entorno
   * https://nuxt.com/docs/api/nuxt-config#runtimeconfig
   *
   * Valores públicos (expuestos al cliente):
   * - Se sincronizan automáticamente desde package.json
   * - Pueden ser sobrescritos por variables de entorno con prefijo NUXT_PUBLIC_
   *
   * Valores privados (solo servidor):
   * - Pueden ser sobrescritos por variables de entorno con prefijo NUXT_
   */
  runtimeConfig: {
    // Privadas (solo servidor) - sobrescribibles con NUXT_*
    apiSecret: process.env.API_SECRET || '',
    databaseUrl: process.env.DATABASE_URL || '',

    // Públicas (cliente + servidor) - sobrescribibles con NUXT_PUBLIC_*
    public: {
      // Sincronizado desde package.json
      appName: pkg.name,
      appVersion: pkg.version,
      appDescription: pkg.description,
      nodeEnv: process.env.NODE_ENV || 'development',
      buildDate: new Date().toISOString(),

      // API URLs
      apiBaseUrl: process.env.NUXT_PUBLIC_API_BASE_URL || '/api',

      // Feature toggles
      enableAnalytics: process.env.NUXT_PUBLIC_ENABLE_ANALYTICS === 'true',
      enableDebug: process.env.NUXT_PUBLIC_ENABLE_DEBUG === 'true'
    }
  },

  // Route Rules
  routeRules: {
    '/': { prerender: true }
  },
  compatibilityDate: '2025-01-15',

  // ESLint Config
  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  }
})
