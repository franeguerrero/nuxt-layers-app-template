#!/usr/bin/env node
/* eslint-disable no-console */

import { existsSync, readdirSync, statSync, readFileSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const rootDir = join(__dirname, '..')
const layersDir = join(rootDir, 'layers')

// Colores para la consola
const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m'
}

/**
 * Estructura esperada de un layer Nuxt 4
 * Soporta tanto estructura Nuxt 4 (app/) como Nuxt 3 (raíz)
 */
const expectedStructure = {
  required: [
    'nuxt.config.ts',
    'package.json'
  ],
  // Directorios que pueden estar en app/ o en raíz
  flexibleDirs: {
    components: 'Componentes Vue reutilizables',
    composables: 'Funciones con API de Vue',
    pages: 'Páginas que generan rutas',
    middleware: 'Guards de navegación'
  },
  // Directorios que siempre están en la raíz
  rootDirs: {
    'server/': {
      'api/': 'Endpoints de la API'
    },
    'shared/': {
      'types/': 'Tipos TypeScript',
      'schemas/': 'Esquemas de validación (Zod)'
    }
  }
}

/**
 * Valida la estructura de un layer
 * @param {string} layerName - Nombre del layer a validar
 * @returns {object} - Resultado de la validación
 */
function validateLayer(layerName) {
  const layerPath = join(layersDir, layerName)
  const result = {
    name: layerName,
    path: layerPath,
    exists: false,
    errors: [],
    warnings: [],
    info: [],
    score: 0,
    maxScore: 0
  }

  // Verificar que el layer existe
  if (!existsSync(layerPath)) {
    result.errors.push(`Layer "${layerName}" no existe en ${layersDir}`)
    return result
  }

  result.exists = true

  // Validar archivos requeridos
  for (const file of expectedStructure.required) {
    result.maxScore += 10
    const filePath = join(layerPath, file)
    if (existsSync(filePath)) {
      result.score += 10
      result.info.push(`✓ ${file} encontrado`)
    } else {
      result.errors.push(`✗ ${file} no encontrado (requerido)`)
    }
  }

  // Validar directorios flexibles (pueden estar en app/ o en raíz)
  for (const [dir, description] of Object.entries(expectedStructure.flexibleDirs)) {
    const appDirPath = join(layerPath, 'app', dir)
    const rootDirPath = join(layerPath, dir)
    result.maxScore += 3

    let foundPath = null
    if (existsSync(appDirPath) && statSync(appDirPath).isDirectory()) {
      foundPath = `app/${dir}/`
    } else if (existsSync(rootDirPath) && statSync(rootDirPath).isDirectory()) {
      foundPath = `${dir}/`
    }

    if (foundPath) {
      result.score += 3
      const files = readdirSync(join(layerPath, foundPath.slice(0, -1)))
        .filter(f => !f.startsWith('.'))
      if (files.length > 0) {
        result.info.push(`✓ ${foundPath} (${files.length} archivos)`)
      } else {
        result.warnings.push(`⚠ ${foundPath} está vacío - ${description}`)
      }
    } else {
      result.warnings.push(`⚠ ${dir}/ no existe (ni en app/ ni en raíz) - ${description}`)
    }
  }

  // Validar directorios que siempre están en raíz
  for (const [dir, contents] of Object.entries(expectedStructure.rootDirs)) {
    const dirPath = join(layerPath, dir)
    result.maxScore += 5

    if (existsSync(dirPath) && statSync(dirPath).isDirectory()) {
      result.score += 5
      result.info.push(`✓ ${dir} existe`)

      // Validar subdirectorios
      for (const [subdir, description] of Object.entries(contents)) {
        const subdirPath = join(dirPath, subdir)
        result.maxScore += 3

        if (existsSync(subdirPath) && statSync(subdirPath).isDirectory()) {
          result.score += 3
          const files = readdirSync(subdirPath).filter(f => !f.startsWith('.'))
          if (files.length > 0) {
            result.info.push(`  ✓ ${dir}${subdir} (${files.length} archivos)`)
          } else {
            result.warnings.push(`  ⚠ ${dir}${subdir} está vacío - ${description}`)
          }
        } else {
          result.warnings.push(`  ⚠ ${dir}${subdir} no existe - ${description}`)
        }
      }
    } else {
      result.warnings.push(`⚠ ${dir} no existe (recomendado)`)
    }
  }

  // Validaciones adicionales
  validateAdditionalRules(layerPath, result)

  return result
}

