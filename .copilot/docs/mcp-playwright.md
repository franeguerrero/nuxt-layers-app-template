# Playwright MCP Server

## Descripcion
Servidor MCP oficial de Playwright que permite automatizacion de navegadores, testing visual, capturas de pantalla y debugging interactivo directamente desde tu AI assistant.

## Configuracion

### Tipo de Transporte
**stdio** (Standard Input/Output) - Ejecuta localmente via npx

### Configuracion en .mcp.json
```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": [
        "@playwright/mcp@latest"
      ]
    }
  }
}
```

### Variables de Entorno
No requiere autenticacion ni API keys.

## Capacidades

### 1. Browser Automation
- **Navigate**: Navegar a URLs
- **Click**: Click en elementos
- **Type**: Escribir texto en inputs
- **Select**: Seleccionar opciones en dropdowns
- **Submit**: Enviar formularios

### 2. Visual Testing
- **Screenshot**: Capturar pantalla completa o elementos especificos
- **Snapshot**: Crear snapshots para comparacion visual
- **PDF**: Generar PDFs de paginas

### 3. Content Extraction
- **Get Text**: Extraer texto de elementos
- **Get Attributes**: Obtener atributos de elementos
- **Evaluate**: Ejecutar JavaScript en la pagina

### 4. Assertions & Validation
- **Expect Visible**: Verificar que elemento es visible
- **Expect Text**: Verificar contenido de texto
- **Expect URL**: Verificar URL actual

### 5. Browser Control
- **Multiple Browsers**: Chrome, Firefox, Safari
- **Multiple Contexts**: Aislamiento de sesiones
- **Mobile Emulation**: Simular dispositivos moviles

## Herramientas del MCP

| Tool | Descripcion |
|------|-------------|
| `browser_navigate` | Navegar a URL |
| `browser_click` | Click en selector |
| `browser_type` | Escribir texto |
| `browser_screenshot` | Capturar pantalla |
| `browser_get_text` | Extraer texto |
| `browser_evaluate` | Ejecutar JavaScript |
| `browser_snapshot` | Snapshot para visual testing |
| `browser_resize` | Cambiar viewport |
| `browser_wait` | Esperar a elemento/condicion |

## Casos de Uso en Nuxt 4 Layers

### Testing Visual de Componentes
```
User: "Toma screenshot del login form"
AI: [Usa Playwright MCP → screenshot]
    "Captura lista. El formulario se ve asi..."
```

### E2E Testing de Flows
```
User: "Prueba el flujo de login completo"
AI: [Usa Playwright MCP]
    1. Navigate to /auth/login
    2. Type email
    3. Type password
    4. Click submit
    5. Expect redirect to /dashboard
    Test passed
```

### Responsive Testing
```
User: "Valida que el form sea responsive"
AI: [Playwright MCP]
    - Desktop (1920x1080): OK
    - Tablet (768x1024): OK
    - Mobile (375x667): Warning - Boton se corta

    [Screenshot comparacion]
```

## Integracion con Tests de Nuxt

### Test E2E con Playwright
```typescript
// test/e2e/auth-flow.test.ts
import { test, expect } from '@playwright/test'

test.describe('Auth Flow', () => {
  test('login flow works correctly', async ({ page }) => {
    // Navigate to login
    await page.goto('/auth/login')

    // Fill form
    await page.fill('#email', 'test@example.com')
    await page.fill('#password', 'password123')

    // Submit
    await page.click('button[type="submit"]')

    // Verify redirect
    await expect(page).toHaveURL(/.*dashboard/)
  })

  test('shows error for invalid credentials', async ({ page }) => {
    await page.goto('/auth/login')
    await page.fill('#email', 'wrong@example.com')
    await page.fill('#password', 'wrongpassword')
    await page.click('button[type="submit"]')

    // Verify error message
    await expect(page.locator('.error-message')).toBeVisible()
  })
})
```

### Configuracion de Playwright para Nuxt
```typescript
// playwright.config.ts
import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './test/e2e',
  use: {
    baseURL: 'http://localhost:3000',
    screenshot: 'only-on-failure',
    trace: 'on-first-retry'
  },
  webServer: {
    command: 'pnpm dev',
    port: 3000,
    reuseExistingServer: !process.env.CI
  }
})
```

## Workflow Tipico

### Desarrollo de UI
```
1. Implementar componente
   AI genera codigo

2. Visual Review
   AI: [screenshot]
   "El componente se ve asi. Algun ajuste?"

3. Iteracion
   User: "El spacing esta muy grande"
   AI: [ajusta CSS]
   AI: [screenshot nuevo]
   "Actualizado. Mejor?"

4. Validacion Final
   AI: [screenshot desktop + mobile]
   "Luce bien en ambos tamanos"
```

## Configuracion Avanzada

### Headless vs Headed
```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": ["@playwright/mcp@latest"],
      "env": {
        "PLAYWRIGHT_HEADLESS": "false"
      }
    }
  }
}
```

### Mobile Emulation
```typescript
// Test en iPhone
await page.setViewportSize({ width: 390, height: 844 })
await page.screenshot({ path: 'mobile.png' })
```

## Best Practices

1. **Screenshots Frecuentes** durante desarrollo
2. **Mobile Testing** desde el inicio
3. **Automated E2E** para flujos criticos
4. **Visual Regression** con snapshots
5. **Accessibility Testing** con Playwright tools

## Troubleshooting

### Error: "Browser not found"
```bash
npx playwright install chromium
```

### Error: "Timeout waiting for element"
Aumenta timeout o verifica selector:
```javascript
await page.waitForSelector('#my-element', { timeout: 10000 })
```

## Referencias

- [Playwright Docs](https://playwright.dev/)
- [Playwright MCP GitHub](https://github.com/playwright/playwright)
- [Testing Best Practices](https://playwright.dev/docs/best-practices)
