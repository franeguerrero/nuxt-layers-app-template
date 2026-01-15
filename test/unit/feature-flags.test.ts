import { describe, it, expect } from 'vitest'
import type { FeatureConfig, FeatureFlags, FeatureFlagsApiResponse, FeatureFlagsState } from '../../shared/types/feature-flags'

describe('FeatureFlags Types', () => {
  describe('FeatureConfig', () => {
    it('validates a complete feature config', () => {
      const config: FeatureConfig = {
        name: 'authentication',
        features: ['login', 'register', 'logout'],
        routes: ['/auth/login', '/auth/register'],
        description: 'Authentication system',
        enabled: true
      }

      expect(config.name).toBe('authentication')
      expect(config.features).toHaveLength(3)
      expect(config.routes).toHaveLength(2)
      expect(config.description).toBe('Authentication system')
      expect(config.enabled).toBe(true)
    })

    it('allows empty arrays for features and routes', () => {
      const config: FeatureConfig = {
        name: 'minimal-feature',
        features: [],
        routes: [],
        description: 'A minimal feature',
        enabled: false
      }

      expect(config.features).toHaveLength(0)
      expect(config.routes).toHaveLength(0)
    })
  })

  describe('FeatureFlags', () => {
    it('creates a feature flags map', () => {
      const flags: FeatureFlags = {
        auth: {
          name: 'authentication',
          features: ['login'],
          routes: ['/auth/login'],
          description: 'Auth system',
          enabled: true
        },
        cart: {
          name: 'shopping-cart',
          features: ['cart', 'checkout'],
          routes: ['/cart'],
          description: 'Shopping cart',
          enabled: false
        }
      }

      expect(Object.keys(flags)).toHaveLength(2)
      expect(flags.auth.enabled).toBe(true)
      expect(flags.cart.enabled).toBe(false)
    })

    it('allows dynamic feature keys', () => {
      const flags: FeatureFlags = {}

      flags['dynamic-feature'] = {
        name: 'dynamic',
        features: ['feature1'],
        routes: ['/dynamic'],
        description: 'Dynamic feature',
        enabled: true
      }

      expect(flags['dynamic-feature']).toBeDefined()
      expect(flags['dynamic-feature'].name).toBe('dynamic')
    })
  })

  describe('FeatureFlagsApiResponse', () => {
    it('validates a successful API response', () => {
      const response: FeatureFlagsApiResponse = {
        success: true,
        data: {
          features: {
            auth: {
              name: 'auth',
              features: [],
              routes: [],
              description: 'Auth',
              enabled: true
            }
          },
          lastUpdated: '2024-01-01T00:00:00.000Z',
          version: '1.0.0',
          initialized: true
        },
        timestamp: Date.now()
      }

      expect(response.success).toBe(true)
      expect(response.data).not.toBeNull()
      expect(response.data?.features.auth).toBeDefined()
    })

    it('validates an error API response', () => {
      const response: FeatureFlagsApiResponse = {
        success: false,
        data: null,
        error: 'Failed to fetch feature flags',
        timestamp: Date.now()
      }

      expect(response.success).toBe(false)
      expect(response.data).toBeNull()
      expect(response.error).toBe('Failed to fetch feature flags')
    })
  })

  describe('FeatureFlagsState', () => {
    it('validates initial state', () => {
      const state: FeatureFlagsState = {
        features: null,
        initialized: false,
        lastUpdated: null,
        version: null
      }

      expect(state.features).toBeNull()
      expect(state.initialized).toBe(false)
    })

    it('validates initialized state', () => {
      const state: FeatureFlagsState = {
        features: {
          auth: {
            name: 'auth',
            features: ['login'],
            routes: ['/auth'],
            description: 'Authentication',
            enabled: true
          }
        },
        initialized: true,
        lastUpdated: new Date(),
        version: '1.0.0'
      }

      expect(state.features).not.toBeNull()
      expect(state.initialized).toBe(true)
      expect(state.version).toBe('1.0.0')
    })
  })
})

