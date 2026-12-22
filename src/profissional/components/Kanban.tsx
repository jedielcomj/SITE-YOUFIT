import React from 'react';
import { EmBreve } from './EmBreve';
import { BrowserLockIcon, IconArrowRight, IconCheck } from './Icons';

const KANBAN_BULLETS = [
  'Etapas do seu jeito: anamnese, plano em criação, plano criado, ajustes e feedback',
  'Ícones no card mostram o que já foi entregue: anamnese, fotos, dieta, treino e cardio',
  'Chat e WhatsApp direto do card, sem procurar o contato',
  'Um funil para cada produto ou mentoria que você vende',
];

export function Kanban() {
  return (
    <section className="kanban" id="kanban">
      <div className="conteudo">
        <div className="cena">
          <div className="computador">
            <div className="janela">
              <div className="topo" aria-hidden="true">
                <span className="bolas">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="endereco">
                  <BrowserLockIcon />
                  exemplo ilustrativo
                </span>
              </div>
              <img
                className="filme"
                src="/imagens/app/kanban-desktop.svg"
                width={1280}
                height={788}
                loading="lazy"
                decoding="async"
                alt="Exemplo ilustrativo de quadro Kanban com alunos em etapas, da anamnese aos ajustes do plano"
              />
            </div>
          </div>

          <div className="celular">
            <div className="quadro">
              <img
                className="filme"
                src="/imagens/app/kanban-celular.svg"
                width={960}
                height={492}
                loading="lazy"
                decoding="async"
                alt="Exemplo ilustrativo de cards de alunos nas etapas do Kanban"
              />
            </div>
          </div>
        </div>

        <div className="texto">
          <span className="selo">Kanban de alunos</span>
          <h2>
            Veja em que etapa cada aluno vai estar
            <EmBreve />
          </h2>
          <p>
            Cada aluno vai virar um card no quadro, da anamnese à entrega do plano. Você vai arrastar
            de uma etapa para a outra e saber na hora quem está esperando por você, sem planilha e sem
            lista no bloco de notas.
          </p>
          <ul>
            {KANBAN_BULLETS.map((item) => (
              <li key={item}>
                <span className="marca">
                  <IconCheck />
                </span>
                <span>
                  {item}
                  <EmBreve />
                </span>
              </li>
            ))}
          </ul>
          <a className="link" href="#planos">
            Ver os planos
            <IconArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
}