/**
 * Obtiene todas las rutas de páginas de un layer
 * @param {string} layerPath - Path del layer
 * @returns {string[]} - Array de rutas
 */
function getLayerRoutes(layerPath) {
  const routes = []

  // Buscar en app/pages o pages
  const appPagesDir = join(layerPath, 'app', 'pages')
  const rootPagesDir = join(layerPath, 'pages')

  const pagesDir = existsSync(appPagesDir) ? appPagesDir : existsSync(rootPagesDir) ? rootPagesDir : null

  if (!pagesDir) return routes

  // Función recursiva para obtener rutas
  function scanDir(dir, basePath = '') {
    const items = readdirSync(dir, { withFileTypes: true })

    for (const item of items) {
      const fullPath = join(dir, item.name)

      if (item.isDirectory()) {
        // Directorio = segmento de ruta
        scanDir(fullPath, `${basePath}/${item.name}`)
      } else if (item.name.endsWith('.vue')) {
        // Archivo .vue = página
        let routePath = basePath

        if (item.name === 'index.vue') {
          // index.vue = ruta del directorio
          routePath = basePath || '/'
        } else {
          // otro.vue = /basePath/otro
          const pageName = item.name.replace('.vue', '')
          routePath = `${basePath}/${pageName}`
        }

        // Normalizar parámetros dinámicos [id] -> :id
        routePath = routePath.replace(/\[([^\]]+)\]/g, ':$1')

        routes.push(routePath)
      }
    }
  }

  scanDir(pagesDir)
  return routes
}

/**
 * Obtiene todas las rutas de API de un layer
 * @param {string} layerPath - Path del layer
 * @returns {string[]} - Array de rutas de API
 */
function getLayerApiRoutes(layerPath) {
  const routes = []
  const apiDir = join(layerPath, 'server', 'api')

  if (!existsSync(apiDir)) return routes

  function scanDir(dir, basePath = '/api') {
    const items = readdirSync(dir, { withFileTypes: true })

    for (const item of items) {
      const fullPath = join(dir, item.name)

      if (item.isDirectory()) {
        scanDir(fullPath, `${basePath}/${item.name}`)
      } else if (item.name.endsWith('.ts') || item.name.endsWith('.js')) {
        // Extraer nombre y método del archivo (ej: login.post.ts -> POST /api/auth/login)
        const parts = item.name.replace(/\.(ts|js)$/, '').split('.')
        const routeName = parts[0]
        const method = parts[1] ? parts[1].toUpperCase() : 'GET'

        let routePath = basePath
        if (routeName !== 'index') {
          routePath = `${basePath}/${routeName}`
        }

        // Normalizar parámetros dinámicos
        routePath = routePath.replace(/\[([^\]]+)\]/g, ':$1')

        routes.push(`${method} ${routePath}`)
      }
    }
  }

  scanDir(apiDir)
  return routes
}

/**
 * Detecta colisiones de rutas entre todos los layers
 * @returns {object} - Resultado con colisiones encontradas
 */
