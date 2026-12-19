import { APP_URL, CONTACT_URL, INSTAGRAM_URL as IG, TIKTOK_URL as TT } from '../../config';

// Tudo aponta para o app do YouFit; o WhatsApp vem de VITE_WHATSAPP_NUMBER (vazio = "em breve").
export const TRIAL_CHECKOUT_URL = APP_URL;
export const LOGIN_URL = APP_URL;
export const WHATSAPP_URL = CONTACT_URL;
export const INSTAGRAM_URL = IG;
export const TIKTOK_URL = TT;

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
