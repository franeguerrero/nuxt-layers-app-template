/**
 * Composable para manejo centralizado de errores
 * @description Proporciona utilidades para capturar, formatear y reportar errores de forma consistente
 */

/**
 * Tipos de error soportados
 */
export type ErrorType = 'network' | 'validation' | 'auth' | 'permission' | 'notFound' | 'server' | 'unknown'

/**
 * Estructura de error normalizada
 */
export interface AppError {
  /** Tipo de error para categorización */
  type: ErrorType
  /** Mensaje legible para el usuario */
  message: string
  /** Código de error (HTTP status o código interno) */
  code?: number | string
  /** Detalles técnicos (solo en desarrollo) */
  details?: unknown
  /** Timestamp del error */
  timestamp: Date
  /** Contexto donde ocurrió el error */
  context?: string
  /** Si el error es recuperable */
  recoverable: boolean
}

/**
 * Opciones para el manejo de errores
 */
export interface ErrorHandlerOptions {
  /** Contexto donde se usa el handler (para logging) */
  context?: string
  /** Mostrar toast de error al usuario */
  showToast?: boolean
  /** Callback personalizado para errores */
  onError?: (error: AppError) => void
  /** Intentar recuperación automática */
  autoRecover?: boolean
}

/**
 * Resultado de una operación con manejo de errores
 */
export interface Result<T> {
  success: boolean
  data: T | null
  error: AppError | null
}

/**
 * Composable para manejo centralizado de errores
 * @param options - Opciones de configuración
 */
