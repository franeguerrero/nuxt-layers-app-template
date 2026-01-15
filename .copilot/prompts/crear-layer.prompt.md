# Prompt: Crear Nueva Layer

Usa este prompt como guia cuando necesites crear una nueva layer para el proyecto.

## Prerequisitos

Antes de comenzar, asegurate de:
1. Tener el nombre de la layer en kebab-case (ej: user-management)
2. Haber leido `.copilot/instructions.md`
3. Haber revisado una layer existente como referencia (ej: `layers/auth/`)

## Paso 1: Ejecutar Script de Creacion

```bash
pnpm run add-new-feature "<nombre-layer>"
```

Este comando crea automaticamente:
- Estructura de directorios
- Pagina de entrada
- Archivo de test basico
- Configuracion de la layer

## Paso 2: Registrar Layer en nuxt.config.ts

Agregar al array `extends`:

```typescript
export default defineNuxtConfig({
  extends: [
    './layers/auth',
    './layers/<nombre-layer>'  // Agregar aqui
  ],
  // ...
})
```

## Paso 3: Configurar Feature Flag

En `app/app.config.ts`:

```typescript
features: {
  // ... otras features
  '<nombre-layer>': {
    name: '<nombre-layer>',
    features: ['feature-1', 'feature-2'],
    routes: ['/<nombre-layer>', '/<nombre-layer>/*'],
    description: 'Descripcion de la layer',
    enabled: true
  }
}
```

## Paso 4: Estructura a Completar

```
layers/<nombre-layer>/
├── app/
│   ├── components/
│   │   └── MyComponent.vue       # Componentes de UI
│   ├── composables/
│   │   └── use<Feature>.ts       # Logica reutilizable
│   ├── pages/
│   │   └── <nombre-layer>/
│   │       └── index.vue         # Pagina principal
│   └── middleware/
│       └── <nombre>.ts           # Guards de navegacion
├── server/
│   └── api/
│       ├── items.get.ts          # GET /api/items
│       └── items.post.ts         # POST /api/items
├── shared/
│   ├── types/
│   │   └── index.ts              # Interfaces TypeScript
│   └── schemas/
│       └── index.ts              # Schemas Zod
├── nuxt.config.ts
└── package.json
```

## Paso 5: Implementar Tipos

```typescript
// layers/<nombre>/shared/types/index.ts

export interface MyEntity {
  id: string
  name: string
  createdAt: Date
  updatedAt: Date
}

export interface CreateMyEntityDto {
  name: string
}
```

## Paso 6: Implementar Composable

```typescript
// layers/<nombre>/app/composables/useMyFeature.ts

/**
 * Composable para gestionar [feature]
 * @returns Metodos y estado
 */
export function useMyFeature() {
  const logger = useLogger('useMyFeature')

  const items = ref<MyEntity[]>([])
  const loading = ref(false)

  async function fetchItems(): Promise<void> {
    logger.info('Fetching items')
    loading.value = true

    try {
      const { data } = await useFetch('/api/items')
      items.value = data.value ?? []
      logger.success('Items fetched')
    } catch (error) {
      logger.error('Error:', error)
    } finally {
      loading.value = false
    }
  }

  return {
    items: readonly(items),
    loading: readonly(loading),
    fetchItems
  }
}
```

## Paso 7: Implementar Componente

```vue
<!-- layers/<nombre>/app/components/MyComponent.vue -->
<script setup lang="ts">
const logger = useLogger('MyComponent')
const { items, loading, fetchItems } = useMyFeature()

onMounted(() => {
  logger.info('Component mounted')
  fetchItems()
})
</script>

<template>
  <UCard>
    <div v-if="loading">
      <USkeleton class="h-4 w-full" />
    </div>
    <div v-else>
      <div v-for="item in items" :key="item.id">
        {{ item.name }}
      </div>
    </div>
  </UCard>
</template>
```

## Paso 8: Implementar API

```typescript
// layers/<nombre>/server/api/items.get.ts
import { createSharedLogger } from '~/utils/logger'

const logger = createSharedLogger('ItemsAPI')

export default defineEventHandler(async (event) => {
  logger.info('GET /api/items')

  try {
    const items: MyEntity[] = []

    return { success: true, data: items }
  } catch (error) {
    logger.error('Error:', error)
    throw createError({ statusCode: 500, message: 'Server error' })
  }
})
```

## Paso 9: Verificar

```bash
# Lint
pnpm run lint

# Tipos
pnpm run typecheck

# Tests
pnpm run test

# Desarrollo
pnpm run dev
# Navegar a http://localhost:3000/<nombre-layer>
```

## Paso 10: Validar Layer

```bash
pnpm run validate-layer <nombre-layer>
```

Objetivo: Score >= 80%
