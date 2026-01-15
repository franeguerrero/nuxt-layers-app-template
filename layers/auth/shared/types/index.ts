/**
 * Tipos compartidos para el layer de autenticación
 */

/**
 * Representa un usuario autenticado
 */
export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  role: UserRole
  createdAt: Date
  updatedAt: Date
}

/**
 * Roles de usuario disponibles
 */
export type UserRole = 'admin' | 'user' | 'guest'

/**
 * Credenciales para login
 */
export interface LoginCredentials {
  email: string
  password: string
  remember?: boolean
}

/**
 * Datos para registro de usuario
 */
export interface RegisterData {
  email: string
  password: string
  name: string
}

/**
 * Respuesta de autenticación
 */
export interface AuthResponse {
  success: boolean
  user: User | null
  token: string | null
  message?: string
}

/**
 * Estado de autenticación
 */
export interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}

/**
 * Sesión de usuario
 */
export interface Session {
  id: string
  userId: string
  token: string
  expiresAt: Date
  createdAt: Date
}
