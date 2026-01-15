import { describe, it, expect } from 'vitest'
import { createSharedLogger, sharedLogger } from '../../app/utils/logger'

describe('createSharedLogger', () => {
  it('creates a logger instance with all methods', () => {
    const logger = createSharedLogger('TestTag')

    expect(logger).toBeDefined()
    expect(typeof logger.info).toBe('function')
    expect(typeof logger.warn).toBe('function')
    expect(typeof logger.error).toBe('function')
    expect(typeof logger.debug).toBe('function')
    expect(typeof logger.success).toBe('function')
  })

  it('creates a logger without tag', () => {
    const logger = createSharedLogger()

    expect(logger).toBeDefined()
    expect(typeof logger.info).toBe('function')
  })

  it('default sharedLogger instance exists', () => {
    expect(sharedLogger).toBeDefined()
    expect(typeof sharedLogger.info).toBe('function')
    expect(typeof sharedLogger.warn).toBe('function')
    expect(typeof sharedLogger.error).toBe('function')
  })

  it('logger methods can be called without errors', () => {
    const logger = createSharedLogger('TestComponent')

    // These should not throw
    expect(() => logger.info('Test info message')).not.toThrow()
    expect(() => logger.warn('Test warning message')).not.toThrow()
    expect(() => logger.error('Test error message')).not.toThrow()
    expect(() => logger.success('Test success message')).not.toThrow()
    expect(() => logger.debug('Test debug message')).not.toThrow()
  })

  it('logger methods accept additional arguments', () => {
    const logger = createSharedLogger('TestComponent')

    expect(() => logger.info('Message with data', { key: 'value' })).not.toThrow()
    expect(() => logger.warn('Message with multiple args', 'arg1', 'arg2')).not.toThrow()
    expect(() => logger.error('Error with object', new Error('test error'))).not.toThrow()
  })

  it('creates different logger instances with different tags', () => {
    const logger1 = createSharedLogger('Tag1')
    const logger2 = createSharedLogger('Tag2')

    // Both should be independent instances
    expect(logger1).not.toBe(logger2)
  })
})
