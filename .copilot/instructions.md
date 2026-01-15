# Instrucciones para GitHub Copilot

Este archivo contiene las instrucciones principales para que Copilot entienda el proyecto y genere codigo consistente.

## Contexto del Proyecto

Este es un template de **Nuxt 4** con arquitectura de **Layers** para desarrollo modular.

### Stack Tecnologico
- **Framework**: Nuxt 4
- **UI Library**: Nuxt UI v4
- **State Management**: Pinia
- **Lenguaje**: TypeScript estricto
- **Testing**: Vitest + @nuxt/test-utils
- **Linting**: ESLint con reglas personalizadas

## Convenciones de Idioma

Manten consistencia en el uso de idiomas:

- **Codigo**: Siempre en ingles (variables, funciones, clases, archivos)
- **Comentarios**: En español para mejor comprension del equipo
- **Documentacion**: En español (README, JSDoc, comentarios OpenAPI)
- **Archivos y directorios**: En ingles (kebab-case para archivos y directorios)
- **Mensajes de log**: En español para mejor comprension del equipo
- **Mensajes de error**: En ingles (para consistencia con librerias externas)

```typescript
// ✅ Buen ejemplo - Codigo en ingles, comentarios en español
class UserService {
  /**
   * Crea un nuevo usuario en el sistema
   * @param userData - Datos del usuario a crear
   * @returns Promise que resuelve con el usuario creado
   */
  async createUser(userData: CreateUserDto): Promise<User> {
    // Validar que el email no este en uso
    const existingUser = await this.userRepository.findByEmail(userData.email);
    if (existingUser) {
      throw new Error('Email already exists');
    }
    return await this.userRepository.create(userData);
  }
}

// ✅ Buen ejemplo - Variables y funciones en ingles
const userAuthenticationService = new UserAuthenticationService();
const isUserAuthenticated = await checkUserAuthentication(userId);

// ❌ Mal ejemplo - Codigo en español
class ServicioUsuario {
  async crearUsuario(datosUsuario: any): Promise<any> { /* ... */ }
}
```

## Reglas Criticas de Codigo

### 1. NO usar console.log
ESLint bloquea `console.log`. Usar el sistema de logging:

```typescript
// En componentes Vue y composables (auto-importado)
const logger = useLogger('NombreComponente')
logger.info('mensaje')
logger.warn('mensaje')
logger.error('mensaje')
logger.debug('solo en desarrollo')
logger.success('operacion completada')

// En endpoints del servidor
import { createSharedLogger } from '~/utils/logger'
const logger = createSharedLogger('NombreEndpoint')
```

### 2. Function Declarations, NO Arrow Functions para Exports
ESLint fuerza esta regla:

```typescript
// CORRECTO
export function getUserById(id: string): User | null {
  return users.find(user => user.id === id)
}

// INCORRECTO - Error de ESLint
export const getUserById = (id: string): User | null => { ... }
```

Arrow functions permitidas para: callbacks, event handlers, metodos de array.

### 3. TypeScript Estricto
- Tipos de retorno explicitos en funciones
- Interfaces para objetos complejos
- Usar Zod para validacion de datos en APIs
- JSDoc en funciones exportadas

```typescript
/**
 * Obtiene un usuario por su ID
 * @param id - Identificador unico del usuario
 * @returns Usuario encontrado o null
 */
export function getUserById(id: string): User | null {
  // implementacion
}
```

### 4. Estructura de una Layer
Cada layer sigue esta estructura:

```
layers/<nombre>/
├── app/
│   ├── components/       # Componentes Vue
│   ├── composables/      # Composables (useXxx)
│   ├── pages/            # Paginas (rutas auto-generadas)
│   └── middleware/       # Middleware de navegacion
├── server/
│   └── api/              # Endpoints API (Nitro/H3)
├── shared/
│   ├── types/            # Interfaces TypeScript
│   └── schemas/          # Schemas Zod
├── nuxt.config.ts        # Config de la layer
└── package.json          # Dependencias
```

### 5. Feature Flags
Configuradas en `app/app.config.ts`:

```typescript
features: {
  'mi-feature': {
    name: 'mi-feature',
    features: ['sub-feature-1', 'sub-feature-2'],
    routes: ['/mi-feature', '/mi-feature/*'],
    description: 'Descripcion de la feature',
    enabled: true
  }
}
```

## Patrones de Codigo

### Composable Tipico
```typescript
// layers/xxx/app/composables/useXxx.ts
/**
 * Composable para gestionar [feature]
 * @returns Metodos y estado de la feature
 */
export function useXxx() {
  const logger = useLogger('useXxx')

  const items = ref<Item[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchItems(): Promise<void> {
    logger.info('Fetching items')
    loading.value = true

    try {
      const { data } = await useFetch('/api/items')
      items.value = data.value ?? []
      logger.success(`Fetched ${items.value.length} items`)
    } catch (err) {
      error.value = 'Error fetching items'
      logger.error('Error:', err)
    } finally {
      loading.value = false
    }
  }

  return {
    items: readonly(items),
    loading: readonly(loading),
    error: readonly(error),
    fetchItems
  }
}
```

### Componente Vue Tipico
```vue
<script setup lang="ts">
interface Props {
  title?: string
}

const props = withDefaults(defineProps<Props>(), {
  title: 'Default'
})

const logger = useLogger('MyComponent')

onMounted(() => {
  logger.info('Component mounted')
})
</script>

<template>
  <UCard>
    <template #header>
      <h2>{{ props.title }}</h2>
    </template>
    <!-- contenido -->
  </UCard>
</template>
```

### API Endpoint Tipico
```typescript
// layers/xxx/server/api/items.get.ts
import { createSharedLogger } from '~/utils/logger'

const logger = createSharedLogger('ItemsAPI')

export default defineEventHandler(async (event) => {
  logger.info('GET /api/items')

  try {
    const items: Item[] = []

    logger.success(`Returning ${items.length} items`)
    return {
      success: true,
      data: items
    }
  } catch (error) {
    logger.error('Error:', error)
    throw createError({
      statusCode: 500,
      message: 'Internal server error'
    })
  }
})
```

## Comandos de Desarrollo

```bash
pnpm run dev              # Servidor de desarrollo
pnpm run build            # Compilar produccion
pnpm run lint             # Verificar ESLint
pnpm run typecheck        # Verificar tipos
pnpm run test             # Ejecutar todos los tests
pnpm run test:unit        # Solo tests unitarios
pnpm run test:nuxt        # Tests de integracion Nuxt
pnpm run add-new-feature  # Crear nueva layer
pnpm run validate-layer   # Validar estructura de layers
```

## Archivos de Referencia

Antes de generar codigo, revisar estos archivos como referencia:

| Proposito | Archivo |
|-----------|---------|
| Arquitectura general | `.copilot/architecture.md` |
| Protocolo de desarrollo | `.copilot/_guidelines-for-developing-software-with-AI.md` |
| Ejemplo de layer | `layers/auth/` |
| Ejemplo de composable | `app/composables/useFeatureFlags.ts` |
| Ejemplo de API | `server/api/feature-flags.get.ts` |
| Ejemplo de test | `test/unit/feature-flags.test.ts` |

## Anti-Patrones a Evitar

- NO usar console.log (usar logger)
- NO usar arrow functions para exports
- NO crear layer sin tests
- NO ignorar errores de TypeScript
- NO hardcodear valores que deben ser config
- NO omitir tipos de retorno en funciones
