import React, { useRef } from 'react';
import { useFumaca } from '../utils/fumaca';
import { appendUtmParams, TRIAL_CHECKOUT_URL } from '../utils/utm';
import { ATHLETE_SRC, ATHLETE_SRCSET, PRO, SHOW_PRICES } from '../config';
import { Contato } from './Contato';

interface HeroProps {
  search: string;
}

export function Hero({ search }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const videoVisible = useFumaca(videoRef);
  const checkoutUrl = appendUtmParams(TRIAL_CHECKOUT_URL, search);

  return (
    <section
      ref={sectionRef}
      className={`hero${videoVisible ? ' comtela' : ''}`}
      id="topo"
    >
      <div className="cena" aria-hidden="true">
        <span className="brilho" />
        <video
          ref={videoRef}
          className={`fumaca${videoVisible ? ' visivel' : ''}`}
          muted
          loop
          playsInline
          autoPlay
          preload="none"
          aria-hidden="true"
        />
        <span className="veu" />
        <span className="base" />
        <span className="grao" />
      </div>

      <div className="fundo" aria-hidden="true">
        <svg
          className="nome"
          viewBox="0 0 1800 689"
          width={1800}
          height={689}
          fill="#FFFFFF"
          aria-hidden="true"
        >
          <text
            x="635"
            y="50"
            textAnchor="middle"
            fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
            fontWeight="800"
            fontSize="56"
            letterSpacing="-0.02em"
          >
            YouFit
          </text>
          <text
            x="1352"
            y="174"
            textAnchor="middle"
            fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
            fontWeight="800"
            fontSize="56"
            letterSpacing="-0.02em"
          >
            YouFit
          </text>
          <text
            x="645"
            y="356"
            textAnchor="middle"
            fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
            fontWeight="800"
            fontSize="56"
            letterSpacing="-0.02em"
          >
            YouFit
          </text>
          <text
            x="1257"
            y="584"
            textAnchor="middle"
            fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
            fontWeight="800"
            fontSize="56"
            letterSpacing="-0.02em"
          >
            YouFit
          </text>
        </svg>
        {ATHLETE_SRC ? (
          <span className="atleta-caixa">
            <img className="atleta" src={ATHLETE_SRC} srcSet={ATHLETE_SRCSET} sizes="(max-width: 1000px) 244px, 35vh" alt="" width={622} height={1200} fetchPriority="high" />
            {/* cobre a frase minúscula e sem sentido que veio com o logo bordado no moletom */}
            <i className="tapa" aria-hidden="true" />
          </span>
        ) : PRO ? (
          <div className="janela">
            <div className="barrinha">
              <i />
              <i />
              <i />
              <span>youfit-indie.vercel.app</span>
            </div>
            <img src="/imagens/app/painel-desktop.svg" alt="" width={1600} height={1000} fetchPriority="high" />
          </div>
        ) : (
          <div className="moldura">
            <span className="camara" />
            <img src="/imagens/app/hoje.svg" alt="" width={560} height={1235} fetchPriority="high" />
          </div>
        )}
      </div>

      <div className="topo">
        {PRO ? (
          <>
            <h1>
              Para Personals e <span className="realce">para academias</span>
            </h1>
            <p>Monte o treino, veja quem precisa de atenção e deixe tudo pronto no celular do aluno.</p>
            <p className="reforco">Seus alunos organizados num painel só.</p>
            <div className="acoes">
              <Contato />
              <a className="botao vidro" href="#recursos">
                Ver recursos
              </a>
            </div>
            {!ATHLETE_SRC && <span className="nota">Imagem ilustrativa com dados fictícios.</span>}
          </>
        ) : (
          <>
            <h1>
              Um treino montado para você, <span className="realce">no seu celular</span>
            </h1>
            <p>
              Responda o formulário, receba seu treino montado por IA e siga com vídeo, descanso e
              registro de carga. Teste 14 dias grátis.
            </p>
            <div className="acoes">
              <a className="botao" href={checkoutUrl}>
                Testar 14 dias grátis
              </a>
              <span className="nota celular">Instala pelo navegador, sem loja.</span>
              <a className="botao vidro" href={SHOW_PRICES ? '#planos' : '#app'}>
                {SHOW_PRICES ? 'Ver planos' : 'Ver o app'}
              </a>
            </div>
            <span className="nota computador">Instala pelo navegador, sem loja.</span>
            <span className="nota">Seu cadastro pode passar por aprovação antes do primeiro acesso.</span>
            {!ATHLETE_SRC && <span className="nota">Imagem ilustrativa com dados fictícios.</span>}
          </>
        )}
      </div>
    </section>
  );
}
