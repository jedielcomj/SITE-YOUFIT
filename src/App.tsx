import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Apps } from './components/Apps';
import { Cartas } from './components/Cartas';
import { Confianca } from './components/Confianca';
import { Depoimentos } from './components/Depoimentos';
import { Faq } from './components/Faq';
import { Final } from './components/Final';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Kanban } from './components/Kanban';
import { Pay } from './components/Pay';
import { Perdas } from './components/Perdas';
import { Planos } from './components/Planos';
import { Whats } from './components/Whats';
import { Porta } from './components/Porta';
import { PRO, PRO_URL, SHOW_CALCULATOR, SHOW_PRICES, SHOW_TESTIMONIALS } from './config';
import { ehEntrada, guardarPublico, lerPublico, type Publico } from './utils/publico';

export default function App() {
  const [search, setSearch] = useState('');
  // Só em "/": a escolha lembrada na sessão pula a tela. "/aluno" e "/profissionais" entram direto.
  const [escolha, setEscolha] = useState<Publico | null>(() =>
    typeof window !== 'undefined' && ehEntrada(window.location.pathname) ? lerPublico() : 'aluno',
  );
  const mostrarPorta = typeof window !== 'undefined' && ehEntrada(window.location.pathname) && escolha === null;

  useEffect(() => {
    setSearch(window.location.search);
    // Entrada direta também vale como escolha, para a troca no topo e a volta ao "/".
    if (!ehEntrada(window.location.pathname)) guardarPublico(PRO ? 'profissional' : 'aluno');
  }, []);

  useEffect(() => {
    if (escolha === 'profissional' && ehEntrada(window.location.pathname)) {
      window.location.replace(`${PRO_URL}${window.location.search}`);
    }
  }, [escolha]);

  if (mostrarPorta) {
    return (
      <MotionConfig reducedMotion="user">
        <main className="pagina">
          <Porta
            onEscolher={(p) => {
              guardarPublico(p);
              setEscolha(p);
              window.scrollTo(0, 0);
            }}
          />
        </main>
      </MotionConfig>
    );
  }
  if (escolha === 'profissional' && !PRO) return null;

  // "/" é do aluno avulso; "/profissionais" é do Personal e da academia.
  return (
    <MotionConfig reducedMotion="user">
      <div className="pagina">
        <Header search={search} />
        <main>
          <Hero search={search} />
          <Confianca />
          <Apps />
          {!PRO && <Cartas />}
          {PRO && <Pay />}
          {PRO && <Kanban />}
          {PRO && <Whats />}
          {PRO && <Cartas />}
          {PRO && SHOW_CALCULATOR && <Perdas />}
          {SHOW_TESTIMONIALS && <Depoimentos search={search} />}
          {!PRO && SHOW_PRICES && <Planos search={search} />}
          <Faq />
          <Final search={search} />
        </main>
        <Footer search={search} />
      </div>
    </MotionConfig>
  );
}
