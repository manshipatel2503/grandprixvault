import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import { beforeAll, afterAll, afterEach, describe, expect, it, vi } from 'vitest';
import api from './api';
import { createToast } from '../components/molecules';

vi.mock('../components/molecules', () => ({
  createToast: vi.fn(),
}));

const mockedToast = vi.mocked(createToast, true);

const server = setupServer();

beforeAll(() => {
  vi.useFakeTimers();
  server.listen();
});

afterEach(() => {
  server.resetHandlers();
  mockedToast.mockReset();
  vi.clearAllTimers();
});

afterAll(() => {
  vi.useRealTimers();
  server.close();
});

describe('api.ts interceptor error handling', () => {
  const baseUrl = 'http://localhost:3000'; // Updated to match VITE_API_URL

  it('shows debounced toast on 404 error', async () => {
    server.use(
      http.get(`${baseUrl}/test`, () =>
        HttpResponse.json({ message: 'Resource not found' }, { status: 404 })
      )
    );

    try {
      await api.get('/test');
    } catch {
      // Error is expected and handled by the interceptor
    }

    expect(mockedToast).toHaveBeenCalledWith({
      kind: 'error',
      summary: 'Not Found',
      details: 'Resource not found',
    });
  });

  it('does not show toast again within debounce time', async () => {
    server.use(
      http.get(`${baseUrl}/test`, () =>
        HttpResponse.json({ message: 'Still not found' }, { status: 404 })
      )
    );

    try {
      await api.get('/test');
    } catch {
      // Error is expected and handled by the interceptor
    }

    // First call
    expect(mockedToast).toHaveBeenCalledTimes(1);

    // Try again within debounce time
    try {
      await api.get('/test');
    } catch {
      // Error is expected and handled by the interceptor
    }

    expect(mockedToast).toHaveBeenCalledTimes(1);

    // Advance timers past debounce time
    vi.advanceTimersByTime(3000);

    // Try again after debounce time
    try {
      await api.get('/test');
    } catch {
      // Error is expected and handled by the interceptor
    }

    expect(mockedToast).toHaveBeenCalledTimes(2);
  });

  it('handles 400 Bad Request error', async () => {
    server.use(
      http.get(`${baseUrl}/test`, () =>
        HttpResponse.json({ message: 'Invalid request' }, { status: 400 })
      )
    );

    try {
      await api.get('/test');
    } catch {
      // Error is expected and handled by the interceptor
    }

    expect(mockedToast).toHaveBeenCalledWith({
      kind: 'error',
      summary: 'Bad Request',
      details: 'Invalid request',
    });
  });

  it('handles 401 Unauthorized error', async () => {
    server.use(
      http.get(`${baseUrl}/test`, () =>
        HttpResponse.json({ message: 'Authentication required' }, { status: 401 })
      )
    );

    try {
      await api.get('/test');
    } catch {
      // Error is expected and handled by the interceptor
    }

    expect(mockedToast).toHaveBeenCalledWith({
      kind: 'error',
      summary: 'Unauthorized',
      details: 'Authentication required',
    });
  });

  it('handles 403 Forbidden error', async () => {
    server.use(
      http.get(`${baseUrl}/test`, () =>
        HttpResponse.json({ message: 'Access denied' }, { status: 403 })
      )
    );

    try {
      await api.get('/test');
    } catch {
      // Error is expected and handled by the interceptor
    }

    expect(mockedToast).toHaveBeenCalledWith({
      kind: 'error',
      summary: 'Forbidden',
      details: 'Access denied',
    });
  });

  it('handles 429 Too Many Requests error', async () => {
    server.use(
      http.get(`${baseUrl}/test`, () =>
        HttpResponse.json({ message: 'Rate limit exceeded' }, { status: 429 })
      )
    );

    try {
      await api.get('/test');
    } catch {
      // Error is expected and handled by the interceptor
    }

    expect(mockedToast).toHaveBeenCalledWith({
      kind: 'error',
      summary: 'Too Many Requests',
      details: 'Rate limit exceeded',
    });
  });

  it('handles 500 Internal Server Error', async () => {
    server.use(
      http.get(`${baseUrl}/test`, () =>
        HttpResponse.json({ message: 'Server error' }, { status: 500 })
      )
    );

    try {
      await api.get('/test');
    } catch {
      // Error is expected and handled by the interceptor
    }

    expect(mockedToast).toHaveBeenCalledWith({
      kind: 'error',
      summary: 'Internal Server Error',
      details: 'Server error',
    });
  });

  it('handles unexpected status codes', async () => {
    server.use(
      http.get(`${baseUrl}/test`, () =>
        HttpResponse.json({ message: 'Custom error' }, { status: 418 })
      )
    );

    try {
      await api.get('/test');
    } catch {
      // Error is expected and handled by the interceptor
    }

    expect(mockedToast).toHaveBeenCalledWith({
      kind: 'error',
      summary: 'Unexpected Error 418',
      details: 'Custom error',
    });
  });

  it('successfully makes a GET request', async () => {
    const mockData = { data: 'test' };
    server.use(http.get(`${baseUrl}/test`, () => HttpResponse.json(mockData, { status: 200 })));

    const response = await api.get('/test');
    expect(response.data).toEqual(mockData);
    expect(mockedToast).not.toHaveBeenCalled();
  });

  it('successfully makes a POST request', async () => {
    const mockData = { data: 'test' };
    server.use(
      http.post('http://localhost:4000/test', () => HttpResponse.json(mockData, { status: 200 }))
    );

    const response = await api.post('/test', { test: 'data' });
    expect(response.data).toEqual(mockData);
    expect(mockedToast).not.toHaveBeenCalled();
  });

  it('successfully makes a PUT request', async () => {
    const mockData = { data: 'test' };
    server.use(
      http.put('http://localhost:4000/test', () => HttpResponse.json(mockData, { status: 200 }))
    );

    const response = await api.put('/test', { test: 'data' });
    expect(response.data).toEqual(mockData);
    expect(mockedToast).not.toHaveBeenCalled();
  });

  it('successfully makes a DELETE request', async () => {
    const mockData = { data: 'test' };
    server.use(
      http.delete('http://localhost:4000/test', () => HttpResponse.json(mockData, { status: 200 }))
    );

    const response = await api.delete('/test');
    expect(response.data).toEqual(mockData);
    expect(mockedToast).not.toHaveBeenCalled();
  });
});
