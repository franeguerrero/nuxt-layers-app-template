# Documentacion de Integraciones

Esta carpeta contiene documentacion de referencia para las integraciones disponibles en el proyecto.

## Integraciones Backend

### Directus (Headless CMS)
- **Archivo:** `mcp-directus.md`
- **Uso:** Gestion de contenido, CRUD de entidades, assets
- **Cuando usar:** Para datos estructurados que necesitan un admin panel

### Supabase
- **Archivo:** `mcp-supabase.md`
- **Uso:** Autenticacion, base de datos realtime, storage
- **Cuando usar:** Para auth social, datos realtime, archivos de usuario

## UI y Componentes

### Nuxt UI
- **Archivo:** `mcp-nuxt-ui.md`
- **Uso:** Componentes de UI pre-construidos
- **Cuando usar:** Para cualquier componente de interfaz

## Testing y Deploy

### Playwright
- **Archivo:** `mcp-playwright.md`
- **Uso:** Tests E2E, capturas de pantalla, testing visual
- **Cuando usar:** Para tests de integracion completos

### Vercel
- **Archivo:** `mcp-vercel.md`
- **Uso:** Deployment, preview environments, serverless functions
- **Cuando usar:** Para deploy de la aplicacion

## Como Usar Esta Documentacion

1. **Antes de implementar una feature** que use alguna integracion, lee la documentacion correspondiente
2. **Revisa los ejemplos de codigo** incluidos en cada archivo
3. **Sigue los patrones establecidos** para mantener consistencia
4. **Actualiza la documentacion** si descubres nuevos patrones utiles

## Notas Importantes

- Estas integraciones requieren configuracion en variables de entorno
- Ver `.env.example` para las variables necesarias
- Algunas integraciones pueden requerir servicios externos configurados
