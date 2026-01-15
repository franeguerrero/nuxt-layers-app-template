# Supabase MCP Server

## Descripcion
Servidor MCP oficial de Supabase que permite gestionar bases de datos PostgreSQL, autenticacion, storage y realtime features directamente desde tu AI assistant.

## Configuracion

### Tipo de Transporte
**stdio** (Standard Input/Output) - Ejecuta localmente via npx

### Pre-requisitos
- Cuenta de Supabase (free tier disponible)
- Proyecto de Supabase creado
- Project Reference ID
- Access Token

### Obtener Credenciales

#### 1. Project Reference ID
```
1. Dashboard Supabase → Project Settings → General
2. Copiar "Reference ID" (ej: abcdefghijklmnop)
```

#### 2. Access Token
```
1. Dashboard Supabase → Account → Access Tokens
2. Generate New Token
3. Copiar token (empieza con sbp_...)
```

### Configuracion en .mcp.json
```json
{
  "mcpServers": {
    "supabase": {
      "command": "npx",
      "args": [
        "-y",
        "@supabase/mcp-server-supabase@latest",
        "--project-ref=${SUPABASE_PROJECT_REF}"
      ],
      "env": {
        "SUPABASE_ACCESS_TOKEN": "${SUPABASE_ACCESS_TOKEN}"
      }
    }
  }
}
```

### Variables de Entorno
```bash
# .env
SUPABASE_PROJECT_REF=abcdefghijklmnop
SUPABASE_ACCESS_TOKEN=sbp_xxxxxxxxxxxxx
SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_ANON_KEY=eyJxxxx
```

## Capacidades

### 1. Database Management
- **Query**: Ejecutar queries SQL
- **Insert**: Insertar datos
- **Update**: Actualizar registros
- **Delete**: Eliminar registros
- **Schema**: Ver y modificar esquema

### 2. Authentication
- **Sign Up**: Crear usuarios
- **Sign In**: Autenticar usuarios
- **Sign Out**: Cerrar sesion
- **Password Reset**: Reset de contrasena
- **OAuth**: Integracion con providers

### 3. Storage
- **Upload**: Subir archivos
- **Download**: Descargar archivos
- **List**: Listar archivos en buckets
- **Delete**: Eliminar archivos

### 4. Realtime
- **Subscribe**: Escuchar cambios en tablas
- **Broadcast**: Enviar mensajes realtime
- **Presence**: Tracking de usuarios online

## Integracion con Nuxt 4 Layers

### Composable de Supabase
```typescript
// app/composables/useSupabase.ts
import { createClient } from '@supabase/supabase-js'

export function useSupabase() {
  const config = useRuntimeConfig()
  const logger = useLogger('Supabase')

  const supabase = createClient(
    config.public.supabaseUrl,
    config.public.supabaseKey
  )

  async function query<T>(table: string): Promise<T[]> {
    logger.info(`Querying ${table}`)
    const { data, error } = await supabase.from(table).select('*')

    if (error) {
      logger.error(`Error querying ${table}:`, error)
      throw error
    }

    logger.success(`Fetched ${data.length} rows from ${table}`)
    return data as T[]
  }

  async function insert<T>(table: string, data: Partial<T>): Promise<T> {
    logger.info(`Inserting into ${table}`)
    const { data: result, error } = await supabase
      .from(table)
      .insert([data])
      .select()
      .single()

    if (error) {
      logger.error(`Error inserting into ${table}:`, error)
      throw error
    }

    logger.success(`Inserted into ${table}`)
    return result as T
  }

  return {
    supabase,
    query,
    insert
  }
}
```

### Configuracion en nuxt.config.ts
```typescript
export default defineNuxtConfig({
  runtimeConfig: {
    public: {
      supabaseUrl: process.env.SUPABASE_URL,
      supabaseKey: process.env.SUPABASE_ANON_KEY
    }
  }
})
```

### Server API con Supabase
```typescript
// server/api/users.get.ts
import { createClient } from '@supabase/supabase-js'
import { createSharedLogger } from '~/utils/logger'

const logger = createSharedLogger('UsersAPI')

export default defineEventHandler(async () => {
  const config = useRuntimeConfig()

  const supabase = createClient(
    config.public.supabaseUrl,
    config.supabaseServiceKey // Service key para server-side
  )

  logger.info('Fetching users')

  const { data, error } = await supabase
    .from('users')
    .select('*')

  if (error) {
    logger.error('Error fetching users:', error)
    throw createError({
      statusCode: 500,
      message: error.message
    })
  }

  logger.success(`Fetched ${data.length} users`)
  return data
})
```

## Row Level Security (RLS)

### Configurar RLS para una Layer
```sql
-- Habilitar RLS
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

-- Politica: Usuarios solo ven sus tareas
CREATE POLICY "Users see own tasks"
  ON tasks FOR ALL
  USING (auth.uid() = user_id);

-- Politica: Solo admins pueden ver todo
CREATE POLICY "Admins see all"
  ON tasks FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role = 'admin'
    )
  );
```

## Herramientas del MCP

| Categoria | Tools |
|-----------|-------|
| **Database** | `query`, `insert`, `update`, `delete`, `schema` |
| **Auth** | `signup`, `signin`, `signout`, `reset_password` |
| **Storage** | `upload`, `download`, `list_files`, `delete_file` |
| **Realtime** | `subscribe`, `broadcast`, `presence` |
| **Edge Functions** | `deploy_function`, `invoke_function`, `logs` |

## Best Practices

### 1. Siempre Usar RLS
```sql
-- SIEMPRE habilitar RLS en tablas sensibles
ALTER TABLE sensitive_table ENABLE ROW LEVEL SECURITY;
```

### 2. Indexar Foreign Keys
```sql
-- Crear indices para performance
CREATE INDEX tasks_user_id_idx ON tasks(user_id);
```

### 3. Usar Logger Compartido
```typescript
// NUNCA usar console.log
const logger = useLogger('SupabaseService')
logger.info('Operation started')
```

### 4. Manejar Errores
```typescript
const { data, error } = await supabase.from('users').select()
if (error) {
  logger.error('Database error:', error)
  throw new Error('Failed to fetch users')
}
```

## Referencias

- [Supabase Docs](https://supabase.com/docs)
- [Supabase MCP](https://github.com/supabase/mcp-server-supabase)
- [Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)
- [Realtime](https://supabase.com/docs/guides/realtime)
