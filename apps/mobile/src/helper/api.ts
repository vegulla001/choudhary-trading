import axios from 'axios';
import {API_URL} from '@env';
import {authStorage} from '../auth/authStorage';

export const api = axios.create({
  baseURL: API_URL,
  timeout: 15000,
});

// --------------------------------------------------
// SESSION EXPIRED CALLBACK
// --------------------------------------------------

let sessionExpiredHandler: (() => void) | null = null;

export function setSessionExpiredHandler(
  handler: (() => void) | null,
) {
  sessionExpiredHandler = handler;
}

// --------------------------------------------------
// REQUEST INTERCEPTOR
// --------------------------------------------------

api.interceptors.request.use(
  async config => {
    const sessionId = await authStorage.getSession();

    if (sessionId) {
      config.headers = config.headers ?? {};

      config.headers.Authorization = `Session ${sessionId}`;
    }

    return config;
  },
  error => {
    return Promise.reject(error);
  },
);

// --------------------------------------------------
// RESPONSE INTERCEPTOR
// --------------------------------------------------

api.interceptors.response.use(
  response => {
    return response;
  },

  async error => {
    const status = error.response?.status;

    if (status === 401) {
      await authStorage.clearSession();

      sessionExpiredHandler?.();
    }

    return Promise.reject(error);
  },
);