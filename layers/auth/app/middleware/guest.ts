/**
 * Middleware para rutas de invitados
 * @description Permite acceso solo a usuarios no autenticados (login, register)
 */
export default defineNuxtRouteMiddleware(async () => {
  const logger = useLogger('GuestMiddleware')
  const { isAuthenticated, checkAuth } = useAuth()

  // Si no hay estado de autenticación, verificar cookie
  if (!isAuthenticated.value) {
    await checkAuth()
  }

  // Si está autenticado, redirigir a home
  if (isAuthenticated.value) {
    logger.info('Usuario autenticado intentando acceder a ruta de invitados')
    return navigateTo('/')
  }
})
