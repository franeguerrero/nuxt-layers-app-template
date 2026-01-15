// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  // Configuración específica de la layer auth

  // Alias para imports más limpios

  // Auto-importar composables del layer
  imports: {
    dirs: ['app/composables']
  },
  alias: {
    '#auth': './shared'
  },

  // Configuración de rutas del layer
  routeRules: {
    '/auth/**': { ssr: true },
    '/api/auth/**': { cors: true }
  }
})
