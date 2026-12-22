import React from 'react';
import { EmBreve } from './EmBreve';
import { ZapLink } from './ZapLink';
import { IconCheck } from './Icons';

interface PlanosProps {
  search: string;
}

interface PlanItem {
  chave: 'basico' | 'pro';
  nome: string;
  destaque?: boolean;
  resumo: string;
  titulo: string;
  itens: (string | { texto: string; breve: true })[];
}

// Dois planos: Básico e PRO, SEM preço na página (decisão do proprietário, 19/12/2026): cada um leva ao WhatsApp.
// Os itens são os do modelo original (Starter e Pro); o Elite saiu. Ver a lista de promessas a conferir com o app.
const PLANS: PlanItem[] = [
  {
    chave: 'basico',
    nome: 'Básico',
    resumo: 'Para quem está profissionalizando a operação agora.',
    titulo: 'Incluso',
    itens: [
      'Gestão de alunos e mensalidades',
      'Construtor de treinos, com vídeos próprios',
      { texto: 'Construtor de dietas', breve: true },
      'Lembretes automáticos',
      'Controle de pagamentos e vencimentos',
      { texto: 'Cobrança automática', breve: true },
      'Anamnese personalizada',
      { texto: 'Kanban estilo Trello', breve: true },
      'App YouFit para alunos, gratuito',
    ],
  },
  {
    chave: 'pro',
    nome: 'PRO',
    destaque: true,
    resumo: 'Para quem quer crescer com estratégia, não só com esforço.',
    titulo: 'Tudo do Básico, mais',
    itens: [
      { texto: 'Feedbacks personalizados', breve: true },
      { texto: 'Ranking de engajamento de alunos', breve: true },
      'Formulários personalizados',
      { texto: 'Cupons de desconto', breve: true },
      { texto: 'Afiliados da consultoria', breve: true },
      { texto: 'Integração com Google Agenda', breve: true },
      { texto: 'Trackeamento de links', breve: true },
    ],
  },
];

export function Planos({ search }: PlanosProps) {
  return (
    <section className="planos" id="planos">
      <div className="cabecalho">
        <span className="selo">Planos</span>
        <h2>
          Escolha o plano perfeito <span className="realce">para você</span>
        </h2>
        <p>Fale com a gente para conhecer os planos.</p>
      </div>

      <div className="lista">
        {PLANS.map((plan) => {
          return (
            <article
              key={plan.chave}
              className={`plano cartao${plan.destaque ? ' destaque' : ''}`}
            >
              {plan.destaque && <span className="popular">Mais popular</span>}
              <h3>{plan.nome}</h3>
              <p className="resumo">{plan.resumo}</p>

              <ZapLink classe={`botao${plan.destaque ? '' : ' vidro'}`} />

              <span className="titulo">{plan.titulo}</span>
              <ul>
                {plan.itens.map((item) => {
                  const texto = typeof item === 'string' ? item : item.texto;
                  return (
                    <li key={texto}>
                      <IconCheck />
                      <span>
                        {texto}
                        {typeof item !== 'string' && <EmBreve />}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
