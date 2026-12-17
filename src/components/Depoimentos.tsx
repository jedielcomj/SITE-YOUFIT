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

// Só depoimentos reais e autorizados. Ligar em config.ts (SHOW_TESTIMONIALS).
const TESTIMONIALS: Testimonial[] = [];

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
          Testar grátis por 10 dias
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
