import React from 'react';
import { appendUtmParams, LOGIN_URL, TRIAL_CHECKOUT_URL } from '../utils/utm';
import { PRO, PRO_URL, SHOW_PRICES, STUDENT_URL } from '../config';
import { Contato } from './Contato';

const LINKS = PRO
  ? [['#recursos', 'Recursos'], ['#pay', 'Mensalidades'], ['#app', 'Academia'], ['#faq', 'Dúvidas'], [STUDENT_URL, 'Para alunos']]
  : [['#recursos', 'Recursos'], ['#app', 'O app'], ...(SHOW_PRICES ? [['#planos', 'Planos']] : []), ['#faq', 'Dúvidas'], [PRO_URL, 'Para profissionais']];

interface HeaderProps {
  search: string;
}

export function Header({ search }: HeaderProps) {
  const checkoutUrl = appendUtmParams(TRIAL_CHECKOUT_URL, search);

  return (
    <header className="menu">
      <div className="barra">
        <a className="marca" href="#topo" aria-label="YouFit, voltar ao topo">
          <img src="/images/youfit-logo-header.webp" alt="YouFit" width={162} height={28} />
        </a>
        <nav className="links" aria-label="Seções da página">
          {LINKS.map(([href, texto]) => (
            <a key={href} href={href}>
              {texto}
            </a>
          ))}
        </nav>
        <div className="acoes">
          <a className="entrar" href={LOGIN_URL}>
            Entrar
          </a>
          {PRO ? (
            <Contato texto="Contato" curto />
          ) : (
            <a className="botao" href={checkoutUrl}>
              Teste grátis
            </a>
          )}
        </div>
      </div>
      <a className="troca" href={PRO ? STUDENT_URL : PRO_URL}>
        {PRO ? 'Sou aluno' : 'Sou profissional'}
      </a>
    </header>
  );
}
