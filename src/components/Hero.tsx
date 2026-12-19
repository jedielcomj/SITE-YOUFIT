import React, { useEffect, useRef, useState } from 'react';
import { appendUtmParams, TRIAL_CHECKOUT_URL } from '../utils/utm';
import { ATHLETE_SRC, ATHLETE_SRCSET, PRO, SHOW_PRICES, SHOW_SMOKE } from '../config';
import { Contato } from './Contato';

interface HeroProps {
  search: string;
}

const SMOKE_VIDEOS = {
  desktop: '/videos/odpplhu4buls7h9e-fumaca-desktop.mp4',
  celular: '/videos/2nt06132pguok0mp-fumaca-celular.mp4',
};

export function Hero({ search }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoVisible, setVideoVisible] = useState(false);
  const checkoutUrl = appendUtmParams(TRIAL_CHECKOUT_URL, search);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const lowBandwidth = Boolean(conn && (conn.saveData || /2g|3g/.test(conn.effectiveType || '')));
    const canPlay = video.canPlayType('video/mp4; codecs="avc1.4D401F"');

    if (!SHOW_SMOKE || prefersReducedMotion || lowBandwidth || !canPlay) {
      return;
    }

    let loaded = false;
    const playSafe = () => {
      video.muted = true;
      const promise = video.play();
      if (promise && typeof promise.catch === 'function') {
        promise.catch(() => {});
      }
    };

    const loadSmokeVideo = () => {
      if (loaded) return;
      loaded = true;
      const isMobile = window.matchMedia('(max-width: 1000px)').matches;
      video.src = isMobile ? SMOKE_VIDEOS.celular : SMOKE_VIDEOS.desktop;
      video.load();
      playSafe();
    };

    const onPlaying = () => setVideoVisible(true);
    const onError = () => setVideoVisible(false);

    video.addEventListener('playing', onPlaying);
    video.addEventListener('error', onError);

    const observer = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting) {
        if (!loaded) {
          loadSmokeVideo();
        } else {
          playSafe();
        }
      } else {
        video.pause();
      }
    });
    observer.observe(video);

    const timer = window.setTimeout(loadSmokeVideo, 350);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      video.removeEventListener('playing', onPlaying);
      video.removeEventListener('error', onError);
    };
  }, []);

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
