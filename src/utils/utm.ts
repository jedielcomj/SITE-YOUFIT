import { APP_URL } from '../config';

export const TRIAL_CHECKOUT_URL = APP_URL;
export const LOGIN_URL = APP_URL;

export function appendUtmParams(baseUrl: string, search: string): string {
  if (!search || search.length <= 1) return baseUrl;
  try {
    const url = new URL(baseUrl);
    const params = new URLSearchParams(search);
    params.forEach((value, key) => {
      if (!url.searchParams.has(key)) {
        url.searchParams.set(key, value);
      }
    });
    return url.toString();
  } catch {
    const separator = baseUrl.includes('?') ? '&' : '?';
    return `${baseUrl}${separator}${search.slice(1)}`;
  }
}
