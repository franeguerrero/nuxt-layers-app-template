/**
 * Composables para gestionar toda la lógica relacionada con las feature flags
 */
import type { FeatureConfig, FeatureFlags } from '../../shared/types/feature-flags'

export function useFeatureFlags() {
  const logger = useLogger('UseFeatureFlags')
  const { tryCatch } = useErrorHandler({ context: 'UseFeatureFlags', showToast: false })

  /**
   * Obtiene las feature flags desde el servidor
   * @returns {Promise<FeatureFlags | null>} - Promise con las feature flags
   */
  async function getFeatureFlagsFromServer(): Promise<FeatureFlags | null> {
    const result = await tryCatch(async () => {
      const { data } = await useFetch('/api/feature-flags')
      return data.value?.data?.features ?? null
    }, 'getFeatureFlagsFromServer')

    if (!result.success) {
      logger.warn('Error obteniendo feature flags del servidor, usando fallback')
      return null
    }

    return result.data
  }

  /**
   * Obtiene las feature flags desde la app config
   * @returns { FeatureFlags | null} - Objecto con las feature flags
   */
  function getFeatureFlagsFromAppConfig(): FeatureFlags | null {
    const { features } = useAppConfig()
    return features
  }

  /**
   * Obtiene las feature flags desde la app config
   * @returns { boolean } - True si las feature flags se han inicializado desde el servidor
   */
  function getFeatureFlagsInitializedFromAppConfig(): boolean {
    const { featuresInitializedFromServer } = useAppConfig()
    return featuresInitializedFromServer
  }

  /**
   * Establece las feature flags en la app config
   * @param featureFlags - Feature flags
   */
  function setFeatureFlags(featureFlags: FeatureFlags) {
    if (!featureFlags) {
      return
    }
    const appConfig = useAppConfig()
    // Cast necesario: el tipo inferido de appConfig.features es específico,
    // pero el servidor puede devolver cualquier estructura de FeatureFlags
    ;(appConfig as { features: FeatureFlags }).features = featureFlags
    appConfig.featuresInitializedFromServer = true
  }

  /**
   * Inicializa las feature flags desde el servidor
   * @returns Promise<boolean> - true si se inicializaron correctamente
   */
  async function initializeFeatureFlags(): Promise<boolean> {
    const featureFlagsInitialized = getFeatureFlagsInitializedFromAppConfig()
    if (featureFlagsInitialized) {
      logger.info('Feature flags ya inicializadas')
      return true
    }

    const result = await tryCatch(async () => {
      await waitFor(1000)
      const featureFlagsFromServer = await getFeatureFlagsFromServer()

      if (featureFlagsFromServer) {
        setFeatureFlags(featureFlagsFromServer)
        logger.info('Feature flags inicializadas desde el servidor', featureFlagsFromServer)
        return true
      }

      logger.warn('No se obtuvieron feature flags del servidor, usando configuración local')
      return false
    }, 'initializeFeatureFlags')

    return result.success && result.data === true
  }

  /**
   * Verifica si una feature específica está habilitada
   * @param featureKey - Clave de la feature a verificar
   * @returns true si la feature existe y está habilitada
   */
  function isFeatureEnabled(featureKey: string): boolean {
    const features = getFeatureFlagsFromAppConfig()
    if (!features || !features[featureKey]) {
      logger.warn(`Feature "${featureKey}" no encontrada`)
      return false
    }
    return features[featureKey].enabled
  }

  /**
   * Obtiene la configuración de una feature específica
   * @param featureKey - Clave de la feature
   * @returns Configuración de la feature o null si no existe
   */
  function getFeature(featureKey: string): FeatureConfig | null {
    const features = getFeatureFlagsFromAppConfig()
    return features?.[featureKey] ?? null
  }

  /**
   * Verifica si una ruta está asociada a alguna feature habilitada
   * @param route - Ruta a verificar
   * @returns true si la ruta pertenece a una feature habilitada
   */
  function isRouteEnabled(route: string): boolean {
    const features = getFeatureFlagsFromAppConfig()
    if (!features) return true // Si no hay features, permitir todo

    for (const [_key, config] of Object.entries(features)) {
      // Verificar si la ruta coincide con alguna de las rutas de la feature
      const matchesRoute = config.routes.some((featureRoute) => {
        // Soporte para wildcards simples (ej: /auth/*)
        if (featureRoute.endsWith('/*')) {
          const baseRoute = featureRoute.slice(0, -2)
          return route.startsWith(baseRoute)
        }
        return route === featureRoute || route.startsWith(featureRoute + '/')
      })

      if (matchesRoute) {
        return config.enabled
      }
    }

    // Si la ruta no está asociada a ninguna feature, permitir acceso
    return true
  }

  /**
   * Obtiene todas las features habilitadas
   * @returns Array con las claves de las features habilitadas
   */
  function getEnabledFeatures(): string[] {
    const features = getFeatureFlagsFromAppConfig()
    if (!features) return []

    return Object.entries(features)
      .filter(([_key, config]) => config.enabled)
      .map(([key]) => key)
  }

  /**
   * Obtiene todas las features deshabilitadas
   * @returns Array con las claves de las features deshabilitadas
   */
  function getDisabledFeatures(): string[] {
    const features = getFeatureFlagsFromAppConfig()
    if (!features) return []

    return Object.entries(features)
      .filter(([_key, config]) => !config.enabled)
      .map(([key]) => key)
  }

  /**
   * Habilita o deshabilita una feature
   * @param featureKey - Clave de la feature
   * @param enabled - Estado de habilitación
   */
  function toggleFeature(featureKey: string, enabled: boolean): void {
    const appConfig = useAppConfig()
    const features = appConfig.features as FeatureFlags | null

    if (!features || !features[featureKey]) {
      logger.warn(`Feature "${featureKey}" no encontrada para toggle`)
      return
    }

    features[featureKey].enabled = enabled
    logger.info(`Feature "${featureKey}" ${enabled ? 'habilitada' : 'deshabilitada'}`)
  }

  return {
    // Getters y setters básicos
    getFeatureFlagsFromServer,
    getFeatureFlagsFromAppConfig,
    getFeatureFlagsInitializedFromAppConfig,
    setFeatureFlags,
    initializeFeatureFlags,

    // Helpers para consultar features
    isFeatureEnabled,
    getFeature,
    isRouteEnabled,
    getEnabledFeatures,
    getDisabledFeatures,
    toggleFeature
  }
}
