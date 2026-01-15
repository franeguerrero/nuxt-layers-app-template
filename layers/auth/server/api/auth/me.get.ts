import { createSharedLogger } from '~/utils/logger'
import type { User, AuthResponse } from '../../../shared/types'

const logger = createSharedLogger('AuthMeAPI')

/**
 * API endpoint para obtener usuario actual
 * @description Retorna los datos del usuario autenticado
 */
export default defineEventHandler(async (event): Promise<AuthResponse> => {
  logger.info('GET /api/auth/me')

  try {
    // Obtener token del header
    const authHeader = getHeader(event, 'authorization')

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      logger.warn('Token no proporcionado')

      setResponseStatus(event, 401)
      return {
        success: false,
        user: null,
        token: null,
        message: 'Token de autenticación requerido'
      }
    }

    const token = authHeader.substring(7) // Remover 'Bearer '

    // En una implementación real, aquí:
    // 1. Verificarías el JWT
    // 2. Extraerías el userId del payload
    // 3. Buscarías el usuario en la base de datos

    // Simulación: verificar tokens mock
    if (token.startsWith('mock-jwt-token-')) {
      const mockUser: User = {
        id: 'user-123-demo',
        email: 'demo@example.com',
        name: 'Usuario Demo',
        role: 'user',
        createdAt: new Date(),
        updatedAt: new Date()
      }

      logger.success('Usuario autenticado encontrado', { userId: mockUser.id })

      return {
        success: true,
        user: mockUser,
        token,
        message: 'Usuario autenticado'
      }
    }

    if (token.startsWith('mock-jwt-admin-')) {
      const mockAdmin: User = {
        id: 'admin-001',
        email: 'admin@example.com',
        name: 'Administrador',
        role: 'admin',
        createdAt: new Date(),
        updatedAt: new Date()
      }

      logger.success('Admin autenticado encontrado', { userId: mockAdmin.id })

      return {
        success: true,
        user: mockAdmin,
        token,
        message: 'Usuario autenticado'
      }
    }

    // Token inválido
    logger.warn('Token inválido')

    setResponseStatus(event, 401)
    return {
      success: false,
      user: null,
      token: null,
      message: 'Token inválido o expirado'
    }
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Error desconocido'
    logger.error('Error verificando usuario:', errorMessage)

    setResponseStatus(event, 500)
    return {
      success: false,
      user: null,
      token: null,
      message: 'Error interno del servidor'
    }
  }
})
