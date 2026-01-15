# Nuxt UI MCP Server

## Descripcion
Servidor MCP que proporciona acceso a la documentacion completa de Nuxt UI, componentes, composables y templates a traves de HTTP.

## Configuracion

### Tipo de Transporte
**HTTP** (no requiere instalacion local de paquetes npm)

### Configuracion en .mcp.json
```json
{
  "mcpServers": {
    "nuxt-ui": {
      "type": "http",
      "url": "https://ui.nuxt.com/mcp"
    }
  }
}
```

### Variables de Entorno
**Ninguna requerida** - El servidor es publico y no requiere autenticacion.

## Capacidades

### 1. Component Discovery
- **list_components**: Lista todos los componentes disponibles de Nuxt UI con sus categorias
- **get_component**: Obtiene informacion detallada de un componente especifico
- **get_component_metadata**: Recupera props, slots, events y ejemplos de uso

### 2. Composables
- Acceso a funciones de composicion reutilizables
- Documentacion de uso y ejemplos

### 3. Documentation
- **list_documentation_pages**: Accede a guias y tutoriales
- Rutas de migracion entre versiones
- Getting started materials

### 4. Templates
- **list_templates**: Lista plantillas de proyecto disponibles
- **get_template**: Recupera configuracion de scaffolding
- Ejemplos de implementacion

### 5. Migration Guides
- **get_migration_guide**: Guias paso a paso para actualizacion de versiones
- Breaking changes y como resolverlos

## Herramientas Principales

| Tool | Descripcion |
|------|-------------|
| `list_components` | Lista todos los componentes UI |
| `get_component` | Detalles de componente especifico |
| `get_component_metadata` | Props, slots, events detallados |
| `list_templates` | Plantillas de proyecto |
| `get_template` | Scaffold de proyecto especifico |
| `list_documentation_pages` | Acceso a knowledge base |
| `get_migration_guide` | Guias de migracion |

## Casos de Uso en Nuxt 4 Layers

### Desarrollo de Componentes
```
User: "Necesito un componente de tabla para mostrar datos"
AI: [Usa list_components → get_component('Table')]
    "Puedo ayudarte con el componente UTable de Nuxt UI..."
```

### Implementacion en Layer
```vue
<!-- layers/<nombre>/app/components/DataTable.vue -->
<script setup lang="ts">
interface Props {
  data: Record<string, unknown>[]
  columns: Array<{ key: string; label: string }>
}

const props = defineProps<Props>()
const logger = useLogger('DataTable')

onMounted(() => {
  logger.info('DataTable mounted with', props.data.length, 'rows')
})
</script>

<template>
  <UTable :columns="columns" :rows="data" />
</template>
```

### Uso de Composables de Nuxt UI
```typescript
// layers/<nombre>/app/composables/useNotifications.ts
export function useNotifications() {
  const toast = useToast()
  const logger = useLogger('Notifications')

  function showSuccess(message: string): void {
    logger.info('Showing success toast:', message)
    toast.add({
      title: 'Exito',
      description: message,
      color: 'green'
    })
  }

  function showError(message: string): void {
    logger.error('Showing error toast:', message)
    toast.add({
      title: 'Error',
      description: message,
      color: 'red'
    })
  }

  return {
    showSuccess,
    showError
  }
}
```

## Componentes Mas Usados

### Formularios
```vue
<UForm :state="formState" @submit="onSubmit">
  <UFormGroup label="Email" name="email">
    <UInput v-model="formState.email" type="email" />
  </UFormGroup>

  <UFormGroup label="Password" name="password">
    <UInput v-model="formState.password" type="password" />
  </UFormGroup>

  <UButton type="submit">Enviar</UButton>
</UForm>
```

### Tablas
```vue
<UTable
  :columns="[
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Nombre' },
    { key: 'status', label: 'Estado' }
  ]"
  :rows="data"
/>
```

### Cards
```vue
<UCard>
  <template #header>
    <h3>Titulo</h3>
  </template>

  <p>Contenido de la card</p>

  <template #footer>
    <UButton>Accion</UButton>
  </template>
</UCard>
```

### Modales
```vue
<script setup>
const isOpen = ref(false)
</script>

<template>
  <UButton @click="isOpen = true">Abrir Modal</UButton>

  <UModal v-model="isOpen">
    <UCard>
      <h3>Modal Title</h3>
      <p>Modal content</p>
    </UCard>
  </UModal>
</template>
```

## Ventajas

- **No requiere instalacion**: Transporte HTTP directo
- **Siempre actualizado**: Documentacion en tiempo real
- **Sin autenticacion**: Acceso publico inmediato
- **Lightweight**: No consume recursos locales

## Referencias

- [Documentacion oficial](https://ui.nuxt.com/docs/getting-started/ai/mcp)
- [Nuxt UI Components](https://ui.nuxt.com/components)
- [MCP Protocol Spec](https://spec.modelcontextprotocol.io/)
