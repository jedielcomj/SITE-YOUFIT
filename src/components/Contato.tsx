import React from 'react';
import { CONTACT_URL } from '../config';

// Botão de contato. Sem link em config.ts, fica apagado com o aviso "em breve".
export function Contato({ texto = 'Falar com a gente', classe = 'botao', curto = false }: { texto?: string; classe?: string; curto?: boolean }) {
  return CONTACT_URL ? (
    <a className={classe} href={CONTACT_URL} target="_blank" rel="noopener noreferrer">
      {texto}
    </a>
  ) : (
    <span className={`${classe} sem-contato`} title="Canal de contato em breve">
      {texto}
      {!curto && ' (em breve)'}
    </span>
  );
}
