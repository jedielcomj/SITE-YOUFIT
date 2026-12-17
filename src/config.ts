// Única configuração do site: público da página, endereços, contato e chaves.

export const PRO = typeof location !== 'undefined' && location.pathname.startsWith('/profissionais');

export const APP_URL = 'https://youfit-indie.vercel.app/';
export const TERMS_URL = `${APP_URL}termos.html`;
export const PRIVACY_URL = `${APP_URL}privacidade.html`;
export const STUDENT_URL = '/';
export const PRO_URL = '/profissionais';
// Endereço no ar, usado em og:url e og:image (o vite.config.ts coloca nas páginas).
export const SITE_URL = 'https://youfit-site.vercel.app';

// Contato: link completo do WhatsApp ("https://wa.me/55...") ou do Instagram. Vazio = "em breve".
// Só preencher com dado informado pelo proprietário.
export const CONTACT_URL: string = '';
export const INSTAGRAM_URL: string = '';
export const TIKTOK_URL: string = '';

// Foto do atleta no topo (recorte sem fundo, 622x1200, sem marca de terceiros). Vazio = tela do app
// com moldura. Só preencher se o proprietário confirmar que a imagem é dele.
export const ATHLETE_SRC: string = '';

// Blocos desligados até existir o que mostrar.
export const SHOW_PRICES: boolean = false; // planos e comparação: só com pagamento funcionando e fontes abaixo
export const PRICE_SOURCES: { nome: string; url: string }[] = [];
export const SHOW_SLIDER: boolean = false; // antes/depois: só com as fotos de evolução
export const SHOW_TESTIMONIALS: boolean = false; // só com depoimentos reais e autorizados
export const SHOW_CALCULATOR: boolean = false; // "quanto você perde": sem recurso equivalente
// O vídeo de fumaça tem um raio desenhado, igual ao símbolo antigo. Ver com o proprietário.
export const SHOW_SMOKE: boolean = true;
