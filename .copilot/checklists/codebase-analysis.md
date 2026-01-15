# Checklist: Analisis de Codebase

Usa esta checklist antes de implementar nuevas features para entender patrones existentes.

## 1. Estructura del Proyecto

- [ ] Revisar `nuxt.config.ts` para entender modulos y layers registradas
- [ ] Revisar `package.json` para dependencias disponibles
- [ ] Listar layers existentes en `layers/`
- [ ] Revisar `app/app.config.ts` para feature flags

## 2. Patrones de Codigo

### Logging
- [ ] Verificar uso de `useLogger()` en componentes
- [ ] Verificar uso de `createSharedLogger()` en server
- [ ] Revisar `app/utils/logger.ts` para entender niveles disponibles

### Composables
- [ ] Revisar `app/composables/` para patrones existentes
- [ ] Notar estructura: logger, estado reactivo, funciones, return
- [ ] Verificar uso de JSDoc en funciones exportadas

### Componentes
- [ ] Revisar `app/components/` para patrones de UI
- [ ] Verificar uso de Nuxt UI components
- [ ] Notar estructura de props con TypeScript

### APIs
- [ ] Revisar `server/api/` para patrones de endpoints
- [ ] Verificar estructura de respuesta (success, data, error)
- [ ] Notar manejo de errores con createError

## 3. Testing

- [ ] Revisar `test/unit/` para tests unitarios
- [ ] Revisar `test/nuxt/` para tests de integracion
- [ ] Notar uso de `mountSuspended()` para componentes
- [ ] Verificar comandos: `pnpm test`, `pnpm test:unit`, `pnpm test:nuxt`

## 4. Layers Existentes

Para cada layer en `layers/`:
- [ ] Revisar estructura de directorios
- [ ] Identificar componentes principales
- [ ] Revisar composables disponibles
- [ ] Notar endpoints de API
- [ ] Verificar tipos en `shared/types/`

## 5. Convenciones

- [ ] Nombrado de archivos: kebab-case
- [ ] Nombrado de componentes: PascalCase
- [ ] Nombrado de composables: useNombreFuncion
- [ ] Function declarations para exports (no arrow functions)
- [ ] Tipos explicitos en funciones

## Output Esperado

Despues del analisis, documenta:

```yaml
layers_existentes:
  - nombre: auth
    proposito: Autenticacion
    componentes: [AuthButton]
    composables: [useAuth]
    api_endpoints: [/api/auth/me]

patrones_identificados:
  logging: useLogger en client, createSharedLogger en server
  error_handling: tryCatch wrapper con useErrorHandler
  state: Pinia para estado global, ref() para estado local

convenciones_codigo:
  funciones: declarations, no arrow
  tipos: explicitos siempre
  jsdoc: requerido en exports
```
