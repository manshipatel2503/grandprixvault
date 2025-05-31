import { describe, it, beforeEach, afterEach, vi, expect } from 'vitest';
import { logger } from './Logger'; // Adjust the import path as needed

describe('logger utility', () => {
  const logSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
  const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
  const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
  const debugSpy = vi.spyOn(console, 'debug').mockImplementation(() => {});

  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.resetModules();
  });

  it('should log info message and additional arguments', () => {
    logger.info('Info message', { key: 'value' }, 123);

    expect(logSpy).toHaveBeenCalledWith('>>> Log Details Start >>>');
    expect(logSpy).toHaveBeenCalledWith('Message:', 'Info message');
    expect(logSpy).toHaveBeenCalledWith('>>> Additional arguments >>>');
    expect(logSpy).toHaveBeenCalledWith('Argument 1:', { key: 'value' });
    expect(logSpy).toHaveBeenCalledWith('Argument 2:', 123);
    expect(logSpy).toHaveBeenCalledWith('>>> Log Details End >>>');
  });

  it('should log error message', () => {
    logger.error('Error occurred');

    expect(errorSpy).toHaveBeenCalledWith('>>> Error Log Start >>>');
    expect(logSpy).toHaveBeenCalledWith('Message:', 'Error occurred');
    expect(errorSpy).toHaveBeenCalledWith('>>> Error Log End >>>');
  });

  it('should log warning message', () => {
    logger.warn('Warning issued');

    expect(warnSpy).toHaveBeenCalledWith('>>> Warning Log Start >>>');
    expect(logSpy).toHaveBeenCalledWith('Message:', 'Warning issued');
    expect(warnSpy).toHaveBeenCalledWith('>>> Warning Log End >>>');
  });

  it('should log debug messages in development mode', () => {
    vi.stubEnv('NODE_ENV', 'development');
    logger.debug('Debugging something', 42);

    expect(debugSpy).toHaveBeenCalledWith('>>> Debug Log Start >>>');
    expect(logSpy).toHaveBeenCalledWith('Message:', 'Debugging something');
    expect(logSpy).toHaveBeenCalledWith('>>> Additional arguments >>>');
    expect(logSpy).toHaveBeenCalledWith('Argument 1:', 42);
    expect(debugSpy).toHaveBeenCalledWith('>>> Debug Log End >>>');
  });

  it('should not log debug messages outside development mode', () => {
    vi.stubEnv('NODE_ENV', 'production');
    logger.debug('This should not appear');

    expect(debugSpy).not.toHaveBeenCalled();
  });
});
