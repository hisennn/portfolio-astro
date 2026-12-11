import { useRef } from 'react';
import { useLanguage } from '../hooks/useLanguage';

const lensEdge = 0.2;
const lensMap = 'data:image/svg+xml,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1" preserveAspectRatio="none">
    <linearGradient id="x"><stop offset="0" stop-color="#000"/><stop offset="${lensEdge}" stop-color="#800000"/><stop offset="${1 - lensEdge}" stop-color="#800000"/><stop offset="1" stop-color="#f00"/></linearGradient>
    <linearGradient id="y" x2="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset="${lensEdge}" stop-color="#008000"/><stop offset="${1 - lensEdge}" stop-color="#008000"/><stop offset="1" stop-color="#0f0"/></linearGradient>
    <rect width="1" height="1" fill="url(#x)"/>
    <rect width="1" height="1" fill="url(#y)" style="mix-blend-mode:screen"/>
  </svg>`
);

export default function LanguageToggle() {
  const { lang, setLanguage } = useLanguage();
  const thumb = useRef<HTMLSpanElement>(null);
  const pt = lang === 'pt';

  function toggle() {
    setLanguage(pt ? 'en' : 'pt');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    thumb.current?.animate([
      { translate: pt ? '0 0' : '100% 0', scale: '1' },
      { scale: '1.32 .86', offset: .45 },
      { translate: pt ? '100% 0' : '0 0', scale: '1' }
    ], { duration: 520, easing: 'cubic-bezier(.3, 1.35, .5, 1)' });
  }

  return (
    <button
      type="button"
      className="language-toggle"
      data-active={lang}
      aria-label={pt ? 'Mudar o idioma para inglês' : 'Switch language to Portuguese'}
      onClick={toggle}
    >
      <span data-option="pt" aria-hidden="true">PT</span>
      <span data-option="en" aria-hidden="true">EN</span>
      <span ref={thumb} className="language-thumb" aria-hidden="true" />
      <svg className="language-lens" aria-hidden="true" focusable="false">
        <filter id="language-lens" x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB">
          <feImage href={lensMap} preserveAspectRatio="none" result="map" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale="-10" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
    </button>
  );
}
