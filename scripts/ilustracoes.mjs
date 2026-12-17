// Gera as telas ilustrativas do app (dados fictícios). Uso: node scripts/ilustracoes.mjs
import { writeFileSync } from 'node:fs';

const out = new URL('../public/imagens/app/', import.meta.url);
const R = '#ff1a1a', C = '#161616', L = '#2a2a2a', W = '#f5f5f7', G = '#a1a1aa', OK = '#16a34a';
const rect = (x, y, w, h, f = C, r = 24, s = L) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="2"/>`;
const txt = (x, y, t, size = 28, f = W, weight = 700, anchor = 'start') => `<text x="${x}" y="${y}" font-size="${size}" fill="${f}" font-weight="${weight}" text-anchor="${anchor}">${t}</text>`;
const nota = (x, y, size = 20) => txt(x, y, 'Imagem ilustrativa com dados fictícios', size, G, 400, 'middle');
const svg = (w, h, body, css = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="'Segoe UI', Roboto, Helvetica, Arial, sans-serif">${css ? `<style>${css}@media (prefers-reduced-motion: reduce){*{animation:none!important}}</style>` : ''}${body}</svg>`;
const save = (n, ...a) => writeFileSync(new URL(n + '.svg', out), svg(...a));
const tela = (n, titulo, sub, body, css) => save(n, 560, 1235,
  `<rect width="560" height="1235" fill="#050505"/>${txt(40, 130, titulo, 46, W, 800)}${txt(40, 172, sub, 25, G, 400)}${body}${nota(280, 1200)}`, css);
const botao = (y, t) => rect(40, y, 480, 96, R, 28, R) + txt(280, y + 60, t, 32, '#fff', 800, 'middle');
const linha = (y, a, b, extra = '') => rect(40, y, 480, 120) + txt(70, y + 52, a, 30) + txt(70, y + 92, b, 24, G, 400) + extra;

const semana = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'].map((d, i) => {
  const x = 40 + i * 70;
  return rect(x, 225, 60, 100, C, 14, i === 3 ? R : L) + txt(x + 30, 262, d, 22, G, 400, 'middle') +
    txt(x + 30, 305, ['✓', '✓', '–', 'A', 'B', '–', '–'][i], 28, i < 2 ? OK : W, 800, 'middle');
}).join('');
tela('hoje', 'Treino de Hoje', 'Ofensiva: 2 dias', semana + txt(40, 405, 'Treino A', 44, W, 800) +
  linha(440, 'Supino reto', '3 séries de 10') + linha(580, 'Remada baixa', '3 séries de 10') +
  linha(720, 'Desenvolvimento', '3 séries de 10') + botao(1040, 'Iniciar'));

tela('lista', 'Treino A', '4 exercícios', ['Supino reto', 'Remada baixa', 'Desenvolvimento', 'Tríceps na polia']
  .map((e, i) => linha(220 + i * 145, e, '3 séries de 10 · ver vídeo', `<circle cx="470" cy="${280 + i * 145}" r="26" fill="none" stroke="${R}" stroke-width="3"/><path d="M462 ${268 + i * 145}l20 12-20 12z" fill="${W}"/>`)).join('') +
  botao(1040, 'Iniciar'));

tela('serie', 'Supino reto', 'exercício 1 de 4',
  [0, 1, 2].map((i) => `<circle cx="${190 + i * 90}" cy="300" r="36" fill="${i ? '#111' : OK}" stroke="${i ? '#3a3a3a' : OK}" stroke-width="3"/>` + txt(190 + i * 90, 312, i ? i + 1 : '✓', 32, W, 800, 'middle')).join('') +
  rect(40, 390, 480, 220) + txt(170, 500, '10', 76, W, 800, 'middle') + txt(170, 560, 'repetições', 24, G, 400, 'middle') +
  txt(390, 500, '40 kg', 76, W, 800, 'middle') + txt(390, 560, 'Carga', 24, G, 400, 'middle') +
  rect(40, 650, 480, 120) + txt(70, 700, 'Descanso', 26, G, 400) + txt(70, 748, '60 s', 40, W, 800) + txt(490, 722, '+15 s · Pular', 24, G, 600, 'end') +
  botao(1040, '✓ Realizado'));

