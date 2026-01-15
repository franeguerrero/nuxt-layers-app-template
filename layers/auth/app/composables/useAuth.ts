import type { User, LoginCredentials, RegisterData, AuthState, AuthResponse } from '../../shared/types'
import { loginSchema, registerSchema } from '../../shared/schemas'
import type { ZodError } from 'zod'

/**
 * Composable para manejar autenticación de usuarios
 * @description Proporciona estado y métodos para login, logout, registro y gestión de sesión
 */
export function useAuth() {
  const logger = useLogger('useAuth')
  const { tryCatch, createError } = useErrorHandler({
    context: 'useAuth',
    showToast: true
  })

  // Estado de autenticación reactivo
  const state = useState<AuthState>('auth', () => ({
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: false,
    error: null
  }))

  // Computed properties
  const user = computed(() => state.value.user)
  const isAuthenticated = computed(() => state.value.isAuthenticated)
  const isLoading = computed(() => state.value.isLoading)
  const error = computed(() => state.value.error)

  /**
   * Establece el estado de carga
   */
  function setLoading(loading: boolean): void {
    state.value.isLoading = loading
  }

  /**
   * Establece un error en el estado
   */
  function setError(errorMessage: string | null): void {
    state.value.error = errorMessage
  }

  /**
   * Limpia el estado de autenticación
   */
  function clearAuth(): void {
    state.value = {
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: null
    }
  }

  /**
   * Establece el usuario autenticado en el estado
   */
  function setUser(userData: User, token: string): void {
    state.value.user = userData
    state.value.token = token
    state.value.isAuthenticated = true
    state.value.error = null
  }

  /**
   * Formatea errores de validación de Zod
   */
  function formatZodErrors(error: ZodError): string {
    return error.errors.map(e => e.message).join(', ')
  }

  /**
   * Realiza el proceso de login
   * @param credentials - Credenciales del usuario
   * @returns Respuesta de autenticación
   */
  async function login(credentials: LoginCredentials): Promise<AuthResponse> {
    logger.info('Iniciando proceso de login', { email: credentials.email })
    setLoading(true)
    setError(null)

    // Validar credenciales con Zod
    const validationResult = loginSchema.safeParse(credentials)
    if (!validationResult.success) {
      const validationError = formatZodErrors(validationResult.error)
      const appError = createError('validation', validationError)
      setError(appError.message)
      setLoading(false)
      return {
        success: false,
        user: null,
        token: null,
        message: validationError
      }
    }

    const result = await tryCatch(async () => {
      const response = await $fetch<AuthResponse>('/api/auth/login', {
        method: 'POST',
        body: validationResult.data
      })

      if (response.success && response.user && response.token) {
        setUser(response.user, response.token)
        logger.success('Login exitoso', { userId: response.user.id })

        // Guardar token en cookie si "remember" está activo
        if (credentials.remember) {
          const tokenCookie = useCookie('auth_token', {
            maxAge: 60 * 60 * 24 * 30, // 30 días
            secure: true,
            sameSite: 'strict'
          })
          tokenCookie.value = response.token
        }

        return response
      }

      // Error de autenticación del servidor
      setError(response.message || 'Error de autenticación')
      return response
    }, 'login')

    setLoading(false)

    if (!result.success || !result.data) {
      const errorMessage = result.error?.message || 'Error desconocido en login'
      setError(errorMessage)
      return {
        success: false,
        user: null,
        token: null,
        message: errorMessage
      }
    }

    return result.data
  }

  /**
   * Registra un nuevo usuario
   * @param data - Datos de registro
   * @returns Respuesta de autenticación
   */
  async function register(data: RegisterData): Promise<AuthResponse> {
    logger.info('Iniciando proceso de registro', { email: data.email })
    setLoading(true)
    setError(null)

    // Validar datos con Zod
    const validationResult = registerSchema.safeParse({
      ...data,
      confirmPassword: data.password
    })

    if (!validationResult.success) {
      const validationError = formatZodErrors(validationResult.error)
      setError(validationError)
      setLoading(false)
      return {
        success: false,
        user: null,
        token: null,
        message: validationError
      }
    }

    const result = await tryCatch(async () => {
      const response = await $fetch<AuthResponse>('/api/auth/register', {
        method: 'POST',
        body: {
          email: validationResult.data.email,
          password: validationResult.data.password,
          name: validationResult.data.name
        }
      })

      if (response.success && response.user && response.token) {
        setUser(response.user, response.token)
        logger.success('Registro exitoso', { userId: response.user.id })
        return response
      }

      setError(response.message || 'Error en registro')
      return response
    }, 'register')

    setLoading(false)

    if (!result.success || !result.data) {
      const errorMessage = result.error?.message || 'Error desconocido en registro'
      setError(errorMessage)
      return {
        success: false,
        user: null,
        token: null,
        message: errorMessage
      }
    }

    return result.data
  }

  /**
   * Cierra la sesión del usuario
   */
  async function logout(): Promise<void> {
    logger.info('Cerrando sesión')
    setLoading(true)

    await tryCatch(async () => {
      await $fetch('/api/auth/logout', {
        method: 'POST'
      })
      logger.success('Sesión cerrada correctamente')
    }, 'logout')

    // Limpiar cookie y estado siempre, incluso si hay error
    const tokenCookie = useCookie('auth_token')
    tokenCookie.value = null
    clearAuth()
    setLoading(false)

    await navigateTo('/auth/login')
  }

  /**
   * Verifica y restaura la sesión desde cookie/token
   */
  async function checkAuth(): Promise<boolean> {
    const tokenCookie = useCookie('auth_token')

    if (!tokenCookie.value) {
      return false
    }

    const result = await tryCatch(async () => {
      const response = await $fetch<AuthResponse>('/api/auth/me', {
        headers: {
          Authorization: `Bearer ${tokenCookie.value}`
        }
      })

      if (response.success && response.user) {
        setUser(response.user, tokenCookie.value ?? '')
        return true
      }

      return false
    }, 'checkAuth')

    if (!result.success || !result.data) {
      clearAuth()
      return false
    }

    return result.data
  }

  /**
   * Verifica si el usuario tiene un rol específico
   * @param role - Rol a verificar
   */
  function hasRole(role: User['role']): boolean {
    return state.value.user?.role === role
  }

  /**
   * Verifica si el usuario tiene alguno de los roles especificados
   * @param roles - Array de roles a verificar
   */
  function hasAnyRole(roles: User['role'][]): boolean {
    return roles.some(role => hasRole(role))
  }

  return {
    // Estado
    state: readonly(state),
    user,
    isAuthenticated,
    isLoading,
    error,

    // Métodos
    login,
    register,
    logout,
    checkAuth,
    hasRole,
    hasAnyRole,
    clearAuth
  }
}