describe('Feature Flags Logic', () => {
  const mockFeatures: FeatureFlags = {
    auth: {
      name: 'authentication',
      features: ['login', 'register'],
      routes: ['/auth/login', '/auth/register'],
      description: 'Authentication system',
      enabled: true
    },
    cart: {
      name: 'shopping-cart',
      features: ['cart', 'checkout'],
      routes: ['/cart', '/cart/checkout'],
      description: 'Shopping cart',
      enabled: false
    },
    admin: {
      name: 'admin-panel',
      features: ['users', 'settings'],
      routes: ['/admin/*'],
      description: 'Admin panel',
      enabled: true
    }
  }

  describe('isFeatureEnabled logic', () => {
    function isFeatureEnabled(featureKey: string, features: FeatureFlags | null): boolean {
      if (!features || !features[featureKey]) {
        return false
      }
      return features[featureKey].enabled
    }

    it('returns true for enabled feature', () => {
      expect(isFeatureEnabled('auth', mockFeatures)).toBe(true)
    })

    it('returns false for disabled feature', () => {
      expect(isFeatureEnabled('cart', mockFeatures)).toBe(false)
    })

    it('returns false for non-existent feature', () => {
      expect(isFeatureEnabled('nonexistent', mockFeatures)).toBe(false)
    })

    it('returns false when features is null', () => {
      expect(isFeatureEnabled('auth', null)).toBe(false)
    })
  })

  describe('isRouteEnabled logic', () => {
    function isRouteEnabled(route: string, features: FeatureFlags | null): boolean {
      if (!features) return true

      for (const [, config] of Object.entries(features)) {
        const matchesRoute = config.routes.some((featureRoute) => {
          if (featureRoute.endsWith('/*')) {
            const baseRoute = featureRoute.slice(0, -2)
            return route.startsWith(baseRoute)
          }
          return route === featureRoute || route.startsWith(featureRoute + '/')
        })

        if (matchesRoute) {
          return config.enabled
        }
      }

      return true
    }

    it('returns true for route of enabled feature', () => {
      expect(isRouteEnabled('/auth/login', mockFeatures)).toBe(true)
    })

    it('returns false for route of disabled feature', () => {
      expect(isRouteEnabled('/cart', mockFeatures)).toBe(false)
      expect(isRouteEnabled('/cart/checkout', mockFeatures)).toBe(false)
    })

    it('returns true for route not associated with any feature', () => {
      expect(isRouteEnabled('/about', mockFeatures)).toBe(true)
      expect(isRouteEnabled('/', mockFeatures)).toBe(true)
    })

    it('handles wildcard routes', () => {
      expect(isRouteEnabled('/admin/users', mockFeatures)).toBe(true)
      expect(isRouteEnabled('/admin/settings', mockFeatures)).toBe(true)
      expect(isRouteEnabled('/admin/anything', mockFeatures)).toBe(true)
    })

    it('returns true when features is null', () => {
      expect(isRouteEnabled('/any/route', null)).toBe(true)
    })
  })

  describe('getEnabledFeatures logic', () => {
    function getEnabledFeatures(features: FeatureFlags | null): string[] {
      if (!features) return []
      return Object.entries(features)
        .filter(([, config]) => config.enabled)
        .map(([key]) => key)
    }

    it('returns array of enabled feature keys', () => {
      const enabled = getEnabledFeatures(mockFeatures)
      expect(enabled).toContain('auth')
      expect(enabled).toContain('admin')
      expect(enabled).not.toContain('cart')
    })

    it('returns empty array when no features enabled', () => {
      const allDisabled: FeatureFlags = {
        feature1: { ...mockFeatures.auth, enabled: false },
        feature2: { ...mockFeatures.cart, enabled: false }
      }
      expect(getEnabledFeatures(allDisabled)).toHaveLength(0)
    })

    it('returns empty array when features is null', () => {
      expect(getEnabledFeatures(null)).toHaveLength(0)
    })
  })

  describe('getDisabledFeatures logic', () => {
    function getDisabledFeatures(features: FeatureFlags | null): string[] {
      if (!features) return []
      return Object.entries(features)
        .filter(([, config]) => !config.enabled)
        .map(([key]) => key)
    }

    it('returns array of disabled feature keys', () => {
      const disabled = getDisabledFeatures(mockFeatures)
      expect(disabled).toContain('cart')
      expect(disabled).not.toContain('auth')
      expect(disabled).not.toContain('admin')
    })

    it('returns empty array when all features enabled', () => {
      const allEnabled: FeatureFlags = {
        feature1: { ...mockFeatures.auth, enabled: true },
        feature2: { ...mockFeatures.cart, enabled: true }
      }
      expect(getDisabledFeatures(allEnabled)).toHaveLength(0)
    })
  })
})