tela('refeicao', 'Foto da refeição', 'só no plano PRO',
  rect(40, 220, 480, 400) + `<circle cx="280" cy="420" r="160" fill="#26262b" stroke="#4a4a52" stroke-width="10"/><path d="M280 420V275A145 145 0 0 1 406 492Z" fill="#d9a441"/><path d="M280 420L406 492A145 145 0 0 1 160 501Z" fill="#8a5a34"/><path d="M280 420L160 501A145 145 0 0 1 280 275Z" fill="#3f8f4e"/>` +
  rect(40, 660, 480, 200) + txt(70, 715, 'Estimativa da refeição', 26, G, 400) + txt(70, 780, 'cerca de 520 kcal', 46, W, 800) + txt(70, 828, 'Proteína 32 g · Carboidrato 58 g', 24, G, 400) +
  txt(280, 930, 'Uma estimativa. Não substitui nutricionista.', 23, G, 400, 'middle') + botao(1040, 'Registrar'));

tela('troca', 'Trocar exercício', 'Aparelho ocupado?',
  linha(230, 'Supino reto', 'no seu treino de hoje') + txt(280, 420, '↓', 60, R, 800, 'middle') +
  rect(40, 460, 480, 120, C, 24, R) + txt(70, 512, 'Supino com halteres', 30) + txt(70, 552, 'exercício parecido', 24, G, 400) +
  linha(610, 'Supino na máquina', 'exercício parecido') + botao(1040, 'Trocar'));

const supino = `<path d="M18 128H222" stroke="${L}" stroke-width="2"/><path d="M40 98h112v9H40zM54 107h8v21h-8zM132 107h8v21h-8z" fill="#45454d"/><path d="M146 91L178 76L188 124H202" fill="none" stroke="${G}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><circle cx="56" cy="86" r="11" fill="#d4d4d8"/><path d="M70 80C84 74 100 76 114 82L150 86C158 88 158 98 148 98H74C66 98 64 84 70 80Z" fill="#d4d4d8"/><g class="barra"><path d="M52 56L136 32" stroke="${W}" stroke-width="4" stroke-linecap="round"/><g fill="#2f2f36" stroke="${R}" stroke-width="3"><ellipse cx="57" cy="54.5" rx="7" ry="19" transform="rotate(-16 57 54.5)"/><ellipse cx="131" cy="33.5" rx="7" ry="19" transform="rotate(-16 131 33.5)"/></g><path d="M86 86L97 66L94 45" fill="none" stroke="#e4e4e7" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><circle cx="94" cy="44" r="6.5" fill="#e4e4e7"/></g>`;
tela('video', 'Supino reto', 'vídeo de execução',
  rect(20, 230, 520, 340) + `<g transform="translate(40 250) scale(2)">${supino}</g><circle cx="472" cy="290" r="34" fill="#000" fill-opacity=".7" stroke="#fff" stroke-width="3"/><path d="M462 274l26 16-26 16z" fill="#fff"/><path d="M50 540H510" stroke="#3a3a3a" stroke-width="7" stroke-linecap="round"/><path class="tempo" d="M50 540H510" stroke="${R}" stroke-width="7" stroke-linecap="round" pathLength="1"/>` +
  linha(620, 'Como fazer', 'Veja o movimento antes da série') + botao(1040, 'Voltar ao treino'),
  '.barra{animation:sobe 2.4s ease-in-out infinite}@keyframes sobe{50%{transform:translateY(7px)}}.tempo{stroke-dasharray:1;animation:tempo 7.2s linear infinite}@keyframes tempo{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}');

