/**
 * Axios API client with error handling and debounced toast notifications.
 *
 * - Configured with base URL, JSON headers, and 10s timeout.
 * - Response interceptor shows error toasts based on status codes.
 * - Toasts are debounced per unique error key (3 seconds) to avoid spam.
 */
import axios from 'axios';
import type { AxiosError, AxiosInstance, AxiosResponse } from 'axios';
import type { ErrorResponse } from '../types/api';
import { createToast } from '../components/molecules';

// Debounce mechanism for toasts
const toastDebounce: Record<string, number> = {};
const DEBOUNCE_TIME = 3000;

const showDebouncedToast = (
  key: string,
  toastProps: { kind: 'error'; summary: string; details: string }
) => {
  const now = Date.now();
  const lastToast = toastDebounce[key];

  if (!lastToast || now - lastToast > DEBOUNCE_TIME) {
    createToast(toastProps);
    toastDebounce[key] = now;
  }
};

const api: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

api.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError<ErrorResponse>) => {
    const status = error.response?.status;
    const errorMessage = error.response?.data?.message || error.message;
    const errorKey = `${status || 'network'}-${errorMessage}`;

    switch (status) {
      case 400:
        showDebouncedToast(errorKey, {
          kind: 'error',
          summary: 'Bad Request',
          details: errorMessage,
        });
        break;
      case 401:
        showDebouncedToast(errorKey, {
          kind: 'error',
          summary: 'Unauthorized',
          details: errorMessage,
        });
        break;
      case 403:
        showDebouncedToast(errorKey, {
          kind: 'error',
          summary: 'Forbidden',
          details: errorMessage,
        });
        break;
      case 404:
        showDebouncedToast(errorKey, {
          kind: 'error',
          summary: 'Not Found',
          details: errorMessage,
        });
        break;
      case 429:
        showDebouncedToast(errorKey, {
          kind: 'error',
          summary: 'Too Many Requests',
          details: errorMessage,
        });
        break;
      case 500:
        showDebouncedToast(errorKey, {
          kind: 'error',
          summary: 'Internal Server Error',
          details: errorMessage,
        });
        break;
      default:
        if (!status) {
          showDebouncedToast(errorKey, {
            kind: 'error',
            summary: 'Network Error',
            details: error.message,
          });
        } else {
          showDebouncedToast(errorKey, {
            kind: 'error',
            summary: `Unexpected Error ${status}`,
            details: errorMessage,
          });
        }
    }

    return Promise.reject(error);
  }
);

export default api;
