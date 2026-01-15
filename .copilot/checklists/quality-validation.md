# Checklist: Validacion de Calidad

Usa esta checklist despues de implementar codigo para asegurar calidad.

## 1. Validacion de Sintaxis y Estilo

```bash
pnpm run lint
```

- [ ] No hay errores de ESLint
- [ ] No hay warnings criticos
- [ ] Todas las funciones exportadas usan function declarations

## 2. Validacion de Tipos

```bash
pnpm run typecheck
```

- [ ] No hay errores de TypeScript
- [ ] Todos los tipos de retorno estan definidos
- [ ] No hay uso de `any` sin justificacion

## 3. Tests Unitarios

```bash
pnpm run test:unit
```

- [ ] Todos los tests pasan
- [ ] Cobertura minima 80%
- [ ] Tests cubren casos de exito
- [ ] Tests cubren casos de error
- [ ] Tests cubren edge cases

## 4. Tests de Integracion

```bash
pnpm run test:nuxt
```

- [ ] Componentes renderizan correctamente
- [ ] Composables funcionan como esperado
- [ ] Middleware redirige correctamente

## 5. Build de Produccion

```bash
pnpm run build
```

- [ ] Build completa sin errores
- [ ] No hay warnings de dependencias

## 6. Validacion Manual

```bash
pnpm run dev
```

- [ ] Pagina principal carga
- [ ] Nuevas rutas son accesibles
- [ ] Feature flags funcionan correctamente
- [ ] No hay errores en consola del navegador
- [ ] Logger muestra mensajes correctamente

## 7. Validacion de Layer (si aplica)

```bash
pnpm run validate-layer <nombre>
```

- [ ] Score >= 80%
- [ ] Archivos requeridos presentes
- [ ] Estructura correcta

## 8. Documentacion

- [ ] JSDoc en funciones exportadas
- [ ] README actualizado si hay cambios de API
- [ ] Documentacion de arquitectura actualizada si hay nuevos patrones

## 9. Codigo Limpio

- [ ] No hay console.log (usar logger)
- [ ] No hay codigo comentado sin explicacion
- [ ] No hay TODO sin ticket asociado
- [ ] Nombres descriptivos para variables y funciones

## 10. Seguridad

- [ ] No hay secrets hardcodeados
- [ ] Inputs validados con Zod
- [ ] Errores no exponen informacion sensible

## Checklist Final Pre-Commit

```bash
# Ejecutar todo junto
pnpm run lint && pnpm run typecheck && pnpm run test
```

- [ ] Los 3 comandos pasan sin errores
- [ ] Cambios revisados con git diff
- [ ] Commit message sigue Conventional Commits
