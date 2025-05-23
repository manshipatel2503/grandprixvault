import axios from 'axios';
import type { AxiosError, AxiosInstance, AxiosResponse } from 'axios';
import type { ApiError } from '../types/api';

const api: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

api.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError<ApiError>) => {
    const status = error.response?.status;
    const errorMessage = error.response?.data?.message || error.message;

    switch (status) {
      case 400:
        console.error(`[400 Bad Request]: ${errorMessage}`);
        break;
      case 401:
        console.error(`[401 Unauthorized]: ${errorMessage}`);
        break;
      case 403:
        console.error(`[403 Forbidden]: ${errorMessage}`);
        break;
      case 404:
        console.error(`[404 Not Found]: ${errorMessage}`);
        break;
      case 429:
        console.error(`[429 Too Many Requests]: ${errorMessage}`);
        break;
      case 500:
        console.error(`[500 Internal Server Error]: ${errorMessage}`);
        break;
      default:
        if (!status) {
          console.error(`[Network/CORS error]: ${error.message}`);
        } else {
          console.error(`[Unexpected error ${status}]: ${errorMessage}`);
        }
    }

    return Promise.reject(error);
  }
);

export default api;
