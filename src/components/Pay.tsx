import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BrowserLockIcon, IconArrowRight, IconCheck, StatusSignalIcons, YouFitMark } from './Icons';

// Dados fictícios.
const PAYMENTS = [
  { nome: 'Aluno 1', situacao: 'Mensalidade vencida' },
  { nome: 'Aluno 2', situacao: 'Vence em 3 dias' },
  { nome: 'Aluno 5', situacao: 'Mensalidade em dia' },
];

const WHEN_LABELS = ['agora', 'há 1 min', 'há 3 min'];

const PAY_BULLETS = [
  'Quem está com a mensalidade vencida ou perto de vencer',
  'Quantos alunos estão ativos e quantos estão inadimplentes',
  'Vencimento e valor no cadastro de cada aluno',
];

export function Pay() {
  const [active, setActive] = useState({ id: 0, index: 0 });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let nextIdx = 1;
    let seq = 1;
    const timer = window.setInterval(() => {
      setActive({ id: seq++, index: nextIdx });
      nextIdx = (nextIdx + 1) % PAYMENTS.length;
    }, 2200);
    return () => window.clearInterval(timer);
  }, []);

  const current = PAYMENTS[active.index];

  return (
    <section className="pay" id="pay">
      <div className="conteudo">
        <div className="texto">
          <span className="selo">Mensalidades</span>
          <h2>Saiba quem está em dia sem abrir planilha</h2>
          <p>
            O painel reúne o vencimento e o valor de cada aluno e separa quem precisa de atenção.
          </p>
          <ul>
            {PAY_BULLETS.map((item) => (
              <li key={item}>
                <span className="marca">
                  <IconCheck />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a className="link" href="#final">
            Falar sobre o seu painel
            <IconArrowRight />
          </a>
        </div>

        <div className="cena">
          {/* Mobile mockup */}
          <div className="celular">
            <div className="avisos" aria-hidden="true">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: -36, scale: 0.35 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 28, scale: 0.94 }}
                  transition={{ duration: 0.52, ease: [0.2, 0.9, 0.3, 1.12] }}
                  className="aviso"
                >
                  <span className="app">
                    <YouFitMark />
                  </span>
                  <span className="corpo">
                    <span className="linha">
                      <b>YouFit</b>
                      <small>{WHEN_LABELS[0]}</small>
                    </span>
                    <strong>Precisa de você</strong>
                    <span className="msg">
                      {current.nome} · {current.situacao}
                    </span>
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="aparelho">
              <div className="tela">
                <div className="status" aria-hidden="true">
                  <b>9:41</b>
                  <span className="ilha" />
                  <StatusSignalIcons />
                </div>
                <img
                  src="/imagens/app/painel-celular.svg"
                  alt="Painel ilustrativo no celular com alunos ativos, inadimplentes e quem precisa de atenção"
                  width={900}
                  height={1981}
                  loading="lazy"
                  decoding="async"
                />
                <span className="barra" aria-hidden="true" />
              </div>
            </div>
          </div>

          {/* Desktop mockup */}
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
                  youfit-indie.vercel.app
                </span>
              </div>
              <img
                src="/imagens/app/painel-desktop.svg"
                alt="Painel ilustrativo no computador com a situação das mensalidades"
                width={1600}
                height={1000}
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="avisos" aria-hidden="true">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, x: 64, scale: 0.92 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 32, scale: 0.94 }}
                  transition={{ duration: 0.52, ease: [0.2, 0.9, 0.3, 1.12] }}
                  className="aviso"
                >
                  <span className="app">
                    <YouFitMark />
                  </span>
                  <span className="corpo">
                    <span className="linha">
                      <b>YouFit</b>
                      <small>{WHEN_LABELS[0]}</small>
                    </span>
                    <strong>Precisa de você</strong>
                    <span className="msg">
                      {current.nome} · {current.situacao}
                    </span>
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
