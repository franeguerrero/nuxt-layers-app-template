import { createSharedLogger } from '~/utils/logger'

const logger = createSharedLogger('AuthLogoutAPI')

interface LogoutResponse {
  success: boolean
  message: string
}

/**
 * API endpoint para logout de usuarios
 * @description Cierra la sesión del usuario actual
 */
export default defineEventHandler(async (event): Promise<LogoutResponse> => {
  logger.info('POST /api/auth/logout')

  try {
    // En una implementación real, aquí:
    // 1. Invalidarías el token JWT en una blacklist
    // 2. Eliminarías la sesión de la base de datos
    // 3. Limpiarías cualquier cache relacionado

    // Obtener token del header (opcional, para logging)
    const authHeader = getHeader(event, 'authorization')
    const hasToken = authHeader?.startsWith('Bearer ')

    if (hasToken) {
      logger.info('Invalidando sesión con token')
      // Aquí invalidarías el token
    }

    // Eliminar cookie de sesión si existe
    deleteCookie(event, 'auth_token')

    logger.success('Logout exitoso')

    return {
      success: true,
      message: 'Sesión cerrada correctamente'
    }
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Error desconocido'
    logger.error('Error en logout:', errorMessage)

    setResponseStatus(event, 500)
    return {
      success: false,
      message: 'Error al cerrar sesión'
    }
  }
})
