import { createSharedLogger } from '~/utils/logger'
import type { User, AuthResponse } from '../../../shared/types'
import { registerSchema } from '../../../shared/schemas'

const logger = createSharedLogger('AuthRegisterAPI')

/**
 * API endpoint para registro de usuarios
 * @description Registra un nuevo usuario en el sistema
 */
export default defineEventHandler(async (event): Promise<AuthResponse> => {
  logger.info('POST /api/auth/register')

  try {
    const body = await readBody(event)

    // Validar datos con Zod
    const validationResult = registerSchema.safeParse(body)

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

    const { email, name, password: _password } = validationResult.data
    // _password reservado para hasheo con bcrypt en implementación real

    // En una implementación real, aquí:
    // 1. Verificarías si el email ya existe en la base de datos
    // 2. Hashearías el password con bcrypt
    // 3. Crearías el usuario en Directus/Supabase
    // 4. Generarías un JWT

    // Simulación: verificar si el email ya existe (demo)
    const existingEmails = ['demo@example.com', 'admin@example.com']
    if (existingEmails.includes(email)) {
      logger.warn('Email ya registrado', { email })

      setResponseStatus(event, 409)
      return {
        success: false,
        user: null,
        token: null,
        message: 'El email ya está registrado'
      }
    }

    // Crear usuario simulado
    const newUser: User = {
      id: `user-${Date.now()}`,
      email,
      name,
      role: 'user',
      createdAt: new Date(),
      updatedAt: new Date()
    }

    // Generar token simulado
    const mockToken = `mock-jwt-token-${Date.now()}`

    logger.success('Registro exitoso', { userId: newUser.id, email })

    return {
      success: true,
      user: newUser,
      token: mockToken,
      message: 'Registro exitoso'
    }
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Error desconocido'
    logger.error('Error en registro:', errorMessage)

    setResponseStatus(event, 500)
    return {
      success: false,
      user: null,
      token: null,
      message: 'Error interno del servidor'
    }
  }
})
