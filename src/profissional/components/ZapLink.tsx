import React from 'react';
import { WHATSAPP_URL } from '../utils/utm';

// "Falar com a gente" no WhatsApp. Sem número em VITE_WHATSAPP_NUMBER, fica apagado com "em breve".
export function ZapLink({ texto = 'Falar com a gente', classe = 'botao vidro' }: { texto?: string; classe?: string }) {
  return WHATSAPP_URL ? (
    <a className={classe} href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
      {texto}
    </a>
  ) : (
    <span className={`${classe} sem-contato`} title="Canal de contato em breve">
      {texto} (em breve)
    </span>
  );
}
