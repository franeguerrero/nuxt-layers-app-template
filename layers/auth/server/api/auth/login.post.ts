import { createSharedLogger } from '~/utils/logger'
import type { User, AuthResponse } from '../../../shared/types'
import { loginSchema } from '../../../shared/schemas'

const logger = createSharedLogger('AuthLoginAPI')

/**
 * API endpoint para login de usuarios
 * @description Autentica un usuario con email y password
 */
export default defineEventHandler(async (event): Promise<AuthResponse> => {
  logger.info('POST /api/auth/login')

  try {
    const body = await readBody(event)

    // Validar credenciales con Zod
    const validationResult = loginSchema.safeParse(body)

    if (!validationResult.success) {
      const errors = validationResult.error.errors.map(e => e.message).join(', ')
      logger.warn('Validación fallida:', errors)

      setResponseStatus(event, 400)
      return {
        success: false,
        user: null,
        token: null,
        message: errors
      }
    }

    const { email, password } = validationResult.data

    // En una implementación real, aquí:
    // 1. Buscarías el usuario en la base de datos (Directus/Supabase)
    // 2. Verificarías el password con bcrypt
    // 3. Generarías un JWT

    // Simulación de autenticación para demo
    if (email === 'demo@example.com' && password === 'password123') {
      const mockUser: User = {
        id: 'user-123-demo',
        email,
        name: 'Usuario Demo',
        role: 'user',
        createdAt: new Date(),
        updatedAt: new Date()
      }

      // Generar token simulado (en producción usar JWT)
      const mockToken = `mock-jwt-token-${Date.now()}`

      logger.success('Login exitoso', { userId: mockUser.id })

      return {
        success: true,
        user: mockUser,
        token: mockToken,
        message: 'Login exitoso'
      }
    }

    // Admin demo
    if (email === 'admin@example.com' && password === 'admin123') {
      const mockAdmin: User = {
        id: 'admin-001',
        email,
        name: 'Administrador',
        role: 'admin',
        createdAt: new Date(),
        updatedAt: new Date()
      }

      const mockToken = `mock-jwt-admin-${Date.now()}`

      logger.success('Login admin exitoso', { userId: mockAdmin.id })

      return {
        success: true,
        user: mockAdmin,
        token: mockToken,
        message: 'Login exitoso'
      }
    }

    // Credenciales incorrectas
    logger.warn('Credenciales incorrectas', { email })

    setResponseStatus(event, 401)
    return {
      success: false,
      user: null,
      token: null,
      message: 'Credenciales incorrectas'
    }
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Error desconocido'
    logger.error('Error en login:', errorMessage)

    setResponseStatus(event, 500)
    return {
      success: false,
      user: null,
      token: null,
      message: 'Error interno del servidor'
    }
  }
})
