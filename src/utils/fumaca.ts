import { useEffect, useState, type RefObject } from 'react';
import { SHOW_SMOKE } from '../config';

const SMOKE_VIDEOS = {
  desktop: '/videos/odpplhu4buls7h9e-fumaca-desktop.mp4',
  celular: '/videos/2nt06132pguok0mp-fumaca-celular.mp4',
};

// Fumaça de fundo do topo, igual para o Hero e para a tela de escolha. Respeita reduzir movimento e rede lenta.
export function useFumaca(videoRef: RefObject<HTMLVideoElement | null>): boolean {
  const [visivel, setVisivel] = useState(false);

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

    const onPlaying = () => setVisivel(true);
    const onError = () => setVisivel(false);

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
  }, [videoRef]);

  return visivel;
}
