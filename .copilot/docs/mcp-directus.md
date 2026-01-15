# Directus MCP Server

## Descripcion
Servidor MCP integrado en Directus que permite gestionar contenido, esquemas, archivos y flujos de automatizacion directamente desde tu AI assistant.

## Configuracion

### Tipo de Transporte
**HTTP** con autenticacion Bearer token

### Pre-requisitos
- **Directus version**: v11.12 o superior
- **Acceso**: Instancia de Directus (cloud o self-hosted)
- **Permisos**: Usuario con roles apropiados

### Habilitar MCP en Directus
1. Login como Admin en Directus
2. Navegar a **Settings → AI**
3. Activar **Model Context Protocol**
4. Configurar permisos (opcional: habilitar deletions)

### Obtener Access Token
1. Ir a tu perfil de usuario
2. Generar nuevo **Access Token**
3. Copiar el token (se mostrara una sola vez)

### Configuracion en .mcp.json

**Opcion 1: Query Parameter (Simple)**
```json
{
  "mcpServers": {
    "directus": {
      "type": "http",
      "url": "https://your-directus-url.com/mcp?access_token=your-generated-token"
    }
  }
}
```

**Opcion 2: Authorization Header (Recomendada)**
```json
{
  "mcpServers": {
    "directus": {
      "type": "http",
      "url": "https://your-directus-url.com/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_DIRECTUS_ACCESS_TOKEN"
      }
    }
  }
}
```

**Opcion 3: Environment Variable (Mas Segura)**
```json
{
  "mcpServers": {
    "directus": {
      "type": "http",
      "url": "https://your-directus-url.com/mcp",
      "headers": {
        "Authorization": "Bearer ${DIRECTUS_TOKEN}"
      }
    }
  }
}
```

```bash
# .env
DIRECTUS_TOKEN=your_access_token_here
```

## Capacidades

### 1. Schema Management
- **Inspect Collections**: Ver todas las colecciones y sus campos
- **Inspect Relations**: Entender relaciones entre colecciones
- **Field Metadata**: Tipos de datos, validaciones, defaults
- **Permission Awareness**: Respeta los permisos del usuario

### 2. Content CRUD Operations
- **Create Items**: Agregar nuevos registros a colecciones
- **Read Items**: Query y filtrado de contenido
- **Update Items**: Modificar registros existentes
- **Delete Items**: Eliminar contenido (si esta habilitado)

### 3. File Management
- **Upload Files**: Subir imagenes, documentos, videos
- **List Files**: Explorar biblioteca de archivos
- **File Metadata**: Informacion de archivos (size, type, etc.)
- **Delete Files**: Gestion completa de assets

### 4. Flow Automation
- **List Flows**: Ver flujos de automatizacion configurados
- **Trigger Flows**: Ejecutar flows manualmente
- **Flow Status**: Monitorear ejecucion de flows

### 5. Advanced Querying
- **Filtering**: Queries complejas con operadores
- **Sorting**: Ordenamiento de resultados
- **Pagination**: Manejo de grandes datasets
- **Aggregation**: Count, sum, avg, etc.

## Integracion con Nuxt 4 Layers

### Servicio de Directus para Layer
```typescript
// layers/<nombre>/app/services/directusService.ts
import { createDirectus, rest, readItems, createItem } from '@directus/sdk'

const directus = createDirectus(useRuntimeConfig().public.directusUrl)
  .with(rest())

export function useDirectusService() {
  const logger = useLogger('DirectusService')

  async function getItems<T>(collection: string): Promise<T[]> {
    logger.info(`Fetching items from ${collection}`)
    try {
      const items = await directus.request(readItems(collection))
      logger.success(`Fetched ${items.length} items from ${collection}`)
      return items as T[]
    } catch (error) {
      logger.error(`Error fetching from ${collection}:`, error)
      throw error
    }
  }

  async function createNewItem<T>(collection: string, data: Partial<T>): Promise<T> {
    logger.info(`Creating item in ${collection}`)
    try {
      const item = await directus.request(createItem(collection, data))
      logger.success(`Created item in ${collection}`)
      return item as T
    } catch (error) {
      logger.error(`Error creating in ${collection}:`, error)
      throw error
    }
  }

  return {
    getItems,
    createNewItem
  }
}
```

### Configuracion en nuxt.config.ts
```typescript
export default defineNuxtConfig({
  runtimeConfig: {
    public: {
      directusUrl: process.env.DIRECTUS_URL || 'http://localhost:8055'
    }
  }
})
```

## Herramientas del MCP

| Categoria | Tools |
|-----------|-------|
| **Schema** | `get_collections`, `get_fields`, `get_relations` |
| **Content** | `create_item`, `read_items`, `update_item`, `delete_item` |
| **Files** | `upload_file`, `list_files`, `get_file`, `delete_file` |
| **Flows** | `list_flows`, `trigger_flow`, `get_flow_status` |
| **Query** | `filter`, `sort`, `limit`, `aggregate` |

## Filtros Avanzados

### Operadores Disponibles
```json
{
  "_eq": "equals",
  "_neq": "not equals",
  "_lt": "less than",
  "_lte": "less than or equal",
  "_gt": "greater than",
  "_gte": "greater than or equal",
  "_in": "in array",
  "_nin": "not in array",
  "_contains": "contains string",
  "_ncontains": "not contains",
  "_starts_with": "starts with",
  "_ends_with": "ends with",
  "_null": "is null",
  "_nnull": "is not null"
}
```

## Best Practices

### 1. Security First
```json
// MAL: Token en URL visible
"url": "https://api.directus.io/mcp?access_token=abc123"

// BIEN: Token en header + env variable
"url": "https://api.directus.io/mcp",
"headers": { "Authorization": "Bearer ${DIRECTUS_TOKEN}" }
```

### 2. Dedicated MCP User
Crea un usuario especifico para MCP:
- Role personalizado con permisos limitados
- Token rotacion regular
- Audit logging habilitado

### 3. Usar Logger Compartido
```typescript
// SIEMPRE usar el logger en lugar de console.log
const logger = useLogger('DirectusService')
logger.info('Fetching data...')
```

## Referencias

- [Documentacion oficial](https://directus.io/docs/guides/ai/mcp/installation)
- [Directus API Reference](https://docs.directus.io/reference/introduction.html)
- [MCP Protocol](https://spec.modelcontextprotocol.io/)
