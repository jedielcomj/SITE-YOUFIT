import React, { useState } from 'react';
import { appendUtmParams, TRIAL_CHECKOUT_URL } from '../utils/utm';

interface DepoimentosProps {
  search: string;
}

interface Testimonial {
  nome: string;
  cargo: string;
  foto: string;
  texto: string;
}

// M136: as seis fotos são do proprietário; nome, cargo e texto ainda precisam ser do YouFit (os de antes eram de outra marca,
// ver docs/depoimentos-originais.md). Só ligar em config.ts (SHOW_TESTIMONIALS) com os três preenchidos.
const fotoDe = (arquivo: string): Testimonial => ({ nome: '', cargo: '', texto: '', foto: `/imagens/${arquivo}.webp` });
const TESTIMONIALS: Testimonial[] = [
  'cmsog8cedes5m1ru-depoimento-edu-silveira-rosto',
  'd65b5oha60aop3vw-depoimento-flavio-ffc',
  '6nhmsw83u6dr4agm-depoimento-diego-camaglio',
  '1a3re0cs15uorxyu-depoimento-jhow-cabral-corpo',
  '6cuq2frzhncnbbyt-depoimento-rafael-moura-corpo',
  'rqj4z201m6vivzui-depoimento-fernanda-alves',
].map(fotoDe);

const SECOND_ROW = [...TESTIMONIALS].reverse();
const ROWS = [
  [...TESTIMONIALS, ...TESTIMONIALS],
  [...SECOND_ROW, ...SECOND_ROW],
];

export function Depoimentos({ search }: DepoimentosProps) {
  const [paused, setPaused] = useState(false);
  const checkoutUrl = appendUtmParams(TRIAL_CHECKOUT_URL, search);

  return (
    <section className="depoimentos" id="resultados">
      <div className="texto">
        <span className="selo">Resultados reais</span>
        <h2>
          Quem usa a <span className="realce">YouFit</span> não volta para as planilhas
        </h2>
        <p>
          Mais alunos e mais tempo livre, sem viver no WhatsApp cobrando. Veja quem já fez a troca.
        </p>
        <a className="botao" href={checkoutUrl}>
          Testar 14 dias grátis
        </a>
      </div>

      <div
        className={`faixa${paused ? ' parado' : ''}`}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
        onTouchCancel={() => setPaused(false)}
      >
        {ROWS.map((row, rowIdx) => (
          <div key={rowIdx} className={`trilho ${rowIdx === 0 ? 'ida' : 'volta'}`}>
            {row.map((item, cardIdx) => {
              const isClone = cardIdx >= TESTIMONIALS.length;
              return (
                <div
                  key={`${rowIdx}-${cardIdx}`}
                  className="cartao"
                  aria-hidden={isClone ? 'true' : undefined}
                >
                  <p>{item.texto}</p>
                  <div className="autor">
                    <img
                      src={item.foto}
                      alt={isClone ? '' : item.nome}
                      width={52}
                      height={52}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="dados">
                      <strong>{item.nome}</strong>
                      <span>{item.cargo}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
