import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { IconPlus } from './Icons';
import { PRO } from '../config';

interface FaqItem {
  pergunta: string;
  resposta: string;
}

const QUESTIONS: FaqItem[] = PRO
  ? [
      { pergunta: 'Quanto custa?', resposta: 'Fale com a gente e conte quantos alunos você atende.' },
      { pergunta: 'Como começa?', resposta: 'Você fala com a gente, preparamos o seu app e os seus alunos treinam pelo celular.' },
      { pergunta: 'Meu aluno precisa baixar na loja?', resposta: 'Não. Ele instala pelo navegador.' },
      { pergunta: 'Posso usar na minha academia?', resposta: 'Sim: treino montado por IA ou pelo Personal responsável, com troca de exercício, semana de treinos e evolução no celular do aluno. Fale com a gente sobre a sua academia.' },
      { pergunta: 'Serve para uma equipe com vários Personals?', resposta: 'Hoje o app trabalha com um Personal responsável.' },
    ]
  : [
      { pergunta: 'Preciso baixar na loja?', resposta: 'Não. Você instala pelo navegador do celular.' },
      { pergunta: 'Como começa?', resposta: 'Crie sua conta e responda o formulário, receba o seu treino, abra o app e treine.' },
      { pergunta: 'O que acontece depois dos 14 dias?', resposta: 'Você escolhe um plano para continuar. Seu treino fica guardado até você assinar.' },
      { pergunta: 'A IA substitui um profissional?', resposta: 'Não. Se sentir dor ou tiver uma condição de saúde, procure um médico ou um profissional de Educação Física.' },
      { pergunta: 'Qual é a diferença do PRO?', resposta: 'O PRO inclui a foto da refeição com estimativa.' },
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
                <span>{item.pergunta}</span>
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
