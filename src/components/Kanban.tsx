import React, { useEffect, useRef } from 'react';
import { BrowserLockIcon, IconArrowRight, IconCheck } from './Icons';

const KANBAN_BULLETS = [
  'Cadastro esperando a sua aprovação',
  'Mensalidade vencida ou perto de vencer',
  'Aluno sem treinar há alguns dias',
  'Um toque leva para a cobrança, a conversa ou o cadastro',
];

export function Kanban() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const section = sectionRef.current;
    if (!section) return;

    const activateVideos = () => {
      section.querySelectorAll<HTMLVideoElement>('video[data-src]').forEach((video) => {
        if (video.offsetParent === null) return;
        if (video.dataset.poster) {
          video.poster = video.dataset.poster;
        }
        if (video.dataset.src) {
          video.src = video.dataset.src;
          video.removeAttribute('data-src');
        }
        const p = video.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          activateVideos();
        }
      },
      { rootMargin: '1500px 0px' }
    );
    observer.observe(section);

    const timer = window.setTimeout(activateVideos, 1200);
    window.addEventListener('resize', activateVideos);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      window.removeEventListener('resize', activateVideos);
    };
  }, []);

  return (
    <section ref={sectionRef} className="kanban" id="kanban">
      <div className="conteudo">
        <div className="cena">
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
                className="filme"
                src="/imagens/app/atencao-desktop.svg"
                width={1280}
                height={788}
                loading="lazy"
                decoding="async"
                alt="Lista ilustrativa Precisam de você, com quatro alunos fictícios"
              />
            </div>
          </div>

          <div className="celular">
            <div className="quadro">
              <img
                className="filme"
                src="/imagens/app/atencao-celular.svg"
                width={960}
                height={491}
                loading="lazy"
                decoding="async"
                alt="Alunos fictícios que precisam de atenção"
              />
            </div>
          </div>
        </div>

        <div className="texto">
          <span className="selo">Precisam de você</span>
          <h2>Veja quem precisa de atenção</h2>
          <p>
            Em vez de conferir aluno por aluno, o painel junta em uma lista quem está esperando por
            você.
          </p>
          <ul>
            {KANBAN_BULLETS.map((item) => (
              <li key={item}>
                <span className="marca">
                  <IconCheck />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a className="link" href="#final">
            Organize seus alunos num painel só
            <IconArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
}
