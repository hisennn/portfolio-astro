import { useEffect, useRef } from 'react';

export default function Landscape() {
  const scene = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = scene.current;
    if (!canvas?.parentElement) return;

    const context = canvas.getContext('2d');
    const film = document.createElement('video');
    if (!context || !film.requestVideoFrameCallback) return;

    const controller = new AbortController();
    const options = { signal: controller.signal };
    film.muted = true;
    film.loop = true;
    film.playsInline = true;
    film.preload = 'none';
    film.addEventListener('loadedmetadata', () => {
      canvas.width = film.videoWidth;
      canvas.height = film.videoHeight;
    }, options);
    film.src = '/horizonte-temas.mp4';

    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    let visible = false;
    let frame = 0;

    // Keep the last complete pair of frames when the browser suspends the video.
    const paint = () => {
      if (film.paused) return;
      if (film.readyState >= film.HAVE_CURRENT_DATA) {
        context.drawImage(film, 0, 0);
      }
      frame = film.requestVideoFrameCallback(paint);
    };

    function pause() {
      film.cancelVideoFrameCallback(frame);
      film.pause();
    }

    function updatePlayback() {
      if (!visible || document.hidden || !motion.matches) {
        pause();
        return;
      }
      if (!film.paused) return;
      film.play().then(paint).catch(error => {
        if (!['NotAllowedError', 'AbortError', 'NotSupportedError'].includes(error.name)) {
          console.error(error);
        }
      });
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updatePlayback();
    });
    observer.observe(canvas.parentElement);
    motion.addEventListener('change', updatePlayback, options);
    document.addEventListener('visibilitychange', updatePlayback, options);
    window.addEventListener('pagehide', pause, options);
    window.addEventListener('pageshow', updatePlayback, options);
    return () => {
      observer.disconnect();
      controller.abort();
      pause();
    };
  }, []);

  return (
    <div className="landscape" aria-hidden="true">
      <div className="landscape-scene">
        <canvas ref={scene} />
        <span className="orb" />
      </div>
    </div>
  );
}
