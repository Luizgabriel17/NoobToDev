declare global {
  interface Window {
    __NOOBTODEV_API_URL__?: string;
  }
}

const configuredApiUrl =
  typeof window !== 'undefined' ? window.__NOOBTODEV_API_URL__ : undefined;

export const API_BASE_URL =
  configuredApiUrl && configuredApiUrl.trim().length > 0
    ? configuredApiUrl.trim().replace(/\/+$/, '')
    : '/api';

export const STORAGE_KEYS = {
  token: 'noobtoDev.token',
  user: 'noobtoDev.user',
} as const;