function detectRouteCollisions() {
  const layers = listLayers()
  const pageRouteMap = new Map() // route -> [layerName, ...]
  const apiRouteMap = new Map() // route -> [layerName, ...]
  const collisions = {
    pages: [],
    api: []
  }

  // También incluir rutas de la app principal
  const appPagesDir = join(rootDir, 'app', 'pages')
  if (existsSync(appPagesDir)) {
    const appRoutes = getLayerRoutes(rootDir)
    for (const route of appRoutes) {
      if (!pageRouteMap.has(route)) {
        pageRouteMap.set(route, [])
      }
      pageRouteMap.get(route).push('app (principal)')
    }
  }

  // Escanear cada layer
  for (const layerName of layers) {
    const layerPath = join(layersDir, layerName)

    // Rutas de páginas
    const pageRoutes = getLayerRoutes(layerPath)
    for (const route of pageRoutes) {
      if (!pageRouteMap.has(route)) {
        pageRouteMap.set(route, [])
      }
      pageRouteMap.get(route).push(layerName)
    }

    // Rutas de API
    const apiRoutes = getLayerApiRoutes(layerPath)
    for (const route of apiRoutes) {
      if (!apiRouteMap.has(route)) {
        apiRouteMap.set(route, [])
      }
      apiRouteMap.get(route).push(layerName)
    }
  }

  // Detectar colisiones (rutas con más de un layer)
  for (const [route, layersList] of pageRouteMap) {
    if (layersList.length > 1) {
      collisions.pages.push({
        route,
        layers: layersList
      })
    }
  }

  for (const [route, layersList] of apiRouteMap) {
    if (layersList.length > 1) {
      collisions.api.push({
        route,
        layers: layersList
      })
    }
  }

  return {
    pageRouteMap,
    apiRouteMap,
    collisions,
    hasCollisions: collisions.pages.length > 0 || collisions.api.length > 0
  }
}

/**
 * Imprime el reporte de colisiones de rutas
 */
function printRouteCollisions() {
  console.log('')
  console.log(`${colors.cyan}═══════════════════════════════════════════════════════════${colors.reset}`)
  console.log(`${colors.blue}  Análisis de Colisiones de Rutas${colors.reset}`)
  console.log(`${colors.cyan}═══════════════════════════════════════════════════════════${colors.reset}`)
  console.log('')

  const result = detectRouteCollisions()

  if (!result.hasCollisions) {
    console.log(`  ${colors.green}✓ No se detectaron colisiones de rutas${colors.reset}`)
    console.log('')

    // Mostrar resumen de rutas
    console.log(`  ${colors.blue}Resumen:${colors.reset}`)
    console.log(`    Rutas de páginas: ${result.pageRouteMap.size}`)
    console.log(`    Rutas de API: ${result.apiRouteMap.size}`)
    console.log('')
    return true
  }

  // Mostrar colisiones de páginas
  if (result.collisions.pages.length > 0) {
    console.log(`  ${colors.red}✗ Colisiones de Páginas (${result.collisions.pages.length}):${colors.reset}`)
    console.log('')
    for (const collision of result.collisions.pages) {
      console.log(`    ${colors.yellow}Ruta: ${collision.route}${colors.reset}`)
      console.log(`    ${colors.red}Definida en:${colors.reset}`)
      for (const layer of collision.layers) {
        console.log(`      - ${layer}`)
      }
      console.log('')
    }
  }

  // Mostrar colisiones de API
  if (result.collisions.api.length > 0) {
    console.log(`  ${colors.red}✗ Colisiones de API (${result.collisions.api.length}):${colors.reset}`)
    console.log('')
    for (const collision of result.collisions.api) {
      console.log(`    ${colors.yellow}Endpoint: ${collision.route}${colors.reset}`)
      console.log(`    ${colors.red}Definido en:${colors.reset}`)
      for (const layer of collision.layers) {
        console.log(`      - ${layer}`)
      }
      console.log('')
    }
  }

  console.log(`  ${colors.red}⚠ Las colisiones pueden causar comportamiento inesperado${colors.reset}`)
  console.log(`  ${colors.yellow}  El layer que aparece primero en nuxt.config.ts tiene prioridad${colors.reset}`)
  console.log('')

  return false
}

/**
 * Cuenta archivos .vue recursivamente
 */
function countVueFiles(dir) {
  if (!existsSync(dir)) return 0

  let count = 0
  const items = readdirSync(dir, { withFileTypes: true })

  for (const item of items) {
    const fullPath = join(dir, item.name)
    if (item.isDirectory()) {
      count += countVueFiles(fullPath)
    } else if (item.name.endsWith('.vue')) {
      count++
    }
  }

  return count
}

