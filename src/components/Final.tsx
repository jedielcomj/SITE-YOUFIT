import React from 'react';
import { appendUtmParams, TRIAL_CHECKOUT_URL } from '../utils/utm';
import { PRO, PRO_URL } from '../config';
import { Contato } from './Contato';
import { IconCheck, YouFitMark } from './Icons';

interface FinalProps {
  search: string;
}

const GUARANTEES = PRO
  ? ['Alunos num painel só', 'Sem loja para o aluno', 'Contato direto com a gente']
  : ['14 dias grátis', 'Sem loja de aplicativos', 'Treino guardado'];

export function Final({ search }: FinalProps) {
  const checkoutUrl = appendUtmParams(TRIAL_CHECKOUT_URL, search);

  return (
    <section className="final" id="final">
      <div className="caixa">
        <span className="brilho" aria-hidden="true" />
        <span className="marca" aria-hidden="true">
          <YouFitMark />
        </span>
        <span className="selo">Bora?</span>
        <h2>
          {PRO ? 'Deixe seus alunos ' : 'Seu próximo treino '}
          <span className="realce">{PRO ? 'num painel só' : 'no seu celular'}</span>
        </h2>
        <p>
          {PRO
            ? 'Conte quantos alunos você atende. Se for uma academia, fale sobre ela com a gente.'
            : 'Teste 14 dias grátis. Seu cadastro pode passar por aprovação antes do primeiro acesso.'}
        </p>
        <div className="acoes">
          {PRO ? (
            <>
              <Contato />
              <Contato texto="Falar sobre a minha academia" classe="botao vidro" />
            </>
          ) : (
            <>
              <a className="botao" href={checkoutUrl}>
                Testar 14 dias grátis
              </a>
              <a className="botao vidro" href={PRO_URL}>
                Sou Personal ou academia
              </a>
            </>
          )}
        </div>
        <ul className="garantias">
          {GUARANTEES.map((g) => (
            <li key={g}>
              <IconCheck />
              <span>{g}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
