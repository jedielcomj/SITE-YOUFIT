import React, { useState } from 'react';
import { appendUtmParams } from '../utils/utm';
import { IconCheck } from './Icons';
import { APP_URL, PRICE_SOURCES } from '../config';

interface PlanosProps {
  search: string;
}

interface PlanItem {
  chave: string;
  nome: string;
  destaque?: boolean;
  resumo: string;
  precos: Record<Periodo, string>;
  titulo: string;
  itens: string[];
}

type Periodo = 'mes' | 'trimestre' | 'ano';
// Espelha SELF_SERVE_SELLABLE_CYCLES do servidor (billingPlan.ts): hoje só o mensal é vendido.
// Trimestre e ano têm preço no servidor (B241), mas ficam escondidos até serem ligados lá. Ligar = acrescentar o ciclo aqui.
const PERIODOS_TODOS: { id: Periodo; nome: string; unidade: string }[] = [
  { id: 'mes', nome: 'Mês', unidade: '/mês' },
  { id: 'trimestre', nome: 'Trimestre', unidade: '/trimestre' },
  { id: 'ano', nome: 'Ano', unidade: '/ano' },
];
const PERIODOS_A_VENDA: Periodo[] = ['mes'];
const PERIODOS = PERIODOS_TODOS.filter((p) => PERIODOS_A_VENDA.includes(p.id));

const PLANS: PlanItem[] = [
  {
    chave: 's',
    nome: 'Básico',
    resumo: 'Treino montado por IA para quem treina por conta própria.',
    precos: { mes: '14,99', trimestre: '39,90', ano: '163,90' },
    titulo: 'Incluso',
    itens: [
      'Treino montado por IA',
      'Vídeos de execução',
      'Troca de exercício',
      'Descanso e registro de carga',
      'Semana de treinos e evolução',
    ],
  },
  {
    chave: 'p',
    nome: 'PRO',
    destaque: true,
    resumo: 'Para quem também quer acompanhar a alimentação.',
    precos: { mes: '19,99', trimestre: '54,90', ano: '218,90' },
    titulo: 'Tudo do Básico, mais',
    itens: ['Foto da refeição com estimativa (não substitui nutricionista)'],
  },
];

const COMPARACAO = [
  'Personal presencial: em geral, de R$ 300 a R$ 1.000 por mês',
  'Acompanhamento com nutricionista: em geral, de R$ 200 a R$ 500 por mês',
  'YouFit Básico: a partir de R$ 14,99 por mês; PRO, com refeição por foto: R$ 19,99 no plano mensal',
];

export function Planos({ search }: PlanosProps) {
  const [periodo, setPeriodo] = useState<Periodo>('mes');
  const atual = PERIODOS.find((p) => p.id === periodo)!;

  return (
    <section className="planos" id="planos">
      <div className="cabecalho">
        <span className="selo">Planos</span>
        <h2>
          Escolha o plano perfeito <span className="realce">para você</span>
        </h2>
        <p>Teste 14 dias grátis antes de escolher.</p>
      </div>

      {PERIODOS.length > 1 && (
      <div className="periodo">
        {PERIODOS.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`opcao${periodo === p.id ? ' ativo' : ''}`}
            aria-pressed={periodo === p.id}
            onClick={() => setPeriodo(p.id)}
          >
            {p.nome}
          </button>
        ))}
      </div>
      )}

      <div className="lista">
        {PLANS.map((plan) => {
          const checkoutHref = appendUtmParams(APP_URL, search);
          return (
            <article
              key={plan.chave}
              className={`plano cartao${plan.destaque ? ' destaque' : ''}`}
            >
              {plan.destaque && <span className="popular">Mais popular</span>}
              <h3>{plan.nome}</h3>
              <p className="resumo">{plan.resumo}</p>

              <div className="preco">
                <div className="valor">
                  <span className="moeda">R$</span>
                  <strong>{plan.precos[periodo]}</strong>
                  <span className="mes">{atual.unidade}</span>
                </div>
              </div>

              <a className={`botao${plan.destaque ? '' : ' vidro'}`} href={checkoutHref}>
                Testar 14 dias grátis
              </a>

              <span className="titulo">{plan.titulo}</span>
              <ul>
                {plan.itens.map((item) => (
                  <li key={item}>
                    <IconCheck />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
      {PRICE_SOURCES.length > 0 && (
        <div className="cabecalho">
          <h2>Quanto custa cuidar do seu treino?</h2>
          {COMPARACAO.map((linha) => (
            <p key={linha}>{linha}</p>
          ))}
          <p>
            São serviços diferentes. O YouFit é um aplicativo e não substitui o personal trainer nem o
            nutricionista, que oferecem atendimento individual.
          </p>
          <p>
            Faixas de mercado consultadas em dezembro de 2026. Os valores variam por cidade e por
            profissional.{' '}
            {PRICE_SOURCES.map((f) => (
              <a key={f.url} href={f.url}>
                {f.nome}{' '}
              </a>
            ))}
          </p>
        </div>
      )}
    </section>
  );
}
