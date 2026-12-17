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
import { PRO, SHOW_CALCULATOR, SHOW_PRICES, SHOW_TESTIMONIALS } from './config';

export default function App() {
  const [search, setSearch] = useState('');

  useEffect(() => {
    setSearch(window.location.search);
  }, []);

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
