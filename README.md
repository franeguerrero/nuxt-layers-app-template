# 🚀 Template Nuxt Layers

[![Nuxt UI](https://img.shields.io/badge/Made%20with-Nuxt%20UI-00DC82?logo=nuxt&labelColor=020420)](https://ui.nuxt.com)
[![Nuxt 4](https://img.shields.io/badge/Nuxt-4.x-00DC82?logo=nuxt&labelColor=020420)](https://nuxt.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&labelColor=020420)](https://www.typescriptlang.org/)

> **📋 Este es un template de repositorio** - Una aplicación moderna construida con **Nuxt 4** utilizando la arquitectura de **Layers** para una separación modular y escalable de funcionalidades.

## 🎯 ¿Cómo usar este template?

### Opción 1: GitHub Template (Recomendado)

1. **Haz clic en "Use this template"** en la página del repositorio
2. **Selecciona "Create a new repository"**
3. **Nombra tu nuevo proyecto**
4. **Clona tu nuevo repositorio:**
   ```bash
   git clone https://github.com/tu-usuario/tu-nuevo-proyecto.git
   cd tu-nuevo-proyecto
   pnpm install
   pnpm run dev
   ```

### Opción 2: Fork del repositorio

1. **Haz clic en "Fork"** en la página del repositorio
2. **Clona tu fork:**
   ```bash
   git clone https://github.com/tu-usuario/nuxt-layers-app-template.git
   cd nuxt-layers-app-template
   pnpm install
   pnpm run dev
   ```

### Opción 3: Clone y configuración manual

```bash
# Clonar el template
git clone https://github.com/dforce2055/nuxt-layers-app-template.git mi-proyecto
cd mi-proyecto

# Eliminar conexión con el template original
rm -rf .git
git init

# Configurar tu nuevo repositorio
git remote add origin https://github.com/tu-usuario/mi-proyecto.git

# Instalar dependencias
pnpm install

# Primer commit
git add .
git commit -m "feat: inicializar proyecto desde template Nuxt Layers"
git push -u origin main
```

## ⚠️ Importante

- **No trabajes directamente en este repositorio** - Es un template
- **Crea tu propio repositorio** usando una de las opciones anteriores
- **Personaliza la información** del proyecto en `package.json` y `README.md`

## 🧹 Limpieza Post-Instalacion

Despues de clonar el template, ejecuta estos pasos para limpiar los ejemplos:

```bash
# 1. Eliminar la layer de ejemplo 'cart' (estructura incompleta de referencia)
rm -rf layers/cart

# 2. Actualizar la feature flag en app/app.config.ts
#    Eliminar la entrada 'cart' del objeto 'features'

# 3. Verificar que todo funciona
pnpm run validate-layer --all
pnpm run lint
pnpm run typecheck
```

> **Nota:** La layer `cart` se incluye como ejemplo de estructura minima.
> Debe ser eliminada o completada antes de usar el template en produccion.


## 📋 Tabla de Contenidos

- [🏗️ Arquitectura](#️-arquitectura)
- [📝 Sistema de Logging](#-sistema-de-logging)
- [🚩 Feature Flags](#-feature-flags)
- [🐶 Git Hooks con Husky](#-git-hooks-con-husky)
- [📁 Estructura del Proyecto](#-estructura-del-proyecto)
- [🔧 Configuración](#-configuración)
- [🚀 Inicio Rápido](#-inicio-rápido)
- [📚 Layers Disponibles](#-layers-disponibles)
- [🔌 APIs y Endpoints](#-apis-y-endpoints)
- [🛠️ Desarrollo](#️-desarrollo)
- [📦 Despliegue](#-despliegue)
- [🤝 Contribución](#-contribución)

## ✨ Características

🔧 **Nombres dinámicos**: Los scripts se adaptan automáticamente al nombre de tu feature
📚 **Documentación automática**: Genera documentación completa con archivos .gitkeep explicativos
🏗️ **Estructura modular**: Organiza tus funcionalidades por layers con arquitectura limpia
🐛 **Debugging integrado**: Configuración lista para VSCode con tema personalizado Nuxt
⚡ **Hot reloading**: Recompilación automática durante el desarrollo con Nuxt 4
📦 **Scripts automatizados**: Creación de layers, generación de estructura y más
🎨 **Tema personalizado**: Configuración de VS Code con colores verdes de Nuxt
🔌 **APIs independientes**: Cada layer puede tener sus propias APIs y endpoints
🔄 **Layers remotos**: Soporte para layers desde GitHub y repositorios externos
📁 **Estructura completa**: Directorios organizados con explicaciones detalladas
🚀 **Inicio rápido**: Scripts que automatizan la creación de nuevas funcionalidades
📝 **Logger compartido**: Sistema de logging profesional basado en Consola

## 📋 Requisitos

- Node.js 22+ 
- pnpm 10+
## 🚀 Quick Start


### Instalación

Después de crear tu proyecto desde el template:

```bash
# Instalar dependencias
pnpm install

# Iniciar servidor de desarrollo
pnpm dev
```

La aplicación estará disponible en `http://localhost:3000`

### Agregar tu primer layer

```bash
pnpm run add-new-feature "mi-primer-layer"
```

## 📜 Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| `pnpm run dev` | Inicia Nuxt en modo desarrollo |
| `pnpm run build` | Construye la aplicación para producción |
| `pnpm run preview` | Vista previa de la aplicación construida |
| `pnpm run lint` | Ejecuta ESLint para verificar calidad del código |
| `pnpm run typecheck` | Verifica tipos TypeScript |
| `pnpm run test` | Ejecuta todos los tests (Vitest) |
| `pnpm run test:unit` | Ejecuta solo tests unitarios |
| `pnpm run test:nuxt` | Ejecuta tests de integración Nuxt |
| `pnpm run test:watch` | Ejecuta tests en modo watch |
| `pnpm run test:coverage` | Ejecuta tests con reporte de cobertura |
| `pnpm run add-new-feature <nombre>` | Crea una nueva layer completa |
| `pnpm run validate-layer <nombre>` | Valida estructura de una layer |
| `pnpm run validate-layer --all` | Valida todas las layers + colisiones |
| `pnpm run validate-layer --routes` | Detecta colisiones de rutas |

### Scripts de Desarrollo
- **`pnpm run dev`**: Servidor de desarrollo con hot reloading
- **`pnpm run build`**: Construcción optimizada para producción
- **`pnpm run preview`**: Vista previa local de la build de producción

### Scripts de Calidad
- **`pnpm run lint`**: Análisis de código con ESLint
- **`pnpm run typecheck`**: Verificación de tipos TypeScript
- **`pnpm run test:coverage`**: Tests con cobertura (umbral 80%)

### Scripts de Layers
- **`pnpm run add-new-feature <nombre>`**: Crea una nueva layer con estructura completa
- **`pnpm run validate-layer <nombre>`**: Valida la estructura y configuración de una layer existente
- **`pnpm run validate-layer --all`**: Valida todas las layers y detecta colisiones de rutas
- **`pnpm run validate-layer --routes`**: Solo detecta colisiones de rutas entre layers

## 🏗️ Arquitectura

Esta aplicación utiliza la arquitectura de **Nuxt Layers** que permite:

- ✅ **Separación modular** de funcionalidades
- ✅ **Reutilización** de componentes y lógica
- ✅ **Desarrollo independiente** de cada layer
- ✅ **Escalabilidad** y mantenibilidad
- ✅ **Versionado independiente** de features

### Ventajas de Nuxt Layers

1. **Proyectos independientes**: Cada layer puede ser un proyecto Nuxt completo
2. **Repositorios separados**: Posibilidad de mantener cada feature en repositorios independientes
3. **Despliegues independientes**: Cada layer puede desplegarse por separado
4. **Equipos aislados**: Diferentes equipos pueden trabajar en layers específicos
5. **Reutilización nativa**: Compartir componentes, composables y configuraciones
6. **Sistema de prioridades**: Override de configuraciones y herencia de funcionalidades

## 📝 Sistema de Logging

### ⚠️ **IMPORTANTE: NO USES `console.log`**

Este proyecto implementa un sistema de logging profesional que **reemplaza completamente** el uso de `console.log`. ESLint está configurado para **bloquear** cualquier intento de usar `console.log`.

❌ **Prohibido:**
```javascript
console.log('Este código será bloqueado por ESLint')
console.warn('No uses console.warn')
console.error('Ni tampoco console.error')
```

✅ **Correcto:**
```javascript
// Usando el logger compartido
const logger = useLogger('MiComponent')
logger.info('Mensaje informativo')
logger.warn('Advertencia')
logger.error('Error')
logger.success('Éxito')
logger.debug('Debug - solo en desarrollo')
```

### 🔧 Características del Logger Compartido

- **✅ Basado en Consola**: La misma librería que usa Nuxt internamente
- **✅ Funiciona en Cliente y Servidor**: Código compartido real usando carpeta `shared/`
- **✅ Configuración automática**: Se adapta al entorno (desarrollo/producción)
- **✅ Etiquetas opcionales**: Para organizar y filtrar logs por módulo/componente
- **✅ Compatible con ESLint**: Sin errores de `console.log`
- **✅ Colores automáticos**: Formato profesional en desarrollo

### 🚀 Cómo Usar el Logger

#### En Componentes Vue (Cliente)
```typescript
<script setup lang="ts">
// Auto-importado automáticamente
const logger = useLogger('HomePage')

logger.info('Página cargada exitosamente')
logger.warn('Usuario no encontrado')
logger.error('Error de conexión')
logger.success('Operación completada')
logger.debug('Información detallada - solo en desarrollo')
</script>
```

#### En API Endpoints (Servidor)
```typescript
import { createSharedLogger } from '../../shared/utils/logger'

export default defineEventHandler(() => {
  const logger = createSharedLogger('UserAPI')
  
  logger.info('Endpoint /api/users llamado')
  logger.debug('Validando datos de entrada')
  
  // ... lógica de la API ...
  
  logger.success('Usuario creado exitosamente')
  
  return { message: 'success' }
})
```

#### Configuración por Entorno

- **Desarrollo**: Todos los niveles con colores y timestamps
- **Producción**: Solo errores críticos, formato compacto y sin colores

#### Niveles Disponibles

1. **`logger.info()`** - Información general
2. **`logger.warn()`** - Advertencias importantes  
3. **`logger.error()`** - Errores que requieren atención
4. **`logger.success()`** - Operaciones exitosas
5. **`logger.debug()`** - Solo visible en desarrollo

### 🔧 Configuración ESLint

El proyecto tiene configurado ESLint con la regla `no-console: 'error'` que bloquea cualquier uso de `console.*`:

```javascript
// eslint.config.mjs
export default withNuxt({
  rules: {
    'no-console': 'error' // Bloquea todos los console.*
  }
})
```

### 📁 Ubicación del Logger Compartido

```
shared/utils/logger.ts    # ← Logger principal compartido
app/composables/useLogger.ts  # ← Composable auto-importado
```

Este sistema aprovecha las ventajas de **Nuxt 4** usando la carpeta `shared/` para código que funciona tanto en cliente como servidor.

## 🚩 Feature Flags

Este proyecto incluye un sistema completo de **Feature Flags** que permite habilitar/deshabilitar funcionalidades de forma dinámica sin necesidad de redesplegar la aplicación.

### 🎯 ¿Qué son las Feature Flags?

Las Feature Flags son interruptores de configuración que permiten:
- **Despliegues progresivos**: Activar features para un porcentaje de usuarios
- **Testing en producción**: Probar nuevas funcionalidades de forma segura
- **Rollback instantáneo**: Deshabilitar features problemáticas sin redesplegar
- **Desarrollo en paralelo**: Trabajar en features sin afectar la rama principal

### 📁 Archivos Relacionados

```
app/
├── app.config.ts                    # Configuración de feature flags
├── composables/
│   └── useFeatureFlags.ts           # Composable principal
├── middleware/
│   └── features-flags.global.ts     # Middleware de validación de rutas
└── components/ui/features/
    └── FeatureFlags.vue             # Componente de gestión visual
```

### 🔧 Configuración de Features

Las features se configuran en `app/app.config.ts`:

```typescript
export default defineAppConfig({
  featuresInitializedFromServer: false,
  features: {
    auth: {
      name: 'authentication',
      features: ['authentication', 'user-management'],
      routes: ['/auth/login', '/auth/register'],
      description: 'Sistema de autenticación de usuarios',
      enabled: true
    },
    cart: {
      name: 'shopping-cart',
      features: ['shopping-cart', 'checkout'],
      routes: ['/cart', '/cart/checkout'],
      description: 'Carrito de compras y proceso de checkout',
      enabled: false
    },
    // Agregar más features aquí...
  }
})
```

### 📖 Estructura de una Feature Flag

```typescript
interface FeatureConfig {
  name: string        // Nombre identificador de la feature
  features: string[]  // Lista de sub-features que incluye
  routes: string[]    // Rutas asociadas (protegidas por el middleware)
  description: string // Descripción de la feature
  enabled: boolean    // Estado de habilitación
}
```

### 🚀 Uso del Composable `useFeatureFlags`

```typescript
<script setup lang="ts">
const {
  isFeatureEnabled,
  getFeature,
  isRouteEnabled,
  getEnabledFeatures,
  getDisabledFeatures,
  toggleFeature,
  initializeFeatureFlags
} = useFeatureFlags()

// Verificar si una feature está habilitada
if (isFeatureEnabled('cart')) {
  // Mostrar funcionalidad del carrito
}

// Obtener configuración completa de una feature
const authConfig = getFeature('auth')

// Verificar si una ruta está habilitada
const canAccessCart = isRouteEnabled('/cart')

// Obtener todas las features habilitadas
const enabledFeatures = getEnabledFeatures() // ['auth']

// Habilitar/deshabilitar una feature programáticamente
toggleFeature('cart', true)
</script>
```

### 🛡️ Middleware de Protección de Rutas

El middleware `features-flags.global.ts` protege automáticamente las rutas asociadas a features deshabilitadas:

```typescript
// Si cart.enabled = false, acceder a /cart redirige a /403
// El middleware verifica automáticamente todas las rutas
```

**Comportamiento:**
- Si la feature está **habilitada**: Acceso permitido
- Si la feature está **deshabilitada**: Redirige a `/403` (página de acceso denegado)
- Si la ruta **no pertenece** a ninguna feature: Acceso permitido

### 🌐 Sincronización con Servidor

Las features pueden inicializarse desde un endpoint del servidor:

```typescript
// En un plugin o componente de inicialización
const { initializeFeatureFlags } = useFeatureFlags()

// Carga las features desde /api/feature-flags
await initializeFeatureFlags()
```

**Endpoint esperado**: `GET /api/feature-flags`
```json
{
  "data": {
    "features": {
      "auth": { "name": "authentication", "enabled": true, ... },
      "cart": { "name": "shopping-cart", "enabled": false, ... }
    }
  }
}
```

### 🎨 Componente Visual de Gestión

El proyecto incluye un componente para gestionar features visualmente:

```vue
<template>
  <FeatureFlags />
</template>
```

Este componente muestra todas las features configuradas con toggles para habilitar/deshabilitar cada una.

### 🔐 Página de Administración de Features

La ruta `/features` proporciona una interfaz visual para gestionar las feature flags. Esta página está **protegida con contraseña** para evitar acceso no autorizado.

**Acceder a `/features`:**

1. Setear la cookie `password` con el valor `123456` en el navegador
2. Navegar a `/features`

**Desde la consola del navegador:**
```javascript
document.cookie = "password=123456; path=/"
window.location.href = "/features"
```

**Desde DevTools:**
1. Abrir DevTools (F12)
2. Ir a Application > Cookies
3. Agregar cookie: `password` = `123456`
4. Navegar a `/features`

> ⚠️ **Nota**: Esta es una protección básica de ejemplo. En producción, implementa autenticación real con roles de administrador.

**Personalizar la contraseña:**

Editar `app/middleware/features-flags.global.ts`:
```typescript
if (to.path.startsWith('/features')) {
  const password = useCookie('password')
  if (password.value != 'tu-contraseña-segura') {
    return navigateTo('/')
  }
}
```

### ✅ Agregar una Nueva Feature Flag

1. **Definir en `app.config.ts`**:
```typescript
features: {
  // ... features existentes
  payments: {
    name: 'payments',
    features: ['credit-card', 'paypal', 'crypto'],
    routes: ['/payments', '/payments/*'],
    description: 'Sistema de pagos múltiples',
    enabled: false
  }
}
```

2. **Usar en componentes**:
```typescript
const { isFeatureEnabled } = useFeatureFlags()

if (isFeatureEnabled('payments')) {
  // Mostrar opciones de pago
}
```

3. **Proteger rutas**: El middleware automáticamente protegerá `/payments` y sub-rutas.

### 🔄 Script Automatizado

Al crear un nuevo layer con `pnpm run add-new-feature`, el script automáticamente:
- Agrega la feature flag a `app.config.ts`
- Configura las rutas asociadas
- Establece `enabled: true` por defecto

## 🐶 Git Hooks con Husky

Este proyecto utiliza **Husky** para automatizar validaciones y proteger las ramas principales mediante Git hooks.

### 🎯 ¿Por qué Husky?

- **Calidad garantizada**: Valida código antes de cada commit
- **Protección de ramas**: Previene pushes directos a ramas protegidas
- **Commits consistentes**: Enforza formato Conventional Commits
- **Automatización**: Ejecuta tests antes de push

### 📁 Hooks Configurados

```
.husky/
├── pre-commit    # Ejecuta lint + typecheck antes de commit
├── pre-push      # Protege ramas + ejecuta tests
└── commit-msg    # Valida formato del mensaje de commit
```

### 🔒 Hook: `pre-commit`

Se ejecuta **antes de cada commit** y valida:

```bash
# Ejecuta automáticamente:
pnpm run lint       # Verificación de ESLint
pnpm run typecheck  # Verificación de TypeScript
```

**Si falla**: El commit se cancela y debes corregir los errores.

### 🛡️ Hook: `pre-push`

Se ejecuta **antes de cada push** y:

1. **Protege ramas críticas**: Bloquea push directo a:
   - `main`
   - `staging`
   - `develop`

2. **Ejecuta tests**: En ramas no protegidas

```bash
# Si intentas push a main/staging/develop:
🚫 ==============================================
   PUSH DIRECTO NO PERMITIDO
   ==============================================

   La rama 'main' está protegida.

   Para hacer cambios en esta rama:
   1. Crea una rama feature: git checkout -b feature/mi-cambio
   2. Haz tus cambios y commits
   3. Push a tu rama: git push -u origin feature/mi-cambio
   4. Crea un Pull Request en GitHub

   Si REALMENTE necesitas hacer push directo (no recomendado):
   git push --no-verify
```

### 📝 Hook: `commit-msg`

Valida que los mensajes de commit sigan el formato **Conventional Commits**:

```
<type>(<scope>): <subject>
```

**Tipos válidos:**
| Tipo | Descripción |
|------|-------------|
| `feat` | Nueva funcionalidad |
| `fix` | Corrección de bug |
| `docs` | Solo documentación |
| `style` | Cambios de formato (espacios, comas, etc) |
| `refactor` | Código que no agrega feature ni arregla bug |
| `test` | Agregar o corregir tests |
| `chore` | Tareas de mantenimiento |
| `perf` | Mejora de rendimiento |
| `ci` | Cambios en CI/CD |
| `build` | Cambios en sistema de build |

**Ejemplos válidos:**
```bash
git commit -m "feat(auth): add login functionality"
git commit -m "fix(cart): resolve item count issue"
git commit -m "docs: update README"
git commit -m "chore: update dependencies"
```

**Ejemplos inválidos:**
```bash
git commit -m "updated stuff"        # ❌ Sin tipo
git commit -m "FEAT: add feature"    # ❌ Tipo en mayúsculas
git commit -m "feat add feature"     # ❌ Falta : después del tipo
```

### 🔧 Instalación y Configuración

Husky se instala automáticamente con `pnpm install`. Si necesitas reinstalar:

```bash
# Instalar Husky
pnpm install

# Inicializar hooks (ya configurado en package.json)
pnpm run prepare
```

### ⚠️ Bypass de Hooks (Usar con Precaución)

En casos excepcionales, puedes saltar los hooks:

```bash
# Saltar pre-commit
git commit --no-verify -m "feat: urgent fix"

# Saltar pre-push
git push --no-verify
```

**⚠️ Advertencia**: Usar `--no-verify` puede introducir código con errores. Solo usar en emergencias.

### 📋 Resumen de Validaciones

| Hook | Validación | Bloquea si falla |
|------|------------|------------------|
| `pre-commit` | ESLint + TypeScript | ✅ Sí |
| `pre-push` | Ramas protegidas + Tests | ✅ Sí |
| `commit-msg` | Formato Conventional Commits | ✅ Sí |

## 🎨 Guía de Estilo de Funciones

Este proyecto tiene reglas específicas de formato para funciones que mantienen consistencia y legibilidad en todo el código.

### 🎯 Objetivo

Preferir funciones declaradas tradicionales sobre funciones flecha para mantener consistencia y legibilidad.

### ✅ Formato Preferido

#### Función Declarada Tradicional
```typescript
// ✅ CORRECTO - Formato preferido
export function getUserById(id: string): User | null {
  return users.find(user => user.id === id)
}

// ✅ CORRECTO - Con parámetros opcionales
export function createUser(name: string, active: boolean = true): User {
  return { id: generateId(), name, active }
}

// ✅ CORRECTO - Función async
export async function fetchUserData(userId: string): Promise<UserData> {
  const response = await fetch(`/api/users/${userId}`)
  return response.json()
}
```

#### Funciones Privadas/Internas
```typescript
// ✅ CORRECTO - Helper functions también como declaración
function generateId(): string {
  return Math.random().toString(36).substring(2, 15)
}

function validateEmail(email: string): boolean {
  return email.includes('@')
}
```

#### Métodos de Clase
```typescript
// ✅ CORRECTO - Métodos tradicionales
export class UserService {
  constructor(private users: User[] = []) {}
  
  addUser(user: User): void {
    this.users.push(user)
  }
  
  async saveUser(user: User): Promise<void> {
    await this.validateUser(user)
    this.users.push(user)
  }
}
```

### ❌ Formato No Recomendado

#### Evitar Funciones Flecha para Declaraciones Principales
```typescript
// ❌ INCORRECTO - ESLint marcará error
export const getUserById = (id: string): User | null => {
  return users.find(user => user.id === id)
}
```

### 🎨 Casos Donde Arrow Functions SÍ Son Aceptables

#### Callbacks Simples
```typescript
// ✅ CORRECTO - Map/filter/reduce
const userNames = users.map(user => user.name)
const activeUsers = users.filter(user => user.active)
const totalAge = users.reduce((sum, user) => sum + user.age, 0)

// ✅ CORRECTO - Event handlers simples
button.onclick = () => console.log('Clicked')

// ✅ CORRECTO - Funciones muy simples inline
const isValid = value => value !== null && value !== undefined
```

### 🔧 Reglas ESLint Configuradas

```javascript
// eslint.config.mjs
rules: {
  // Preferir funciones declaradas tradicionales
  'prefer-arrow-functions': 'off', 
  'func-style': ['error', 'declaration', { 
    allowArrowFunctions: true // Solo para callbacks necesarios
  }],
  'prefer-function-declarations': 'error',
  
  // Formato consistente
  'func-names': 'error', // Requerir nombres de función
  'func-call-spacing': ['error', 'never'], // function() no function ()
  'no-inner-declarations': ['error', 'functions'], // No declarar dentro de bloques
  'no-useless-return': 'error' // No return innecesario
}
```

### 📋 Checklist para Nuevas Funciones

- [ ] ¿Es la función principal/exportada? → Usar `function name() {}`
- [ ] ¿Es función helper privada? → Usar `function name() {}`
- [ ] ¿Es callback simple? → Arrow function OK `() => {}`
- [ ] ¿Es método de clase? → Usar método tradicional
- [ ] ¿Tiene tipo de retorno explícito? → `function name(): Type {}`
- [ ] ¿Está organizada correctamente? → Parámetros opcionales al final

### 🎯 Ejemplos en el Proyecto

#### Utils
```typescript
// app/utils/logger.ts
export function createSharedLogger(tag?: string) {
  // implementación
}

// app/utils/version.ts  
export function getAppVersion(): AppVersion {
  return { name: 'Template', version: '1.0.0' }
}
```

#### Composables
```typescript
// app/composables/useLogger.ts
export function useLogger(tag?: string) {
  return createSharedLogger(tag)
}
```

#### Servidores APIs
```typescript
// server/api/users.ts
export default defineEventHandler(request => {
  // Arrow OK para handlers de Nuxt
})
```

### 🚨 Errores Comunes

1. **Usar arrow functions para exportaciones principales**
2. **No usar tipos de retorno explícitos**
3. **Declarar funciones dentro de bloques if/for**
4. **Hacer returns innecesarios**
5. **Espacios en llamadas de función incorrectos**

---

**Recuerda**: La consistencia es clave. Sigue este formato en todo el proyecto para mantener código limpio y legible.

### Estructura completa de un proyecto Nuxt 4
https://nuxt.com/docs/4.x/guide/directory-structure/app/pages

```
nuxt-layers-app-template/
├── .nuxt/                  # Carpeta generada automáticamente por Nuxt (build, runtime, caches)
├── .output/                # Resultado final después de compilar para producción (lo que se deploya)

├── app/                    # Núcleo de tu aplicación
│   ├── assets/             # Archivos sin compilar: imágenes, fuentes, estilos SCSS, etc.
│   ├── components/         # Componentes Vue reutilizables (botones, cards, etc.)
│   ├── composables/        # Funciones reutilizables con la API de Vue (ej: useAuth, useCart)
│   ├── layouts/            # Diseños globales para páginas (ej: default.vue, admin.vue)
│   ├── middleware/         # Middlewares para rutas (auth, redirecciones, guards)
│   ├── pages/              # Vistas/páginas -> generan automáticamente rutas
│   ├── plugins/            # Plugins Vue/Nuxt que se cargan antes de renderizar la app
│   ├── store/              # Store de datos centralizado. (Pinia)
│   ├── services/           # Integraciones con API
│   ├── schemas/            # Schemas ZOD
│   ├── types/              # Interfaces typescript
│   ├── utils/              # Funciones utilitarias (helpers puros de TS/JS)
│   ├── app.vue             # Entrada principal de la aplicación (envoltorio raíz)
│   ├── app.config.ts       # Config global accesible vía useAppConfig()
│   └── error.vue           # Página de error global para 404/500/etc.

├── content/                # (opcional, si usas @nuxt/content) Markdown, JSON, docs
├── layers/                 # Carpeta opcional para extender la funcionalidad del proyecto en CAPAS
├── modules/                # Módulos/layers locales de Nuxt (extensiones personalizadas)
├── node_modules/           # Dependencias instaladas por npm/yarn/pnpm
├── public/                 # Archivos estáticos (favicon, robots.txt, imágenes públicas)
├── server/                 # Endpoints, APIs y server routes (API interna con Nitro)
├── shared/                 # Código compartido entre server y client (types, modelos, constantes)
│   └── utils/
│       └── logger.ts       # ✨ Logger compartido basado en Consola

├── .env                    # Variables de entorno (API keys, configuraciones sensibles)
├── .gitignore              # Archivos y carpetas ignoradas por git
├── .nuxtignore             # Archivos/carpetas ignoradas por Nuxt en el escaneo automático
├── .nuxtrc                 # Configuración CLI de Nuxt (opcional, para proyectos complejos)

├── nuxt.config.ts          # Configuración principal de Nuxt (plugins, módulos, runtimeConfig)
├── package.json            # Dependencias y scripts npm
└── tsconfig.json           # Configuración de TypeScript



## Layers
├── layers/                   # Carpeta opcional, no obligatoria
│   ├── auth/                 # Un "layer" = mini-Nuxt con funcionalidades propias
│   │   ├── app/
│   │   │   ├── components/         # Componentes específicos
│   │   │   ├── composables/        # Lógica reutilizable
│   │   │   ├── pages/              # Páginas (opcional)
│   │   │   ├── middleware/         # Middleware (opcional)
│   │   │   ├── services/           # Integraciones con API
│   │   ├─  shared/                 # Tipos, constantes y modelos compartidos
│   │   |   ├── schemas/            # Schemas ZOD
│   │   |   ├── types/              # Tipos TypeScript compartidos
│   │   |   ├── constants/          # Constantes compartidas
│   │   |   └── models/             # Modelos de datos
│   │   ├─  server/
│   │   │   └── api/                # APIs del layer
│   │   └──nuxt.config.ts 
│   └── cart/                       # Un "layer" = mini-Nuxt con funcionalidades propias
│       ├── app/
│       │   ├── components/         # Componentes específicos
│       │   ├── composables/        # Lógica reutilizable
│       │   ├── pages/              # Páginas (opcional)
│       │   ├── middleware/         # Middleware (opcional)
│       │   ├── services/           # Integraciones con API
│       ├─── shared/             # Tipos, constantes y modelos compartidos
│       │       ├── schemas/        # Schemas ZOD
│       │       ├── types/          # Tipos TypeScript compartidos
│       │       ├── constants/      # Constantes compartidas
│       │       └── models/         # Modelos de datos
│       ├─ server/
│       │  └── api/                # APIs del layer
│       └──nuxt.config.ts 
│ 
├── nuxt.config.ts          # Configuración del layer
└── package.json            # Dependencias del layer
```

### 📁 Estructura del Proyecto

```
nuxt-layers-app-template/
├── app/                           # 🎯 Aplicación principal
│   ├── components/                # Componentes principales
│   ├── pages/                     # Páginas principales
│   ├── assets/                    # Recursos estáticos
│   └── app.vue                    # Componente raíz
│
├── layers/                        # 🧩 Layers de funcionalidades
│   ├── auth/                      # Layer de autenticación
│   │   ├── components/            # Componentes de auth
│   │   ├── pages/                 # Páginas de auth
│   │   ├── middleware/            # Middleware de auth
│   │   ├── nuxt.config.ts          # Configuración del layer
│   │   └── package.json           # Dependencias del layer
│   │
│   └── cart/                      # Layer del carrito
│       ├── pages/                 # Páginas del carrito
│       └── nuxt.config.ts          # Configuración del layer
│
├── public/                        # Archivos públicos
├── scripts/                       # Scripts de utilidad
├── nuxt.config.ts                  # Configuración principal
├── package.json                   # Dependencias principales
└── README.md
```

## 🔧 Configuración

### Main Configuration

```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  // Extensión de layers locales
  extends: [
    './layers/cart',
    './layers/auth',
    // Layers remotos desde GitHub
    'github:dforce2055/app-remota-2#main', { install: true },
  ],
  
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@nuxt/image',
    '@nuxt/scripts',
    '@nuxt/test-utils',
    '@vueuse/nuxt'
  ],

  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  
  routeRules: {
    '/': { prerender: true }
  },

  compatibilityDate: '2025-01-15',

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  }
})
```

## 📚 Layers Disponibles de Ejemplo

### 🎯 Aplicación Principal
**Ubicación**: `app/`
**Propósito**: Aplicación principal que orquesta todos los layers

**Características**:
- Componentes principales de la aplicación
- Páginas de navegación
- Recursos estáticos (CSS, imágenes)
- Configuración base de la aplicación

### 🔐 Auth Layer
**Ubicación**: `layers/auth/`
**Propósito**: Funcionalidades de autenticación

**Características**:
- Componentes de autenticación (`AuthButton.vue`)
- Páginas de login y registro
- Middleware de autenticación
- Configuración específica de auth

**Páginas Disponibles**:
- `/auth/login` - Página de inicio de sesión
- `/auth/register` - Página de registro

### 🛒 Cart Layer
**Ubicación**: `layers/cart/`
**Propósito**: Funcionalidades del carrito de compras

**Características**:
- Páginas del carrito
- Lógica de gestión de productos
- Configuración específica del carrito

**Páginas Disponibles**:
- `/cart` - Página del carrito

### 🌐 Layers Remotos
**Ubicación**: GitHub
**Propósito**: Layers externos desde repositorios remotos

**Layers Remotos**:
- `github:dforce2055/app-remota-2#main` - App remota 2

**Características**:
- Componentes remotos
- Funcionalidades externas
- Integración con servicios externos

## 🔌 APIs y Endpoints

### Auth Layer APIs
Las APIs de autenticación se manejan a través del layer `auth` y pueden incluir endpoints para:
- Autenticación de usuarios
- Gestión de sesiones
- Validación de tokens

### Cart Layer APIs
Las APIs del carrito se manejan a través del layer `cart` y pueden incluir endpoints para:
- Gestión de productos en el carrito
- Cálculo de totales
- Procesamiento de pedidos

### Layers Remotos APIs
Los layers remotos desde GitHub pueden incluir sus propias APIs:
- APIs específicas de cada layer remoto
- Funcionalidades externas
- Integración con servicios de terceros

### Uso de APIs en Componentes

```vue
<!-- Ejemplo de uso en un componente -->
<template>
  <div>
    <h1>Mi Aplicación</h1>
    <div v-if="pending">Cargando...</div>
    <div v-else>
      <pre>{{ data }}</pre>
    </div>
  </div>
</template>

<script setup>
// Usar API de cualquier layer
const { data, pending } = await useFetch('/api/endpoint')

// Ejemplo con datos del carrito
const { data: cartData } = await useFetch('/api/cart')
</script>
```

## 🛠️ Desarrollo

### 🔄 Flujo de Desarrollo

#### 1. Crear una nueva feature
```bash
pnpm run add-new-feature mi-feature
```

IMPORTANTE: Es necesario agregar Modulo de Testing

```bash
> create-nuxt --template layer con-test


        .d$b.
       i$$A$$L  .d$b
     .$$F` `$$L.$$A$$.
    j$$'    `4$$:` `$$.
   j$$'     .4$:    `$$.
  j$$`     .$$:      `4$L
 :$$:____.d$$:  _____.:$$:
 `4$$$$$$$$P` .i$$$$$$$$P`

ℹ Welcome to Nuxt!
ℹ Creating a new project in 

✔ Which package manager would you like to use?
pnpm

✔ Initialize git repository?
No

✔ Would you like to install any of the official modules?
Yes

✔ Pick the modules to install:
@nuxt/test-utils – Test utilities for Nuxt
```

Este comando creará una nueva layer completa con:

- Estructura de directorios organizada
- Páginas de ejemplo con rutas automáticas
- Schemas de validación con Zod
- Configuración de TypeScript
- README personalizado
- Archivos .gitkeep con explicaciones

#### 2. Desarrollar la feature
```bash
cd layers/mi-feature
pnpm install
pnpm run dev
```

#### 3. Agregar más funcionalidades a la feature
Puedes agregar manualmente:

- **components**: Componentes Vue reutilizables
- **composables**: Lógica reutilizable con API de Vue
- **pages**: Nuevas páginas y rutas
- **middleware**: Guards y lógica de rutas
- **server/api**: Endpoints de API
- **shared**: Tipos, constantes, modelos y esquemas

#### 4. Integrar la feature
```bash
# Agregar el layer a nuxt.config.ts
extends: [
  './layers/mi-feature'
]
```

### 🐛 Debugging

#### Configuración en VSCode
El template incluye configuración completa para debugging:

- Coloca breakpoints en tu código (puntos rojos en el margen)
- Presiona F5 o el botón de play en el panel de debugging
- Accede a tu página: `http://localhost:3000/mi-feature`
- El código se detendrá en los breakpoints

#### Comandos de debugging
- **Step Over (F10)**: Ejecuta la siguiente línea
- **Step Into (F11)**: Entra en la función
- **Step Out (Shift+F11)**: Sale de la función actual
- **Continue (F5)**: Continúa hasta el siguiente breakpoint

#### Hot Reloading
- La aplicación se recompila automáticamente cuando haces cambios
- Los sourcemaps se generan automáticamente
- No necesitas reiniciar el servidor para ver los cambios

#### Solución de problemas
**Los breakpoints no funcionan**
- Verifica que los sourcemaps se están generando
- Asegúrate de que la aplicación está corriendo (`pnpm run dev`)
- Revisa las rutas en la configuración de VSCode

**Cambios no se reflejan**
- Asegúrate de que el watcher está corriendo (`pnpm run dev`)
- Verifica que no hay errores en la compilación
- Revisa la consola del navegador para errores

### 🧪 Testing

#### Configuración de Tests
El proyecto está configurado con:
- **Vitest**: Framework de testing rápido
- **Vue Test Utils**: Utilidades para testing de componentes Vue
- **jsdom**: Entorno DOM simulado

#### Ejecutar Tests
```bash
# Ejecutar tests en modo watch (desarrollo)
pnpm run test

# Ejecutar todos los tests una vez
pnpm run test:run

# Ejecutar tests con interfaz gráfica
pnpm run test:ui
```

#### Estructura de Tests
📁 **Estructura de archivos de test recomendada:**
```
test/
├── nuxt/           # Tests que requieren ambiente Nuxt
│   └── AppLogo.test.ts
├── unit/           # Tests unitarios rápidos (Node)
└── e2e/           # Tests end-to-end
```

🎯 **Comandos disponibles ahora:**
- `npx vitest --project nuxt` - Ejecutar solo tests de Nuxt
- `npx vitest --project unit` - Ejecutar solo tests unitarios  
- `npx vitest` - Ejecutar todos los tests

Los tests ahora están configurados correctamente siguiendo las mejores prácticas de Nuxt 4.x con [`@nuxt/test-utils`](https://nuxt.com/docs/4.x/getting-started/testing). 🎉

**Estructura tradicional de tests por componente:**
```
app/
├── components/
│   ├── AppLogo.vue
│   └── AppLogo.test.ts    # Test específico del componente (mover a test/ si usa Nuxt environment)
└── ...

layers/
├── mi-layer/
│   ├── app/
│   │   ├── components/
│   │   │   ├── MiComponent.vue
│   │   │   └── MiComponent.test.ts
│   │   ├── pages/
│   │   │   ├── mi-pagina/
│   │   │   │   ├── index.vue
│   │   │   │   └── index.test.ts
│   └── server/
│       └── api/
│           └── ejemplo.test.ts
```

#### Ejemplo de Test
```typescript
// app/components/AppLogo.test.ts
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import AppLogo from './AppLogo.vue'

describe('AppLogo.vue', () => {
  it('renders SVG logo', () => {
    const wrapper = mount(AppLogo)
    expect(wrapper.find('svg').exists()).toBe(true)
  })
})
```

#### Ejemplo de Test para Layer
```typescript
// layers/con-test/app/pages/con-test/index.test.ts
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ConTestIndex from './index.vue'

describe('ConTestIndex.vue', () => {
  it('displays the correct heading with full path', () => {
    const wrapper = mount(ConTestIndex)
    expect(wrapper.find('h1').text()).toBe('/layers/con-test/app/pages/con-test/index.vue')
  })
})
```

### 🔄 Flujo de Trabajo con Git

#### Crear una nueva feature con Pull Request

##### 1. Preparar el entorno
```bash
# Asegúrate de estar en la branch develop
git checkout develop
git pull origin develop

# Crea una nueva branch para tu feature
git checkout -b feature/nombre-de-tu-feature
```

##### 2. Desarrollar la feature
```bash
# Crea tu nueva feature usando el script
pnpm run add-new-feature nombre-de-tu-feature

# Desarrolla tu funcionalidad
cd layers/nombre-de-tu-feature
pnpm install
pnpm run dev

# Haz tus commits con mensajes descriptivos
git add .
git commit -m "feat: agregar layer de usuarios

- Crear layer completo para gestión de usuarios
- Implementar páginas de login y registro
- Agregar middleware de autenticación
- Incluir componentes reutilizables"
```

##### 3. Actualizar documentación
```bash
# Actualiza el README principal si es necesario
# Agrega el layer a nuxt.config.ts
git add nuxt.config.ts README.md
git commit -m "docs: actualizar configuración para layer usuarios"
```

##### 4. Push y crear Pull Request
```bash
# Push tu branch al repositorio remoto
git push origin feature/nombre-de-tu-feature
```

##### 5. Crear Pull Request
Ve a tu repositorio en GitHub/GitLab
Haz clic en "New Pull Request"
Configura el PR:
- **Base branch**: develop
- **Compare branch**: feature/nombre-de-tu-feature
- **Título**: feat: agregar layer de usuarios
- **Descripción**:
```markdown
## 📝 Descripción
Agrega nuevo layer para gestión de usuarios con páginas y componentes completos.

## ✨ Cambios realizados
- [x] Crear layer `usuarios` con estructura completa
- [x] Implementar páginas de login y registro
- [x] Agregar middleware de autenticación
- [x] Crear componentes reutilizables
- [x] Incluir schemas de validación
- [x] Actualizar configuración de Nuxt

## 🧪 Testing
- [x] Layer probado individualmente
- [x] Páginas funcionando correctamente
- [x] Integración con app principal verificada

## 📚 Documentación
- [x] README del layer actualizado
- [x] Archivos .gitkeep con explicaciones
- [x] Documentación general actualizada

## 🔗 Enlaces relacionados
- Issue #123
- Documentación: [Ver aquí](link-a-docs)
```

##### 6. Revisión y merge
```bash
# Después de la aprobación, el PR se mergea a develop
# Luego puedes eliminar tu branch local
git checkout develop
git pull origin develop
git branch -d feature/nombre-de-tu-feature
```

#### Convenciones de commits
Usa el formato Conventional Commits:

```bash
# Tipos de commits
feat: nueva funcionalidad
fix: corrección de bug
docs: cambios en documentación
style: cambios de formato (espacios, etc.)
refactor: refactorización de código
test: agregar o modificar tests
chore: tareas de mantenimiento

# Ejemplos
git commit -m "feat: agregar layer de autenticación"
git commit -m "fix: corregir validación en formulario de login"
git commit -m "docs: actualizar README con nuevas layers"
git commit -m "test: agregar tests para componente AuthButton"
```

#### Estructura de branches
```
main
├── develop
│   ├── feature/usuarios
│   ├── feature/productos
│   ├── feature/autenticacion
│   └── hotfix/correccion-critica
└── release/v1.2.0
```

#### Checklist para Pull Requests
Antes de crear un PR, verifica:

- ✅ **Código funcionando**: La layer funciona correctamente
- ✅ **Tests pasando**: Todos los tests pasan (si los hay)
- ✅ **Documentación actualizada**: README y archivos .gitkeep
- ✅ **Sin errores de linting**: Código limpio y bien formateado
- ✅ **Commits descriptivos**: Mensajes claros y siguiendo convenciones
- ✅ **Branch actualizada**: Rebase desde develop si es necesario
- ✅ **Descripción completa**: PR con descripción detallada
- ✅ **Layer integrada**: Agregada a nuxt.config.ts

### Agregar un Nuevo Layer

#### 🚀 Método Automático (Recomendado)

Usa el script automatizado para crear un nuevo layer con estructura completa:

```bash
# Crear nuevo layer con script automatizado
pnpm run add-new-feature "mi-nuevo-layer"

# El script automáticamente:
# ✅ Crea el layer con npm create nuxt@latest
# ✅ Genera estructura completa de directorios Nuxt 4
# ✅ Agrega archivos .gitkeep con explicaciones detalladas
# ✅ Elimina app.vue y crea pages/index.vue
# ✅ Crea README.md y .gitignore
# ✅ Crea página en app/pages/nombre-feature/index.vue
# ✅ Genera test básico automático con 5 casos de prueba
# ✅ Corrige configuración TypeScript (tsconfig.json)
# ✅ Configura paths y aliases de módulos
# ✅ Registra automáticamente en nuxt.config.ts
# ✅ Crea feature flag en app/app.config.ts
```

**Próximos pasos después del script:**
```bash
# 1. pnpm run dev (para verificar que la nueva feature funciona)
# 2. Navegar a /mi-nuevo-layer para ver la página creada
# 3. pnpm run test:run (ejecutar test básico creado automáticamente)
# 4. Desarrollar tu funcionalidad en layers/mi-nuevo-layer/
# 5. Los directorios vacíos tienen archivos .gitkeep con explicaciones
```

#### 🔧 Método Manual

```bash
# Crear nuevo layer manualmente
cd layers/
npm create nuxt@latest -- --template layer mi-nuevo-layer

# Configurar manualmente en nuxt.config.ts
extends: [
  './layers/cart',
  './layers/auth',
  './layers/mi-nuevo-layer'  # Agregar aquí
]

# Crear feature flag manualmente en app/app.config.ts
```

### Estructura de un Layer

```
layers/mi-nuevo-layer/
├── app/
│   ├── assets/             # Recursos sin compilar
│   ├── components/         # Componentes específicos
│   ├── composables/        # Lógica reutilizable
│   ├── layouts/            # Diseños globales
│   ├── middleware/         # Middleware (opcional)
│   ├── pages/              # Páginas (opcional)
│   ├── plugins/            # Extensiones de Vue/Nuxt
│   └── utils/              # Funciones utilitarias
├── server/
│   └── api/                # APIs del layer
├── shared/
│   ├── types/              # Tipos TypeScript compartidos
│   ├── constants/          # Constantes compartidas
│   ├── models/             # Modelos de datos
│   └── schemas/            # Esquemas de validación
├── content/                # Contenido estático (opcional)
├── public/                 # Archivos estáticos públicos
├── nuxt.config.ts          # Configuración del layer
├── package.json            # Dependencias del layer
├── README.md               # Documentación del layer
└── .gitignore              # Archivos ignorados por Git
```

### 📝 Logging en Layers

#### ✅ **Cómo usar logging en tu layer**

Cada layer puede usar libremente el sistema de logging compartido sin configuración adicional:

**En componentes del layer:**
```typescript
// layers/mi-nuevo-layer/app/components/MiComponent.vue
<script setup lang="ts">
// El logger está disponible automáticamente
const logger = useLogger('MiComponent')

logger.info('Componente inicializado')
</script>
```

**En APIs del layer:**
```typescript
// layers/mi-nuevo-layer/server/api/users.get.ts
import { createSharedLogger } from '../../../shared/utils/logger'

export default defineEventHandler(() => {
  const logger = createSharedLogger('UsersAPI')
  
  logger.info('Obteniendo lista de usuarios')
  logger.debug('Ejecutando query a base de datos')
  
  // ... lógica ...
  
  logger.success('Usuarios obtenidos exitosamente')
  
  return users
})
```

**En composables del layer:**
```typescript
// layers/mi-nuevo-layer/app/composables/useUsers.ts
export const useUsers = () => {
  const logger = useLogger('UsersComposable')
  
  const createUser = async (userData: CreateUserDto) => {
    logger.info('Iniciando creación de usuario', { email: userData.email })
    
    try {
      // ... lógica ...
      logger.success('Usuario creado exitosamente')
      return user
    } catch (error) {
      logger.error('Error creando usuario:', error)
      throw error
    }
  }
  
  return { createUser }
}
```

#### 🚫 **Lo que NO hacer en layers**

❌ **Evita usar `console.*`** - Será bloqueado por ESLint:
```typescript
// ❌ Prohibido - ESLint lo rechazará
console.log('No usar esto')
console.warn('Tampoco esto')
console.error('Ni esto')
```

❌ **No crees tu propio logger** - Usa el compartido:
```typescript
// ❌ No crear logger propio
const miLogger = {
  log: (msg) => console.log(msg) // Prohibido
}

// ✅ Usar el logger compartido
const logger = useLogger('MiLayer')
logger.info('Correcto')
```

### Estructura en la Aplicación Principal

```
app/pages/
└── mi-nuevo-layer/
    └── index.vue           # Página de acceso a la feature
```

**Ruta generada**: `/mi-nuevo-layer` - Acceso directo a la feature desde la app principal

### 🔧 Mejores Prácticas

## 🎯 Principios de Desarrollo (Context Engineering)

### Design Philosophy

| Principio | Significado | Aplicación en Nuxt Layers |
|-----------|-------------|---------------------------|
| **KISS** | Keep It Simple, Stupid | Prefiere soluciones simples. Un composable simple > abstracción compleja |
| **YAGNI** | You Aren't Gonna Need It | Implementa solo lo necesario. No crees endpoints "por si acaso" |
| **DRY** | Don't Repeat Yourself | Extrae lógica común a `shared/`. Reutiliza composables entre layers |
| **SOLID** | 5 principios de diseño OOP | Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion |

### Principios SOLID Detallados

#### S - Single Responsibility Principle (SRP)
**"Una clase/función debe tener una única razón para cambiar"**

```typescript
// ✅ CORRECTO - Cada servicio tiene una responsabilidad
// layers/auth/server/services/authService.ts
export function authenticateUser(credentials: LoginDto): Promise<AuthResult> {
  // Solo autenticación
}

// layers/auth/server/services/tokenService.ts
export function generateToken(user: User): string {
  // Solo generación de tokens
}

// layers/auth/server/services/sessionService.ts
export function createSession(userId: string): Promise<Session> {
  // Solo gestión de sesiones
}

// ❌ INCORRECTO - Múltiples responsabilidades
export function handleLogin(credentials: LoginDto): Promise<any> {
  // Valida credenciales
  // Genera token
  // Crea sesión
  // Envía email
  // Registra log
  // Todo mezclado...
}
```

**En Nuxt Layers**: Cada layer tiene una responsabilidad (auth, cart, users). Dentro de cada layer, separa servicios por función.

#### O - Open/Closed Principle (OCP)
**"Abierto para extensión, cerrado para modificación"**

```typescript
// ✅ CORRECTO - Extensible sin modificar código existente
// shared/types/payment.ts
interface PaymentProcessor {
  process(amount: number): Promise<PaymentResult>
}

// layers/payments/server/services/stripeProcessor.ts
export class StripeProcessor implements PaymentProcessor {
  async process(amount: number): Promise<PaymentResult> {
    // Implementación Stripe
  }
}

// layers/payments/server/services/paypalProcessor.ts
export class PayPalProcessor implements PaymentProcessor {
  async process(amount: number): Promise<PaymentResult> {
    // Implementación PayPal - EXTENSIÓN sin modificar Stripe
  }
}

// ❌ INCORRECTO - Requiere modificar código para agregar procesador
export function processPayment(type: string, amount: number) {
  if (type === 'stripe') { /* ... */ }
  else if (type === 'paypal') { /* ... */ }
  else if (type === 'crypto') { /* ... */ } // Cada nuevo tipo modifica esta función
}
```

**En Nuxt Layers**: Crea interfaces en `shared/types/` que las layers implementan. Nuevas layers extienden sin modificar existentes.

#### L - Liskov Substitution Principle (LSP)
**"Los objetos derivados deben ser sustituibles por sus bases"**

```typescript
// ✅ CORRECTO - Cualquier logger puede usarse intercambiablemente
interface Logger {
  info(message: string): void
  error(message: string): void
}

class ConsoleLogger implements Logger {
  info(message: string): void { /* consola */ }
  error(message: string): void { /* consola */ }
}

class FileLogger implements Logger {
  info(message: string): void { /* archivo */ }
  error(message: string): void { /* archivo */ }
}

// Cualquiera funciona
function logActivity(logger: Logger, action: string): void {
  logger.info(`Action: ${action}`)
}

// ❌ INCORRECTO - Subclase rompe contrato de la base
class BrokenLogger implements Logger {
  info(message: string): void {
    throw new Error('Not implemented') // Viola el contrato
  }
}
```

**En Nuxt Layers**: Los composables deben mantener la misma interfaz. `useAuth()` de cualquier layer debe comportarse igual.

#### I - Interface Segregation Principle (ISP)
**"Muchas interfaces específicas > una interfaz general"**

```typescript
// ✅ CORRECTO - Interfaces específicas
interface Readable {
  read(): Promise<Data>
}

interface Writable {
  write(data: Data): Promise<void>
}

interface Deletable {
  delete(id: string): Promise<void>
}

// El servicio implementa solo lo que necesita
class ReadOnlyService implements Readable {
  async read(): Promise<Data> { /* ... */ }
}

class FullService implements Readable, Writable, Deletable {
  async read(): Promise<Data> { /* ... */ }
  async write(data: Data): Promise<void> { /* ... */ }
  async delete(id: string): Promise<void> { /* ... */ }
}

// ❌ INCORRECTO - Interface monolítica
interface CRUDService {
  create(): Promise<void>
  read(): Promise<Data>
  update(): Promise<void>
  delete(): Promise<void>
  export(): Promise<void>
  import(): Promise<void>
  backup(): Promise<void>
  // Fuerza a implementar todo aunque no se necesite
}
```

**En Nuxt Layers**: Define tipos pequeños en `shared/types/`. Composables exponen solo métodos necesarios.

#### D - Dependency Inversion Principle (DIP)
**"Depender de abstracciones, no de concreciones"**

```typescript
// ✅ CORRECTO - Depende de abstracción
// shared/types/repository.ts
interface UserRepository {
  findById(id: string): Promise<User | null>
  save(user: User): Promise<void>
}

// layers/users/server/services/userService.ts
export function createUserService(repository: UserRepository) {
  return {
    async getUser(id: string): Promise<User | null> {
      return repository.findById(id) // Usa abstracción
    }
  }
}

// Implementaciones concretas
class SupabaseUserRepository implements UserRepository { /* ... */ }
class DirectusUserRepository implements UserRepository { /* ... */ }

// ❌ INCORRECTO - Depende de implementación concreta
import { supabase } from '@supabase/supabase-js'

export async function getUser(id: string): Promise<User> {
  return supabase.from('users').select().eq('id', id) // Acoplado a Supabase
}
```

**En Nuxt Layers**: Inyecta dependencias via composables. Las layers no deben importar directamente de otras layers.

### Arquitectura Feature-First

**Enfoque optimizado para desarrollo asistido por IA**

```
layers/
├── auth/           # Feature completa de autenticación
│   ├── app/
│   │   ├── components/   # UI de auth
│   │   ├── composables/  # useAuth, useSession
│   │   └── pages/        # /auth/login, /auth/register
│   ├── server/api/       # POST /api/auth/login
│   └── shared/           # AuthUser, LoginDto
│
├── cart/           # Feature completa de carrito
│   ├── app/
│   │   ├── components/   # CartItem, CartSummary
│   │   ├── composables/  # useCart, useCheckout
│   │   └── pages/        # /cart, /cart/checkout
│   ├── server/api/       # GET/POST /api/cart
│   └── shared/           # CartItem, CartTotal
```

**Beneficios para desarrollo con IA:**
- Contexto completo en una carpeta
- Menos saltos entre archivos
- Fácil de entender y modificar
- Tests aislados por feature

### 🌐 Convenciones de Idioma

Mantén consistencia en el uso de idiomas:

| Elemento | Idioma | Ejemplo |
|----------|--------|---------|
| **Código** (variables, funciones, clases, archivos) | Inglés | `userAuthenticationService`, `createUser()` |
| **Comentarios** | Español | `// Validar que el email no esté en uso` |
| **Documentación** (README, JSDoc, OpenAPI) | Español | `@param userData - Datos del usuario a crear` |
| **Archivos y directorios** | Inglés (kebab-case) | `user-service.ts`, `auth-middleware/` |
| **Mensajes de log** | Español | `logger.info('Usuario creado exitosamente')` |
| **Mensajes de error** | Inglés | `throw new Error('Email already exists')` |

```typescript
// ✅ Buen ejemplo - Código en inglés, comentarios en español
class UserService {
  /**
   * Crea un nuevo usuario en el sistema
   * @param userData - Datos del usuario a crear
   * @returns Promise que resuelve con el usuario creado
   */
  async createUser(userData: CreateUserDto): Promise<User> {
    // Validar que el email no esté en uso
    const existingUser = await this.userRepository.findByEmail(userData.email);
    if (existingUser) {
      throw new Error('Email already exists');
    }

    // Crear el usuario con datos validados
    const newUser = await this.userRepository.create(userData);

    // Enviar email de bienvenida
    await this.emailService.sendWelcomeEmail(newUser.email);

    return newUser;
  }

  /**
   * Obtiene un usuario por su ID
   * @param userId - ID único del usuario
   * @returns Usuario encontrado o null si no existe
   */
  async getUserById(userId: string): Promise<User | null> {
    return await this.userRepository.findById(userId);
  }
}

// ✅ Buen ejemplo - Variables y funciones en inglés
const userAuthenticationService = new UserAuthenticationService();
const isUserAuthenticated = await checkUserAuthentication(userId);
const userRegistrationData = await validateUserRegistrationData(data);

// ❌ Mal ejemplo - Código en español
class ServicioUsuario {
  async crearUsuario(datosUsuario: any): Promise<any> {
    // código...
  }
}

const servicioAutenticacionUsuario = new ServicioAutenticacionUsuario();
```

### 📝 Prácticas de Código

#### ⚠️ **Logging Obligatorio**

**IMPORTANTE**: Este proyecto tiene cero tolerancia al uso de `console.log`. Usa SIEMPRE el logger compartido:

```typescript
// ✅ SIEMPRE usar el logger compartido
const logger = useLogger('ModuleName')

// ✅ Nivel apropiado para cada situación
logger.info('Información general del flujo')
logger.warn('Advertencia sobre configuración')
logger.error('Error que requiere atención inmediata')
logger.success('Operación completada exitosamente')
logger.debug('Información detallada para desarrollo')

// ❌ NUNCA usar console.*
// Este código será rechazado por ESLint
console.log('Prohibido')
console.warn('Bloqueado')
console.error('No permitido')
```

1. **Separación de responsabilidades**: Cada layer debe tener una responsabilidad específica
2. **APIs independientes**: Cada layer puede tener sus propias APIs
3. **Tipos compartidos**: Usar tipos TypeScript para mantener consistencia
4. **Composables reutilizables**: Crear composables para lógica compartida
5. **Configuración modular**: Cada layer puede tener su propia configuración
6. **Acceso directo**: Cada feature tiene una ruta en la app principal (`/nombre-feature`)
7. **Verificación temprana**: Siempre probar el layer con `pnpm run dev` antes de integrarlo

```typescript
// ✅ Buen ejemplo - Single Responsibility
class UserService {
  async createUser(userData: CreateUserDto): Promise<User> {
    // Solo se encarga de crear usuarios
  }
}

class UserValidator {
  validateUserData(data: any): ValidationResult {
    // Solo se encarga de validar datos
  }
}

// ❌ Mal ejemplo - Múltiples responsabilidades
class UserManager {
  async createUser() { /* crear */ }
  async validateUser() { /* validar */ }
  async sendEmail() { /* enviar email */ }
  async logActivity() { /* logging */ }
}
```

#### Nomenclatura Descriptiva
Usa nombres claros y descriptivos:

```typescript
// ✅ Buen ejemplo
const userAuthenticationService = new UserAuthenticationService();
const isUserAuthenticated = await checkUserAuthentication(userId);
const userRegistrationData = await validateUserRegistrationData(data);

// ❌ Mal ejemplo
const uas = new UAS();
const isAuth = await check(userId);
const data = await validate(data);
```

#### Funciones Pequeñas
Mantén funciones enfocadas en una sola responsabilidad:

```typescript
// ✅ Buen ejemplo - Función pequeña y enfocada
async function validateUserEmail(email: string): Promise<boolean> {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

async function createUser(userData: CreateUserDto): Promise<User> {
  const isValidEmail = await validateUserEmail(userData.email);
  if (!isValidEmail) {
    throw new Error('Email inválido');
  }
  
  return await userRepository.create(userData);
}

// ❌ Mal ejemplo - Función muy larga
async function processUser(userData: any): Promise<any> {
  // Validar email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(userData.email)) {
    throw new Error('Email inválido');
  }
  
  // Validar password
  if (userData.password.length < 8) {
    throw new Error('Password muy corto');
  }
  
  // Crear usuario
  const user = await userRepository.create(userData);
  
  // Enviar email de bienvenida
  await emailService.sendWelcomeEmail(user.email);
  
  // Log de actividad
  await activityLogger.log('user_created', user.id);
  
  return user;
}
```

## 📦 Despliegue

### Construcción

```bash
# Construir para producción
pnpm build

# Vista previa local
pnpm preview
```

### Variables de Entorno

Copiar `.env.example` a `.env` y configurar:

```bash
# Variables privadas (solo servidor)
API_SECRET=your-super-secret-key-here
DATABASE_URL=postgresql://user:password@localhost:5432/dbname

# Variables públicas (cliente + servidor)
NUXT_PUBLIC_API_BASE_URL=/api
NUXT_PUBLIC_ENABLE_ANALYTICS=false
NUXT_PUBLIC_ENABLE_DEBUG=false

# Entorno
NODE_ENV=development
```

La versión de la app se sincroniza automáticamente desde `package.json` vía `runtimeConfig`.

### CI/CD con GitHub Actions

El proyecto incluye workflows automatizados en `.github/workflows/`:

| Workflow | Trigger | Acción |
|----------|---------|--------|
| `ci.yml` | Push/PR a main, staging, develop | Lint, TypeCheck, Tests, Build |
| `deploy-develop-to-test.yml` | PR mergeado a `develop` | Deploy a Test |
| `deploy-main-to-prod.yml` | PR mergeado a `main` | Deploy a Production |

**Configurar tu proveedor de deploy:**
1. Editar el workflow correspondiente
2. Descomentar la sección de tu proveedor (Vercel, Netlify, AWS, Docker)
3. Configurar secrets en GitHub (Settings > Secrets)

### Despliegue Manual

#### Vercel
```bash
npm i -g vercel
vercel --prod
```

#### Netlify
```bash
npm i -g netlify-cli
netlify deploy --prod
```

#### Docker
```bash
docker build -t mi-app .
docker run -p 3000:3000 mi-app
```

## 📖 Recursos Adicionales

- [Documentación de Nuxt 4](https://nuxt.com/docs)
- [Nuxt Layers Guide](https://nuxt.com/docs/guide/going-further/layers)
- [Nuxt UI](https://ui.nuxt.com)
- [TypeScript](https://www.typescriptlang.org/docs/)

## 🤝 Contribuir al Template

### Flujo de Trabajo

1. **Fork** del repositorio template
2. **Crear** una rama para tu mejora (`git checkout -b feature/nueva-funcionalidad`)
3. **Commit** tus cambios (`git commit -am 'feat: agregar nueva funcionalidad al template'`)
4. **Push** a la rama (`git push origin feature/nueva-funcionalidad`)
5. **Crear** un Pull Request

### Estándares de Código

- **ESLint**: Configurado con reglas estrictas
- **TypeScript**: Tipado estricto habilitado
- **Husky**: Git hooks para validación automática (lint, typecheck, tests)
- **Conventional Commits**: Mensajes de commit estandarizados (validados por hook)

### Mejoras al Template

Si quieres contribuir mejoras al template:

- **Scripts automatizados**: Mejorar o agregar nuevos scripts
- **Documentación**: Actualizar README, comentarios, ejemplos
- **Configuración**: Mejorar configuraciones de Nuxt, ESLint, etc.
- **Estructura**: Optimizar la estructura de directorios
- **Ejemplos**: Agregar más ejemplos de layers

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

---

**Desarrollado por NexusDigital con ❤️ usando Nuxt 4 y la arquitectura de Layers**
**¡Happy coding! 🚀**
