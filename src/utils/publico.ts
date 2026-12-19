// Escolha "aluno" ou "profissional": lembrada só nesta aba (sessionStorage), sem cookie e sem rastreio.
export type Publico = 'aluno' | 'profissional';

const CHAVE = 'youfit-publico';

export function lerPublico(): Publico | null {
  try {
    const v = window.sessionStorage.getItem(CHAVE);
    return v === 'aluno' || v === 'profissional' ? v : null;
  } catch {
    return null;
  }
}

export function guardarPublico(p: Publico): void {
  try {
    window.sessionStorage.setItem(CHAVE, p);
  } catch {
    // navegador sem armazenamento: a escolha só vale para esta tela
  }
}

// "/" mostra a escolha; "/aluno" e "/profissionais" entram direto (para anúncios).
export function ehEntrada(pathname: string): boolean {
  return pathname === '/' || pathname === '/index.html';
}
