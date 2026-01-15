<script setup lang="ts">
const { user, isAuthenticated, logout, isLoading } = useAuth()

const handleLogout = async () => {
  try {
    await logout()
  } catch (error) {
    useLogger('AuthButton').error('Error al cerrar sesión:', error)
  }
}
</script>

<template>
  <div class="flex items-center gap-4">
    <template v-if="isAuthenticated">
      <div class="flex items-center gap-2">
        <UAvatar
          :src="user?.avatar"
          :alt="user?.name || 'Usuario'"
          size="sm"
        />
        <span class="text-sm text-gray-700">{{ user?.name || user?.email }}</span>
      </div>
      <UButton
        variant="ghost"
        color="error"
        :loading="isLoading"
        @click="handleLogout"
      >
        Cerrar sesión
      </UButton>
    </template>

    <template v-else>
      <UButton
        variant="ghost"
        to="/auth/login"
      >
        Iniciar sesión
      </UButton>
      <UButton
        to="/auth/register"
      >
        Registrarse
      </UButton>
    </template>
  </div>
</template>
