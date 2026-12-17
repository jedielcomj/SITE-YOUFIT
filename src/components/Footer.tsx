import React from 'react';
import { appendUtmParams, LOGIN_URL, TRIAL_CHECKOUT_URL } from '../utils/utm';
import {
  CONTACT_URL, INSTAGRAM_URL, PRIVACY_URL, PRO, PRO_URL, SHOW_PRICES, STUDENT_URL, TERMS_URL, TIKTOK_URL,
} from '../config';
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
            {PRO ? 'YouFit para Personals e academias.' : 'Seu treino organizado, direto no celular.'}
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
          <a href="#app">{PRO ? 'Academia' : 'O app'}</a>
          {!PRO && SHOW_PRICES && <a href="#planos">Planos</a>}
          <a href="#faq">Dúvidas</a>
          <a href={PRO ? STUDENT_URL : PRO_URL}>
            {PRO ? 'Quer treinar? Veja o YouFit para alunos' : 'É profissional? Conheça o YouFit para Personals e academias'}
          </a>
        </nav>

        <div className="coluna">
          <span className="titulo">Acesso</span>
          <a href={LOGIN_URL}>Entrar</a>
          {!PRO && <a href={checkoutUrl}>Testar 14 dias grátis</a>}
          <a href={TERMS_URL}>Termos de uso</a>
          <a href={PRIVACY_URL}>Privacidade</a>
        </div>

        <div className="coluna">
          <span className="titulo">Fale conosco</span>
          {CONTACT_URL ? (
            <a href={CONTACT_URL} target="_blank" rel="noopener noreferrer">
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
