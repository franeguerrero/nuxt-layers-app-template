# Vercel MCP Server

## Descripcion
Servidor MCP oficial de Vercel que permite gestionar proyectos, deployments, logs y documentacion directamente desde tu AI assistant.

## Configuracion

### Tipo de Transporte
**HTTP** con autenticacion OAuth (no requiere tokens manuales)

### Configuracion en .mcp.json
```json
{
  "mcpServers": {
    "vercel": {
      "type": "http",
      "url": "https://mcp.vercel.com"
    }
  }
}
```

### Configuracion Especifica por Proyecto
Para acceso directo a un proyecto especifico:
```json
{
  "mcpServers": {
    "vercel-myproject": {
      "type": "http",
      "url": "https://mcp.vercel.com/<teamSlug>/<projectSlug>"
    }
  }
}
```

### Autenticacion
**OAuth Flow Automatico** - No requiere configuracion manual de tokens:

1. Al conectar por primera vez, se abre el navegador
2. Inicias sesion en Vercel
3. Autorizas el acceso del MCP
4. La conexion queda guardada automaticamente

## Capacidades

### 1. Project Management
- Listar proyectos de tu cuenta/team
- Ver configuracion de proyectos
- Gestionar settings de proyectos

### 2. Deployment Management
- Listar deployments
- Ver estado de deployments
- Triggear nuevos deployments
- Rollback a deployments anteriores

### 3. Logs & Monitoring
- Acceder a deployment logs en tiempo real
- Analizar errores de build
- Debugging de runtime issues

### 4. Documentation Search
- Buscar en la documentacion oficial de Vercel
- Navegacion contextual de docs
- Guias de troubleshooting

### 5. Team Administration
- Gestion de teams (si tienes permisos)
- Configuracion de proyectos del team
- Acceso a recursos compartidos

## Herramientas Principales

| Categoria | Funcionalidad |
|-----------|---------------|
| **Projects** | List, create, configure, delete |
| **Deployments** | List, create, rollback, status |
| **Logs** | Real-time access, error analysis |
| **Docs** | Search, navigate, troubleshoot |
| **Teams** | Manage team resources |

## Casos de Uso para Nuxt 4

### Deploy de Proyecto
```
User: "Haz deploy de mi proyecto a Vercel"
AI: [Usa Vercel MCP para crear deployment]
    "Iniciando deployment... Deployment exitoso"
    "URL: https://myapp-abc123.vercel.app"
```

### Debugging de Errores
```
User: "Mi ultimo deploy fallo, que paso?"
AI: [Accede a logs del deployment]
    "Error encontrado en build step 3:
     Module not found: 'react-icons'..."
```

### Configuracion de Nuxt para Vercel
```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  // Preset de Vercel para deployment optimizado
  nitro: {
    preset: 'vercel'
  }
})
```

## Ventajas

- **OAuth Automatico**: No necesitas crear/copiar tokens manualmente
- **Siempre Actualizado**: Conexion directa a la API de Vercel
- **Contexto Completo**: Acceso a todo tu ecosistema Vercel
- **Docs Integradas**: Busqueda en documentacion sin salir del chat
- **Multi-Proyecto**: Puedes configurar multiples proyectos especificos

## Configuraciones Avanzadas

### Multiples Proyectos
```json
{
  "mcpServers": {
    "vercel-frontend": {
      "type": "http",
      "url": "https://mcp.vercel.com/myteam/frontend-app"
    },
    "vercel-backend": {
      "type": "http",
      "url": "https://mcp.vercel.com/myteam/backend-api"
    }
  }
}
```

## Integraciones Comunes

### Con Playwright MCP
```
1. Deploy con Vercel MCP
2. Get preview URL
3. Test con Playwright MCP
4. Visual validation
5. Approve deployment
```

### Workflow Completo
```
Design → Implement → Screenshot (Playwright) → Iterate → Test (E2E) → Deploy (Vercel)
```

## Best Practices

1. **Usa URLs especificas por proyecto** para workflows mas eficientes
2. **No compartas tu sesion OAuth** - es personal y tiene tus permisos
3. **Revoca acceso** si dejas de usar un cliente MCP
4. **Monitorea deployments** regularmente para detectar issues temprano

## Troubleshooting

### Error: "Authentication failed"
```bash
# Reconectar y re-autenticar con tu herramienta MCP
# Consulta la documentacion de tu cliente MCP para comandos especificos
```

### Error: "Project not found"
Verifica que el `teamSlug` y `projectSlug` sean correctos:
```bash
vercel projects ls
```

## Referencias

- [Documentacion oficial](https://vercel.com/docs/mcp/vercel-mcp)
- [Vercel API Docs](https://vercel.com/docs/rest-api)
- [MCP Protocol Spec](https://spec.modelcontextprotocol.io/)
- [Vercel CLI](https://vercel.com/docs/cli)
