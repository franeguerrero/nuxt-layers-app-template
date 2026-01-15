/**
 * Middleware de autenticación
 * @description Protege rutas que requieren autenticación
 */
export default defineNuxtRouteMiddleware(async (to) => {
  const logger = useLogger('AuthMiddleware')
  const { isAuthenticated, checkAuth } = useAuth()

  // Rutas públicas que no requieren autenticación
  const publicRoutes = ['/auth/login', '/auth/register', '/auth/forgot-password']

  // Si la ruta es pública, permitir acceso
  if (publicRoutes.includes(to.path)) {
    // Si ya está autenticado y va a login/register, redirigir a home
    if (isAuthenticated.value) {
      logger.info('Usuario autenticado intentando acceder a ruta pública, redirigiendo a home')
      return navigateTo('/')
    }
    return
  }

  // Verificar si hay sesión activa
  if (!isAuthenticated.value) {
    logger.info('Verificando sesión existente...')
    const hasSession = await checkAuth()

    if (!hasSession) {
      logger.warn('Acceso denegado: usuario no autenticado', { path: to.path })
      const redirectUrl = `/auth/login?redirect=${encodeURIComponent(to.fullPath)}`
      return navigateTo(redirectUrl)
    }
  }

  logger.info('Acceso permitido', { path: to.path })
})
