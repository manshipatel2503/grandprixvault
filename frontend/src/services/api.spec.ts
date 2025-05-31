import { afterEach, beforeAll, afterAll, describe, expect, it, vi } from 'vitest';
import { setupServer } from 'msw/node';
import { http, HttpResponse } from 'msw';
import api from './api';
import { createToast } from '../components/molecules';

vi.mock('../components/molecules', () => ({
  createToast: vi.fn(),
}));

const mockedCreateToast = vi.mocked(createToast);

const server = setupServer();

beforeAll(() => {
  vi.useFakeTimers();
  server.listen();
});

afterEach(() => {
  server.resetHandlers();
  mockedCreateToast.mockReset();
  vi.clearAllTimers();
});

afterAll(() => {
  vi.useRealTimers();
  server.close();
});

describe('api client', () => {
  it('returns response on 200 success', async () => {
    server.use(
      http.get('*/success', () => {
        return HttpResponse.json({ message: 'OK' });
      })
    );

    const response = await api.get('/success');
    expect(response.status).toBe(200);
    expect(response.data).toEqual({ message: 'OK' });
    expect(mockedCreateToast).not.toHaveBeenCalled();
  });

  it('shows toast on 400 error', async () => {
    server.use(
      http.get('*/bad-request', () =>
        HttpResponse.json({ message: 'Invalid input' }, { status: 400 })
      )
    );

    const promise = api.get('/bad-request').catch(() => {
      // Error is expected
    });

    await vi.runAllTimersAsync();
    await promise;

    expect(mockedCreateToast).toHaveBeenCalledWith({
      kind: 'error',
      summary: 'Bad Request',
      details: 'Invalid input',
    });
  });

  it('debounces identical error toasts', async () => {
    server.use(
      http.get('*/rate-limit', () =>
        HttpResponse.json({ message: 'Too many requests' }, { status: 429 })
      )
    );

    const promise1 = api.get('/rate-limit').catch(() => {
      // Error is expected
    });
    await vi.runAllTimersAsync();
    await promise1;

    const promise2 = api.get('/rate-limit').catch(() => {
      // Error is expected
    });
    await vi.runAllTimersAsync();
    await promise2;

    expect(mockedCreateToast).toHaveBeenCalledTimes(1);
  });

  it('shows network error toast', async () => {
    server.use(
      http.get('*/network-failure', () => {
        return HttpResponse.error();
      })
    );

    const promise = api.get('/network-failure').catch(() => {
      // Error is expected
    });

    await vi.runAllTimersAsync();
    await promise;

    expect(mockedCreateToast).toHaveBeenCalledWith({
      kind: 'error',
      summary: 'Network Error',
      details: 'Network Error',
    });
  });
});