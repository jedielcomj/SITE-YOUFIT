import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { EmBreve } from './EmBreve';
import { IconPlus } from './Icons';

interface FaqItem {
  pergunta: string;
  resposta: string;
  breve?: boolean;
}

const QUESTIONS: FaqItem[] = [
  {
    pergunta: 'A YouFit cobra taxa ou porcentagem sobre os meus alunos?',
    resposta:
      'Não. Você paga só a mensalidade do seu plano, sem taxa por aluno e sem ficar com uma parte do que você fatura. Hoje você registra os pagamentos dos seus alunos no painel e a YouFit não fica com nada. O recebimento pelo YouFit Pay está chegando e, quando existir, terá as taxas de processamento informadas antes de você ligar.',
  },
  {
    pergunta: 'Como faço para trazer meus alunos para a YouFit?',
    resposta:
      'Hoje você sobe a planilha dos seus alunos no painel e envia a cada um o link de convite. A migração feita pela nossa equipe, para você não precisar fazer nada, está chegando.',
    breve: true,
  },
  {
    pergunta: 'Dá para colocar minha equipe na mesma conta?',
    resposta:
      'Ainda não. Colaboradores trabalhando na mesma conta, sem dividir login, estão nos planos para depois.',
    breve: true,
  },
  {
    pergunta: 'O que é o YouFit?',
    resposta:
      'O YouFit é a plataforma de gestão de consultoria fitness para você organizar seus alunos. Prescrição de treinos, acompanhamento de alunos e controle de mensalidades, tudo em um lugar só. Dieta, cobrança automática e recebimento pelo app estão chegando.',
  },
  {
    pergunta: 'O que é o app com marca própria?',
    resposta:
      'É um app com o seu nome e a sua logo para os seus alunos, nas lojas de aplicativos (App Store e Google Play). Ainda não existe: hoje o aluno instala o YouFit pelo navegador do celular, sem loja. Se tiver interesse, fale com a gente.',
    breve: true,
  },
  {
    pergunta: 'É difícil de configurar?',
    resposta:
      'Não. O YouFit foi construído para ser simples: você consegue ter sua operação rodando em poucas horas. Se precisar de ajuda, fale com a gente.',
  },
  {
    pergunta: 'Meus dados e os dos meus clientes estão seguros?',
    resposta:
      'Os termos de uso e a política de privacidade do YouFit estão publicados e dizem quais dados são guardados e para quê. Leia antes de começar.',
  },
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number>(-1);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section className="faq" id="faq">
      <div className="cabecalho">
        <span className="selo">Dúvidas</span>
        <h2>
          Perguntas <span className="realce">frequentes</span>
        </h2>
        <p>Tudo que você precisa saber antes de começar.</p>
      </div>

      <ul className="lista">
        {QUESTIONS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <li key={item.pergunta} className={`cartao${isOpen ? ' aberto' : ''}`}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggle(idx)}
              >
                <span>
                  {item.pergunta}
                  {item.breve && <EmBreve />}
                </span>
                <IconPlus />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.p
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    style={{ overflow: 'hidden' }}
                  >
                    {item.resposta}
                  </motion.p>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