/**
 * Validaciones adicionales específicas del proyecto
 */
function validateAdditionalRules(layerPath, result) {
  // Verificar que hay al menos una página (app/pages o pages)
  const appPagesDir = join(layerPath, 'app', 'pages')
  const rootPagesDir = join(layerPath, 'pages')
  result.maxScore += 5

  let pageCount = 0
  if (existsSync(appPagesDir)) {
    pageCount = countVueFiles(appPagesDir)
  } else if (existsSync(rootPagesDir)) {
    pageCount = countVueFiles(rootPagesDir)
  }

  if (pageCount > 0) {
    result.score += 5
    result.info.push(`✓ ${pageCount} página(s) encontrada(s)`)
  } else {
    result.warnings.push('⚠ No hay páginas .vue')
  }

  // Verificar que hay tests
  const testDirs = ['test/unit', 'test/nuxt', 'test/e2e']
  result.maxScore += 5
  let hasTests = false
  for (const testDir of testDirs) {
    const fullPath = join(layerPath, testDir)
    if (existsSync(fullPath)) {
      const tests = readdirSync(fullPath).filter(f => f.includes('.test.') || f.includes('.spec.'))
      if (tests.length > 0) {
        hasTests = true
        result.info.push(`✓ ${tests.length} test(s) en ${testDir}`)
      }
    }
  }
  if (hasTests) {
    result.score += 5
  } else {
    result.warnings.push('⚠ No se encontraron archivos de test')
  }

  // Verificar nuxt.config.ts tiene contenido útil
  const nuxtConfigPath = join(layerPath, 'nuxt.config.ts')
  result.maxScore += 3
  if (existsSync(nuxtConfigPath)) {
    const content = readFileSync(nuxtConfigPath, 'utf-8')
    if (content.includes('defineNuxtConfig')) {
      result.score += 3
      result.info.push('✓ nuxt.config.ts válido')
    } else {
      result.warnings.push('⚠ nuxt.config.ts no contiene defineNuxtConfig')
    }
  }
}

/**
 * Imprime el resultado de la validación
 */
function printResult(result) {
  const percentage = result.maxScore > 0
    ? Math.round((result.score / result.maxScore) * 100)
    : 0

  console.log('')
  console.log(`${colors.cyan}═══════════════════════════════════════════════════════════${colors.reset}`)
  console.log(`${colors.blue}  Layer: ${result.name}${colors.reset}`)
  console.log(`${colors.cyan}═══════════════════════════════════════════════════════════${colors.reset}`)
  console.log('')

  if (!result.exists) {
    console.log(`${colors.red}  ✗ Layer no encontrado${colors.reset}`)
    console.log(`    Path: ${result.path}`)
    return
  }

  // Errores
  if (result.errors.length > 0) {
    console.log(`${colors.red}  Errores (${result.errors.length}):${colors.reset}`)
    result.errors.forEach(err => console.log(`    ${colors.red}${err}${colors.reset}`))
    console.log('')
  }

  // Warnings
  if (result.warnings.length > 0) {
    console.log(`${colors.yellow}  Advertencias (${result.warnings.length}):${colors.reset}`)
    result.warnings.forEach(warn => console.log(`    ${colors.yellow}${warn}${colors.reset}`))
    console.log('')
  }

  // Info
  if (result.info.length > 0) {
    console.log(`${colors.green}  Correcto (${result.info.length}):${colors.reset}`)
    result.info.forEach(info => console.log(`    ${colors.green}${info}${colors.reset}`))
    console.log('')
  }

  // Score
  const scoreColor = percentage >= 80 ? colors.green : percentage >= 50 ? colors.yellow : colors.red
  console.log(`  ${colors.cyan}Puntuación: ${scoreColor}${result.score}/${result.maxScore} (${percentage}%)${colors.reset}`)

  // Status
  if (percentage >= 80) {
    console.log(`  ${colors.green}✓ Layer bien estructurado${colors.reset}`)
  } else if (percentage >= 50) {
    console.log(`  ${colors.yellow}⚠ Layer necesita mejoras${colors.reset}`)
  } else {
    console.log(`  ${colors.red}✗ Layer necesita atención${colors.reset}`)
  }

  console.log('')
}

