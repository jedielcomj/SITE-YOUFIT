import React from 'react';
import {
  appendUtmParams,
  INSTAGRAM_URL,
  LOGIN_URL,
  TIKTOK_URL,
  TRIAL_CHECKOUT_URL,
  WHATSAPP_URL,
} from '../utils/utm';
import { IconInstagram, IconTikTok } from './Icons';

interface FooterProps {
  search: string;
}

export function Footer({ search }: FooterProps) {
  const checkoutUrl = appendUtmParams(TRIAL_CHECKOUT_URL, search);

  return (
    <footer className="rodape">
      <div className="conteudo">
        <div className="marca">
          <img
            src="/images/youfit-logo-full.webp"
            alt="YouFit - Tecnologia, Treino e Bem-Estar"
            width={206}
            height={52}
            loading="lazy"
          />
          <p>
            Treinos, dietas, gestão de alunos, cobrança automática e controle financeiro em um só
            lugar.
          </p>
          {(INSTAGRAM_URL || TIKTOK_URL) && (
            <div className="redes">
              {INSTAGRAM_URL && (
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram da YouFit">
                  <IconInstagram />
                </a>
              )}
              {TIKTOK_URL && (
                <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" aria-label="TikTok da YouFit">
                  <IconTikTok />
                </a>
              )}
            </div>
          )}
        </div>

        <nav className="coluna" aria-label="Menu do rodapé">
          <span className="titulo">Menu</span>
          <a href="#recursos">Recursos</a>
          <a href="#app">O app</a>
          <a href="#planos">Planos</a>
          <a href="#faq">Dúvidas</a>
        </nav>

        <div className="coluna">
          <span className="titulo">Acesso</span>
          <a href={LOGIN_URL}>Entrar na plataforma</a>
          <a href={checkoutUrl}>Testar grátis por 10 dias</a>
        </div>

        <div className="coluna">
          <span className="titulo">Fale conosco</span>
          {WHATSAPP_URL ? (
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          ) : (
            <span>WhatsApp em breve</span>
          )}
        </div>
      </div>

      <div className="base">
        <span>© 2026 YouFit. Todos os direitos reservados.</span>
      </div>
    </footer>
  );
}
