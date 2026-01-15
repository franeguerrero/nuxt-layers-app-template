# Prompt: Bucle de Desarrollo Sistematico

Metodologia para resolver problemas complejos mediante planificacion y ejecucion iterativa.

## Cuando Usar

- Features nuevas end-to-end
- Problemas complejos con multiples partes
- Refactorings grandes
- Debugging sistematico
- Crear nuevas layers completas

## El Proceso

### 1. DELIMITAR PROBLEMA(S)

Antes de escribir codigo:
- Cual es el problema principal?
- Cuales son los subproblemas?
- Que es "100% completo"?
- Cual es el scope y las limitaciones?

### 2. INGENIERIA INVERSA

Deconstruir el problema:
- Que componentes/partes tiene?
- Que dependencias existen?
- Que patrones del codebase son aplicables?
- Que layers existentes son similares?

**Ejemplo:**
```
Problema: "Implementar modulo de productos"

Deconstruccion:
├── Layer similar? layers/cart tiene productos
├── Componentes? ProductCard, ProductList
├── Composable? useProducts
├── API? server/api/products/
├── Feature flag? products en app.config.ts
└── Tests? test/nuxt/products.test.ts
```

### 3. PLANIFICACION JERARQUICA

Crear lista de tareas estructurada:

```
├─ Tarea 1: Setup de layer
│  ├─ Subtarea 1.1: Ejecutar script
│  ├─ Subtarea 1.2: Registrar en nuxt.config
│  └─ Subtarea 1.3: Agregar feature flag
├─ Tarea 2: Implementar tipos
│  ├─ Subtarea 2.1: Crear interfaces
│  └─ Subtarea 2.2: Crear schemas Zod
├─ Tarea 3: Implementar logica
│  ├─ Subtarea 3.1: Composable
│  └─ Subtarea 3.2: Store (si aplica)
├─ Tarea 4: Implementar UI
│  ├─ Subtarea 4.1: Componentes
│  └─ Subtarea 4.2: Paginas
├─ Tarea 5: Implementar API
│  └─ Subtarea 5.1: Endpoints CRUD
└─ Tarea 6: Validacion
   ├─ Subtarea 6.1: Tests
   └─ Subtarea 6.2: Build
```

### 4. EJECUCION ITERATIVA

Para cada tarea:

```
1. Marcar tarea como "en progreso"
2. Ejecutar tarea
3. Validar resultado:
   - pnpm lint
   - pnpm typecheck
4. Si hay error:
   - Analizar causa
   - Corregir
   - Reintentar
5. Si exito:
   - Marcar como completada
   - Siguiente tarea
```

### 5. VALIDACION CONTINUA

Despues de cada tarea:
```bash
pnpm lint
pnpm typecheck
```

Despues de cada grupo:
```bash
pnpm test
```

Al final:
```bash
pnpm build
pnpm dev  # prueba manual
```

### 6. REPORTE FINAL

Documentar:
- Estado de todas las tareas
- Problemas encontrados y soluciones
- Deuda tecnica pendiente
- Siguientes pasos recomendados

## Ejemplo Completo

**Problema:** "Layer de gestion de productos"

**Plan:**
```
[x] Setup de la layer
    [x] pnpm run add-new-feature "products"
    [x] Registrar en nuxt.config.ts
    [x] Agregar feature flag
[x] Tipos y schemas
    [x] shared/types/Product.ts
    [x] shared/schemas/productSchema.ts
[ ] Composable useProducts
    [ ] CRUD operations
    [ ] Error handling
[ ] Componentes
    [ ] ProductCard.vue
    [ ] ProductList.vue
[ ] API endpoints
    [ ] products/index.get.ts
    [ ] products/index.post.ts
[ ] Tests
    [ ] test/nuxt/products.test.ts
```

**Progreso:** 30% (3/10 tareas completadas)

## Principios Clave

1. **Una tarea a la vez** - evitar paralelismo
2. **Validar antes de marcar como completada**
3. **Documentar decisiones importantes**
4. **Refactorizar plan si aparecen nuevos requisitos**
5. **No saltar pasos de validacion**
