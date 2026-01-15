/**
 * Tipos compartidos para el sistema de Feature Flags
 * @description Estos tipos se pueden usar tanto en cliente como en servidor
 */

/**
 * Configuración de una feature flag individual
 */
export interface FeatureConfig {
  /** Nombre identificador de la feature */
  name: string
  /** Lista de sub-features que incluye */
  features: string[]
  /** Rutas asociadas a esta feature */
  routes: string[]
  /** Descripción de la feature */
  description: string
  /** Estado de habilitación */
  enabled: boolean
}

/**
 * Mapa genérico de feature flags
 * Permite agregar nuevas features dinámicamente
 */
export type FeatureFlags = Record<string, FeatureConfig>

/**
 * Respuesta del API de feature flags
 */
export interface FeatureFlagsApiResponse {
  success: boolean
  data: {
    features: FeatureFlags
    lastUpdated: string
    version: string
    initialized?: boolean
  } | null
  error?: string
  timestamp: number
}

/**
 * Estado de las feature flags en la aplicación
 */
export interface FeatureFlagsState {
  features: FeatureFlags | null
  initialized: boolean
  lastUpdated: Date | null
  version: string | null
}
