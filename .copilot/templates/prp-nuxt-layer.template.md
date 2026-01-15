# Template: PRP para Nuxt 4 Layer

**PRP = Product Requirements Proposal**

Documento para planificar features complejas con contexto suficiente para implementacion exitosa.

---

## Instrucciones de Uso

1. Copiar este template
2. Renombrar a: `prp-<nombre-feature>-<YYYY-MM-DD>.md`
3. Completar cada seccion
4. Revisar con el equipo antes de implementar
5. Usar como guia durante la implementacion

---

# PRP: [Nombre de la Feature]

**Fecha:** YYYY-MM-DD
**Autor:** [Nombre]
**Estado:** Draft | En Revision | Aprobado | En Progreso | Completado

## Goal

[Que necesita construirse - estado final esperado]

## Why

- [Valor de negocio]
- [Problemas que resuelve]
- [Usuarios beneficiados]

## What

[Comportamiento esperado y requerimientos tecnicos]

### Success Criteria

- [ ] [Criterio medible 1]
- [ ] [Criterio medible 2]
- [ ] [Criterio medible 3]

---

## Contexto Necesario

### Documentacion de Referencia

| Archivo | Proposito |
|---------|-----------|
| `layers/auth/app/pages/auth/login.vue` | Patron de pagina de layer |
| `app/composables/useFeatureFlags.ts` | Patron de composable |
| `server/api/feature-flags.get.ts` | Patron de API endpoint |
| `.copilot/instructions.md` | Reglas de codigo |

### Estado Actual del Codebase

```bash
# Ejecutar para ver layers actuales
ls -la layers/
```

### Estado Deseado

```
layers/
├── auth/
├── cart/
└── [nueva-feature]/          # NUEVO
    ├── app/
    │   ├── components/
    │   ├── composables/
    │   └── pages/
    ├── server/api/
    └── shared/types/
```

### Reglas Criticas

```typescript
// NO console.log - usar logger
const logger = useLogger('Tag')

// Function declarations, NO arrow functions
export function myFunc(): void { }

// Tipos explicitos siempre
function getData(): Promise<Data[]> { }

// JSDoc en funciones exportadas
/**
 * Descripcion
 * @param id - ID del item
 * @returns Item encontrado
 */
```

---

## Blueprint de Implementacion

### Modelos de Datos

```typescript
// layers/[feature]/shared/types/index.ts

export interface Entity {
  id: string
  name: string
  createdAt: Date
  updatedAt: Date
}

export interface CreateEntityDto {
  name: string
}
```

### Schemas de Validacion

```typescript
// layers/[feature]/shared/schemas/index.ts
import { z } from 'zod'

export const entitySchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1),
  createdAt: z.date(),
  updatedAt: z.date()
})
```

### Lista de Tareas

```yaml
Task 1: Setup de la layer
  EJECUTAR: pnpm run add-new-feature "[nombre]"
  MODIFICAR: nuxt.config.ts (agregar layer)
  MODIFICAR: app/app.config.ts (agregar feature flag)
  VALIDAR: pnpm dev funciona

Task 2: Tipos y Schemas
  CREAR: layers/[feature]/shared/types/index.ts
  CREAR: layers/[feature]/shared/schemas/index.ts
  VALIDAR: pnpm typecheck

Task 3: Composable
  CREAR: layers/[feature]/app/composables/useFeature.ts
  PATRON: Seguir useFeatureFlags.ts
  VALIDAR: pnpm lint

Task 4: Componentes
  CREAR: layers/[feature]/app/components/
  PATRON: Usar Nuxt UI
  VALIDAR: pnpm dev - componente renderiza

Task 5: API Endpoints
  CREAR: layers/[feature]/server/api/
  PATRON: Seguir feature-flags.get.ts
  VALIDAR: curl endpoints

Task 6: Tests
  CREAR: test/nuxt/[feature].test.ts
  VALIDAR: pnpm test
```

---

## Loop de Validacion

### Nivel 1: Sintaxis
```bash
pnpm lint
# Esperado: Sin errores
```

### Nivel 2: Tipos
```bash
pnpm typecheck
# Esperado: Sin errores
```

### Nivel 3: Tests
```bash
pnpm test
# Esperado: Todos pasan
```

### Nivel 4: Build
```bash
pnpm build
# Esperado: Build exitoso
```

### Nivel 5: Manual
```bash
pnpm dev
# Navegar a http://localhost:3000/[feature]
# Verificar funcionamiento
```

---

## Checklist Final

- [ ] Layer registrada en nuxt.config.ts
- [ ] Feature flag en app/app.config.ts
- [ ] Tests pasan: `pnpm test`
- [ ] Linting pasa: `pnpm lint`
- [ ] Tipos pasan: `pnpm typecheck`
- [ ] Build pasa: `pnpm build`
- [ ] Test manual exitoso
- [ ] Logger usado (no console.log)
- [ ] Function declarations usadas
- [ ] JSDoc en exports

---

## Anti-Patrones a Evitar

- NO console.log
- NO arrow functions para exports
- NO layer sin tests
- NO ignorar errores de TypeScript
- NO hardcodear valores de config
- NO omitir tipos de retorno

---

## Score de Confianza: _/10

### Factores que aumentan confianza:
- [ ] Patron similar existe en el codebase
- [ ] Documentacion clara disponible
- [ ] Tests de referencia

### Areas de incertidumbre:
- [ ] [Describir dudas]

### Recomendaciones:
- [ ] [Acciones para reducir riesgo]
