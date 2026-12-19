import React, { useEffect, useRef } from 'react';
import { useFumaca } from '../utils/fumaca';
import type { Publico } from '../utils/publico';

interface PortaProps {
  onEscolher: (p: Publico) => void;
}

// Tela de escolha, antes de qualquer seção. Mesmo fundo, fumaça e logo do topo do site.
export function Porta({ onEscolher }: PortaProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const visivel = useFumaca(videoRef);
  const primeiroRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    primeiroRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <section className={`hero porta${visivel ? ' comtela' : ''}`} aria-labelledby="porta-titulo">
      <div className="cena" aria-hidden="true">
        <span className="brilho" />
        <video ref={videoRef} className={`fumaca${visivel ? ' visivel' : ''}`} muted loop playsInline autoPlay preload="none" />
        <span className="veu" />
        <span className="base" />
        <span className="grao" />
      </div>

      <div className="topo">
        <img className="logo" src="/images/youfit-logo-full.webp" alt="YouFit" width={220} height={72} />
        <h1 id="porta-titulo">
          Você é aluno <span className="realce">ou profissional?</span>
        </h1>
        <p>Escolha o seu caminho. Você pode trocar quando quiser.</p>
        <div className="escolhas">
          <button ref={primeiroRef} type="button" className="botao grande" onClick={() => onEscolher('aluno')}>
            Sou aluno
          </button>
          <button type="button" className="botao grande vidro" onClick={() => onEscolher('profissional')}>
            Sou Personal ou academia
          </button>
        </div>
      </div>
    </section>
  );
}
