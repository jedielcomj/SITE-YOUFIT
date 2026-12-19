import React from 'react';
import { IconCheck, YouFitMark } from './Icons';
import { ZapLink } from './ZapLink';

// Final da página do profissional: o do site atual (decisão do proprietário, 19/12/2026), no lugar do final do modelo antigo.
const GUARANTEES = ['Alunos num painel só', 'Sem loja para o aluno', 'Contato direto com a gente'];

export function Final() {
  return (
    <section className="final" id="final">
      <div className="caixa">
        <span className="brilho" aria-hidden="true" />
        <span className="marca" aria-hidden="true">
          <YouFitMark />
        </span>
        <span className="selo">Bora?</span>
        <h2>
          Deixe seus alunos <span className="realce">num painel só</span>
        </h2>
        <p>Conte quantos alunos você atende. Se for uma academia, fale sobre ela com a gente.</p>
        <div className="acoes">
          <ZapLink classe="botao" />
          <ZapLink texto="Falar sobre a minha academia" />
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