const grafico = (x, y, w, h) => {
  const v = [0.5, 0.38, 0.62, 0.46, 0.58, 0.44];
  return `<g stroke="${L}" stroke-width="2"><path d="M${x} ${y}h${w}M${x} ${y + h / 2}h${w}M${x} ${y + h}h${w}"/></g><path class="curva" pathLength="1" fill="none" stroke="${R}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" d="M${v.map((p, i) => `${x + (w * i) / 5} ${y + h * p}`).join('L')}"/>`;
};
tela('evolucao', 'Evolução', 'peso e medidas',
  rect(40, 220, 480, 440) + txt(70, 275, 'Cintura (cm)', 28) + grafico(70, 320, 420, 260) + txt(70, 630, 'Semana 1', 22, G, 400) + txt(490, 630, 'Semana 6', 22, G, 400, 'end') +
  linha(700, 'Peso', 'registrado por você') + linha(840, 'Medidas', 'registradas por você'),
  '.curva{stroke-dasharray:1;animation:desenha 5s ease-out infinite}@keyframes desenha{from{stroke-dashoffset:1}40%,to{stroke-dashoffset:0}}');

// Painel do Personal
const LINHAS = [['Aluno 1', 'Mensalidade vencida', 'Ver cobrança', R], ['Aluno 2', 'Vence em 3 dias', 'Ver cobrança', '#fbbf24'],
  ['Aluno 3', 'Sem treinar há 9 dias', 'Chamar no WhatsApp', G], ['Aluno 4', 'Cadastro esperando sua aprovação', 'Aprovar', W]];
const pulsa = '.p{animation:pulsa 8s ease-in-out infinite;transform-box:fill-box;transform-origin:center}.p1{animation-delay:2s}.p2{animation-delay:4s}.p3{animation-delay:6s}@keyframes pulsa{0%,25%,100%{transform:none}6%,18%{transform:translateX(12px)}}';
const itens = (x, y, w, h, gap, size, lista = LINHAS) => lista.map(([n, m, a, cor], i) => {
  const t = y + i * (h + gap);
  return `<g class="p p${i}">${rect(x, t, w, h, C, 14)}<rect x="${x}" y="${t + 10}" width="7" height="${h - 20}" fill="${cor}"/>${txt(x + size, t + h * 0.42, n, size)}${txt(x + size, t + h * 0.78, m, size * 0.82, G, 400)}${txt(x + w - size, t + h * 0.6, a, size * 0.85, W, 700, 'end')}</g>`;
}).join('');
const contador = (x, y, w, h, rot, n) => rect(x, y, w, h, C, 16) + txt(x + 24, y + h * 0.38, rot, h * 0.18, G, 400) + txt(x + 24, y + h * 0.82, n, h * 0.4, W, 800);

tela('painel-celular', 'Painel', 'Personal', contador(40, 210, 230, 150, 'Alunos Ativos', '12') + contador(290, 210, 230, 150, 'Inadimplentes', '1') +
  txt(40, 430, 'Precisam de você', 32) + itens(40, 460, 480, 130, 18, 24), pulsa);
save('painel-desktop', 1600, 1000, `<rect width="1600" height="1000" fill="#050505"/>` + txt(80, 100, 'Painel do Personal', 48, W, 800) +
  contador(80, 140, 710, 160, 'Alunos Ativos', '12') + contador(810, 140, 710, 160, 'Inadimplentes', '1') + txt(80, 370, 'Mensalidades', 36) +
  itens(80, 400, 1440, 130, 20, 32, [LINHAS[0], LINHAS[1], ['Aluno 5', 'Mensalidade em dia', 'Ver aluno', OK]]) + nota(800, 960, 24), pulsa);
save('atencao-desktop', 1280, 788, `<rect width="1280" height="788" fill="#050505"/>` + txt(60, 85, 'Precisam de você', 44, W, 800) + itens(60, 125, 1160, 130, 20, 32) + nota(640, 760, 22), pulsa);
save('atencao-celular', 960, 491, `<rect width="960" height="491" fill="#050505"/>` + itens(24, 16, 912, 100, 13, 30) + nota(480, 480, 18), pulsa);