export function useErrorHandler(options: ErrorHandlerOptions = {}) {
  const logger = useLogger(options.context || 'ErrorHandler')
  const toast = useToast()

  const { showToast = true, onError, context } = options

  /**
   * Detecta el tipo de error basándose en el error recibido
   */
  function detectErrorType(error: unknown): ErrorType {
    if (error instanceof Error) {
      const message = error.message.toLowerCase()

      // Errores de red
      if (message.includes('network') || message.includes('fetch') || message.includes('timeout')) {
        return 'network'
      }

      // Errores de validación
      if (message.includes('validation') || message.includes('invalid') || message.includes('required')) {
        return 'validation'
      }

      // Errores de autenticación
      if (message.includes('unauthorized') || message.includes('401') || message.includes('auth')) {
        return 'auth'
      }

      // Errores de permisos
      if (message.includes('forbidden') || message.includes('403') || message.includes('permission')) {
        return 'permission'
      }

      // Errores de recurso no encontrado
      if (message.includes('not found') || message.includes('404')) {
        return 'notFound'
      }

      // Errores de servidor
      if (message.includes('500') || message.includes('server')) {
        return 'server'
      }
    }

    // Verificar si es un error de fetch con status
    if (typeof error === 'object' && error !== null) {
      const errorObj = error as Record<string, unknown>
      const status = errorObj.status || errorObj.statusCode

      if (typeof status === 'number') {
        if (status === 401) return 'auth'
        if (status === 403) return 'permission'
        if (status === 404) return 'notFound'
        if (status >= 400 && status < 500) return 'validation'
        if (status >= 500) return 'server'
      }
    }

    return 'unknown'
  }

  /**
   * Obtiene el mensaje de error apropiado para el usuario
   */
  function getUserMessage(type: ErrorType, originalMessage?: string): string {
    const messages: Record<ErrorType, string> = {
      network: 'Error de conexión. Verifica tu conexión a internet e intenta nuevamente.',
      validation: 'Los datos ingresados no son válidos. Por favor, revisa e intenta nuevamente.',
      auth: 'Tu sesión ha expirado. Por favor, inicia sesión nuevamente.',
      permission: 'No tienes permisos para realizar esta acción.',
      notFound: 'El recurso solicitado no fue encontrado.',
      server: 'Error en el servidor. Por favor, intenta más tarde.',
      unknown: 'Ha ocurrido un error inesperado. Por favor, intenta nuevamente.'
    }

    // En desarrollo, mostrar mensaje original si existe
    if (import.meta.dev && originalMessage) {
      return `${messages[type]} (${originalMessage})`
    }

    return messages[type]
  }

  /**
   * Obtiene el código de error del objeto error
   */
  function getErrorCode(error: unknown): number | string | undefined {
    if (typeof error === 'object' && error !== null) {
      const errorObj = error as Record<string, unknown>
      return (errorObj.status || errorObj.statusCode || errorObj.code) as number | string | undefined
    }
    return undefined
  }

  /**
   * Normaliza cualquier error a la estructura AppError
   */
  function normalizeError(error: unknown, customContext?: string): AppError {
    const type = detectErrorType(error)
    const originalMessage = error instanceof Error ? error.message : String(error)
    const code = getErrorCode(error)

    const appError: AppError = {
      type,
      message: getUserMessage(type, originalMessage),
      code,
      timestamp: new Date(),
      context: customContext || context,
      recoverable: ['network', 'server', 'auth'].includes(type),
      details: import.meta.dev ? error : undefined
    }

    return appError
  }

  /**
   * Muestra notificación de error al usuario
   */
  function notifyError(error: AppError): void {
    const colorMap: Record<ErrorType, 'error' | 'warning' | 'info'> = {
      network: 'error',
      validation: 'warning',
      auth: 'warning',
      permission: 'error',
      notFound: 'info',
      server: 'error',
      unknown: 'error'
    }

    toast.add({
      title: 'Error',
      description: error.message,
      color: colorMap[error.type]
    })
  }

  /**
   * Maneja un error de forma centralizada
   */
  function handleError(error: unknown, customContext?: string): AppError {
    const appError = normalizeError(error, customContext)

    // Logging según severidad
    if (appError.type === 'server' || appError.type === 'unknown') {
      logger.error(`[${appError.type}] ${appError.message}`, appError.details)
    } else {
      logger.warn(`[${appError.type}] ${appError.message}`)
    }

    // Mostrar toast si está habilitado
    if (showToast) {
      notifyError(appError)
    }

    // Ejecutar callback personalizado
    if (onError) {
      onError(appError)
    }

    // Manejar errores de autenticación
    if (appError.type === 'auth') {
      // Redirigir a login si el error es de autenticación
      navigateTo('/auth/login')
    }

    return appError
  }

  /**
   * Wrapper para ejecutar funciones async con manejo de errores
   * @param fn - Función async a ejecutar
   * @param errorContext - Contexto del error para logging
   * @returns Resultado con data o error
   */
  async function tryCatch<T>(
    fn: () => Promise<T>,
    errorContext?: string
  ): Promise<Result<T>> {
    try {
      const data = await fn()
      return { success: true, data, error: null }
    } catch (error) {
      const appError = handleError(error, errorContext)
      return { success: false, data: null, error: appError }
    }
  }

  /**
   * Wrapper síncrono para funciones con manejo de errores
   */
  function tryCatchSync<T>(
    fn: () => T,
    errorContext?: string
  ): Result<T> {
    try {
      const data = fn()
      return { success: true, data, error: null }
    } catch (error) {
      const appError = handleError(error, errorContext)
      return { success: false, data: null, error: appError }
    }
  }

  /**
   * Crea un error de aplicación personalizado
   */
  function createError(
    type: ErrorType,
    message: string,
    options: Partial<AppError> = {}
  ): AppError {
    return {
      type,
      message,
      timestamp: new Date(),
      context,
      recoverable: ['network', 'server', 'auth'].includes(type),
      ...options
    }
  }

  /**
   * Verifica si un resultado tiene error
   */
  function hasError<T>(result: Result<T>): result is Result<T> & { error: AppError } {
    return !result.success && result.error !== null
  }

  /**
   * Verifica si un resultado es exitoso
   */
  function isSuccess<T>(result: Result<T>): result is Result<T> & { data: T } {
    return result.success && result.data !== null
  }

  return {
    // Manejo de errores
    handleError,
    normalizeError,
    notifyError,

    // Wrappers try-catch
    tryCatch,
    tryCatchSync,

    // Utilidades
    createError,
    detectErrorType,
    getUserMessage,
    hasError,
    isSuccess
  }
}
