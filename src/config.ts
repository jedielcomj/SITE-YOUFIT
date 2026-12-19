// Única configuração do site: público da página, endereços, contato e chaves.

export const PRO = typeof location !== 'undefined' && location.pathname.startsWith('/profissionais');

export const APP_URL = 'https://youfit-indie.vercel.app/';
export const TERMS_URL = `${APP_URL}termos.html`;
export const PRIVACY_URL = `${APP_URL}privacidade.html`;
export const STUDENT_URL = '/aluno';
export const PRO_URL = '/profissionais';
// Endereço no ar, usado em og:url e og:image (o vite.config.ts coloca nas páginas).
export const SITE_URL = 'https://youfit-site.vercel.app';

// Contato: link completo do WhatsApp ("https://wa.me/55...") ou do Instagram. Vazio = "em breve".
// Só preencher com dado informado pelo proprietário.
// M135: o número vem da variável de ambiente VITE_WHATSAPP_NUMBER (só dígitos, com 55 e DDD), nunca do código.
const WHATSAPP_NUMBER = String((import.meta as any).env?.VITE_WHATSAPP_NUMBER ?? '').replace(/\D/g, '');
export const CONTACT_URL: string = WHATSAPP_NUMBER.length >= 10 ? `https://wa.me/${WHATSAPP_NUMBER}` : '';
export const INSTAGRAM_URL: string = '';
export const TIKTOK_URL: string = '';

// Foto do atleta no topo (recorte sem fundo, 622x1200). M136: do proprietário. Vazio = tela do app com moldura.
export const ATHLETE_SRC: string = '/imagens/youfit-atleta.webp';
export const ATHLETE_SRCSET: string = '/imagens/youfit-atleta-320.webp 320w, /imagens/youfit-atleta-460.webp 460w, /imagens/youfit-atleta.webp 622w';

// Blocos desligados até existir o que mostrar.
export const SHOW_PRICES: boolean = true; // planos do aluno (preços do servidor, B241). A comparação com Personal/nutricionista só aparece com PRICE_SOURCES preenchido
export const PRICE_SOURCES: { nome: string; url: string }[] = [];
export const SHOW_SLIDER: boolean = true; // antes/depois (Julia, do proprietário, M136)
export const SHOW_TESTIMONIALS: boolean = false; // M136: as fotos voltaram, mas nome e texto ainda não são do YouFit: ver docs/depoimentos-originais.md
// Página do profissional: seção de depoimentos do modelo original. Fotos do proprietário; nomes e textos vieram de outra marca
// (ver docs/promessas-a-conferir.md). DESLIGADA: depoimento de pessoa sobre outra marca não vai ao ar como se fosse do YouFit. Ligar só com depoimentos reais de alunos do YouFit; o código e as fotos ficam.
export const SHOW_TESTIMONIALS_PRO: boolean = false;
export const SHOW_CALCULATOR: boolean = true; // "quanto você perde" (página do profissional)
// O vídeo de fumaça tem um raio desenhado, igual ao símbolo antigo. Ver com o proprietário.
export const SHOW_SMOKE: boolean = true;