/**
 * Lista todos los layers disponibles
 */
function listLayers() {
  if (!existsSync(layersDir)) {
    console.log(`${colors.yellow}No existe el directorio layers/${colors.reset}`)
    return []
  }

  const layers = readdirSync(layersDir)
    .filter((f) => {
      const fullPath = join(layersDir, f)
      return statSync(fullPath).isDirectory()
    })

  return layers
}

// Main
const args = process.argv.slice(2)
const layerName = args[0]

console.log('')
console.log(`${colors.cyan}🔍 Validador de Layers Nuxt${colors.reset}`)

if (layerName === '--routes' || layerName === '-r') {
  // Detectar colisiones de rutas
  const hasNoCollisions = printRouteCollisions()
  process.exit(hasNoCollisions ? 0 : 1)
} else if (layerName === '--all' || layerName === '-a') {
  // Validar todos los layers
  const layers = listLayers()
  if (layers.length === 0) {
    console.log(`${colors.yellow}No se encontraron layers en ${layersDir}${colors.reset}`)
    process.exit(0)
  }

  console.log(`${colors.blue}Validando ${layers.length} layer(s)...${colors.reset}`)

  let totalScore = 0
  let totalMaxScore = 0

  for (const layer of layers) {
    const result = validateLayer(layer)
    printResult(result)
    totalScore += result.score
    totalMaxScore += result.maxScore
  }

  // Verificar colisiones de rutas
  const hasNoCollisions = printRouteCollisions()

  // Resumen
  const totalPercentage = totalMaxScore > 0
    ? Math.round((totalScore / totalMaxScore) * 100)
    : 0

  console.log(`${colors.cyan}═══════════════════════════════════════════════════════════${colors.reset}`)
  console.log(`${colors.blue}  RESUMEN${colors.reset}`)
  console.log(`${colors.cyan}═══════════════════════════════════════════════════════════${colors.reset}`)
  console.log(`  Layers validados: ${layers.length}`)
  console.log(`  Puntuación total: ${totalScore}/${totalMaxScore} (${totalPercentage}%)`)
  console.log(`  Colisiones de rutas: ${hasNoCollisions ? colors.green + 'Ninguna' : colors.red + 'Detectadas'}${colors.reset}`)
  console.log('')

  // Exit con error si hay colisiones
  if (!hasNoCollisions) {
    process.exit(1)
  }
} else if (layerName === '--list' || layerName === '-l') {
  // Listar layers
  const layers = listLayers()
  if (layers.length === 0) {
    console.log(`${colors.yellow}No se encontraron layers${colors.reset}`)
  } else {
    console.log(`${colors.blue}Layers disponibles:${colors.reset}`)
    layers.forEach(layer => console.log(`  - ${layer}`))
  }
} else if (layerName === '--help' || layerName === '-h' || !layerName) {
  // Mostrar ayuda
  console.log('')
  console.log('Uso: pnpm run validate-layer [opciones|nombre-layer]')
  console.log('')
  console.log('Opciones:')
  console.log('  --all, -a     Validar todos los layers + detectar colisiones')
  console.log('  --routes, -r  Detectar colisiones de rutas entre layers')
  console.log('  --list, -l    Listar layers disponibles')
  console.log('  --help, -h    Mostrar esta ayuda')
  console.log('')
  console.log('Ejemplos:')
  console.log('  pnpm run validate-layer auth')
  console.log('  pnpm run validate-layer --all')
  console.log('  pnpm run validate-layer --routes')
  console.log('  pnpm run validate-layer --list')
  console.log('')
} else {
  // Validar layer específico
  const result = validateLayer(layerName)
  printResult(result)

  // Exit code basado en errores
  if (result.errors.length > 0) {
    process.exit(1)
  }
}
