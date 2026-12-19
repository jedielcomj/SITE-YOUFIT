import React from 'react';
import { INSTAGRAM_URL, PRIVACY_URL, STUDENT_URL, TERMS_URL, TIKTOK_URL } from '../../config';
import { LOGIN_URL, WHATSAPP_URL } from '../utils/utm';
import { IconInstagram, IconTikTok } from './Icons';

// Rodapé do site atual, versão do profissional (decisão do proprietário, 19/12/2026).
export function Footer() {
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
          <p>YouFit para Personals e academias.</p>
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
          <a href="#app">Academia</a>
          <a href="#planos">Planos</a>
          <a href="#faq">Dúvidas</a>
          <a href={STUDENT_URL}>Quer treinar? Veja o YouFit para alunos</a>
        </nav>

        <div className="coluna">
          <span className="titulo">Acesso</span>
          <a href={LOGIN_URL}>Entrar</a>
          <a href={TERMS_URL}>Termos de uso</a>
          <a href={PRIVACY_URL}>Privacidade</a>
        </div>

        <div className="coluna">
          <span className="titulo">Fale conosco</span>
          {WHATSAPP_URL ? (
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              Falar com a gente
            </a>
          ) : (
            <span>Canal de contato em breve.</span>
          )}
        </div>
      </div>

      <div className="base">
        <span>© 2026 YouFit. Todos os direitos reservados.</span>
      </div>
    </footer>
  );
}
