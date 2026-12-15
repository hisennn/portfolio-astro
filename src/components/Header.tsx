import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { projects } from '../projects';
import Education from './Education';
import Icon from './Icon';
import LanguageToggle from './LanguageToggle';

export default function Header({ projectPage = false }: { projectPage?: boolean }) {
  const { lang } = useLanguage();
  const [dark, setDark] = useState(false);
  const themeChange = useRef({ running: false, pending: false });
  const header = useRef<HTMLElement>(null);
  const prefix = projectPage ? '/' : '';
  const pt = lang === 'pt';

  useEffect(() => {
    setDark(document.documentElement.dataset.theme === 'dark');
    const masthead = header.current;
    if (!masthead) return;

    const navigation = masthead.querySelector<HTMLElement>('.main-nav')!;
    const popover = navigation.querySelector<HTMLElement>('.nav-popover')!;
    const scroll = popover.querySelector<HTMLElement>('.nav-scroll')!;
    const triggers = Array.from(navigation.querySelectorAll<HTMLButtonElement>('.nav-trigger'));
    const views = new Map(triggers.map(trigger => [trigger, document.getElementById(trigger.getAttribute('aria-controls')!)!]));
    const compact = matchMedia('(max-width: 720px)');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const controller = new AbortController();
    const options = { signal: controller.signal };
    let active: HTMLButtonElement | undefined;
    let closeTimer: ReturnType<typeof setTimeout> | undefined;

    function positionMenu() {
      if (!active || !masthead) return;
      const anchor = active.getBoundingClientRect();
      const bounds = masthead.getBoundingClientRect();
      const left = compact.matches ? 0 : Math.min(anchor.left - bounds.left, bounds.width - popover.offsetWidth);
      popover.style.setProperty('--menu-x', Math.round(left) + 'px');
      popover.style.setProperty('--menu-y', Math.round(anchor.bottom - bounds.top + 8) + 'px');
      popover.style.setProperty('--menu-height', (views.get(active)!.scrollHeight + 2) + 'px');
    }

    function showMenu(next?: HTMLButtonElement) {
      clearTimeout(closeTimer);
      if (next === active) return;
      const previous = active;
      active = next;
      popover.toggleAttribute('data-switching', Boolean(previous && next));
      if (previous) {
        previous.setAttribute('aria-expanded', 'false');
        views.get(previous)!.hidden = true;
      }
      popover.inert = !next;
      popover.toggleAttribute('data-open', Boolean(next));
      if (!next) return;

      const view = views.get(next)!;
      next.setAttribute('aria-expanded', 'true');
      view.hidden = false;
      positionMenu();
      scroll.scrollTop = 0;
      if (previous && !motion.matches) {
        const offset = triggers.indexOf(next) > triggers.indexOf(previous) ? 9 : -9;
        view.animate([{ opacity: .45, translate: offset + 'px 0' }, { opacity: 1, translate: '0 0' }], {
          duration: 190,
          easing: 'ease-out'
        });
      }
    }

    function scheduleClose(event: PointerEvent) {
      if (event.pointerType !== 'mouse' || !active || popover.contains(document.activeElement)) return;
      clearTimeout(closeTimer);
      closeTimer = setTimeout(() => showMenu(), 115);
    }

    for (const trigger of triggers) {
      trigger.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse') showMenu(trigger);
      }, options);
      trigger.addEventListener('pointerleave', scheduleClose, options);
      trigger.addEventListener('click', event => {
        if (event.pointerType === 'mouse' && active === trigger) return;
        showMenu(active === trigger ? undefined : trigger);
      }, options);
    }
    popover.addEventListener('pointerenter', () => clearTimeout(closeTimer), options);
    popover.addEventListener('pointerleave', scheduleClose, options);
    popover.addEventListener('click', event => {
      if (!(event.target instanceof Element) || !event.target.closest('a') || !active) return;
      const previous = active;
      showMenu();
      if (document.activeElement === document.body) previous.focus({ preventScroll: true });
    }, options);
    navigation.addEventListener('keydown', event => {
      const trigger = triggers.find(item => item === event.target);
      if (event.key === 'ArrowDown' && trigger) {
        event.preventDefault();
        showMenu(trigger);
        views.get(trigger)!.querySelector('a')?.focus();
        return;
      }
      if (event.key !== 'Tab' || !active) return;
      const links = Array.from(views.get(active)!.querySelectorAll('a'));
      if ((!event.shiftKey && event.target === active) || (event.shiftKey && event.target === links[0])) {
        event.preventDefault();
        (event.shiftKey ? active : links[0])?.focus();
      } else if (!event.shiftKey && event.target === links.at(-1)) {
        event.preventDefault();
        const next = triggers[triggers.indexOf(active) + 1] || navigation.querySelector<HTMLAnchorElement>('.nav-contact');
        next?.focus();
      }
    }, options);
    navigation.addEventListener('focusout', event => {
      if (!active || (event.target !== active && !popover.contains(event.target as Node))) return;
      if (event.relatedTarget !== active && !popover.contains(event.relatedTarget as Node | null)) showMenu();
    }, options);
    // Presses begun during a view transition can land on <html> even after it ends.
    const themeButton = masthead.querySelector<HTMLButtonElement>('.theme')!;
    document.addEventListener('click', event => {
      if (event.target !== document.documentElement) return;
      const { left, right, top, bottom } = themeButton.getBoundingClientRect();
      if (event.clientX >= left && event.clientX <= right && event.clientY >= top && event.clientY <= bottom) {
        themeButton.click();
      }
    }, options);
    document.addEventListener('click', event => {
      if (!(event.target instanceof Element)) return;
      if (!navigation.contains(event.target) || event.target.closest('.nav-contact')) showMenu();
    }, options);
    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || !active) return;
      if (popover.contains(document.activeElement)) active.focus();
      showMenu();
    }, options);

    const size = new ResizeObserver(positionMenu);
    size.observe(masthead);
    for (const view of views.values()) size.observe(view);
    if (location.hash === '#education') showMenu(triggers[1]);
    return () => {
      showMenu();
      controller.abort();
      size.disconnect();
    };
  }, []);

  async function toggleTheme(event: React.MouseEvent<HTMLButtonElement>) {
    const change = themeChange.current;
    if (change.running) {
      // Pairs of clicks cancel out, leaving at most one more reveal.
      change.pending = !change.pending;
      const reveal = document.getAnimations().find(animation =>
        animation instanceof CSSAnimation && animation.animationName === 'theme-reveal'
      );
      reveal?.updatePlaybackRate(2.5);
      return;
    }

    const button = event.currentTarget;
    const root = document.documentElement;

    function applyTheme() {
      const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = theme;
      const background = getComputedStyle(root).getPropertyValue('--bg').trim();
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', background);
      try { localStorage.setItem('theme', theme); } catch {}
      setDark(theme === 'dark');
    }

    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      applyTheme();
      return;
    }

    change.running = true;
    try {
      do {
        change.pending = false;
        positionReveal(button);
        await document.startViewTransition(applyTheme).finished;
      } while (change.pending);
    } finally {
      root.style.removeProperty('--theme-origin');
      root.style.removeProperty('--theme-radius');
      change.running = false;
    }
  }

  function positionReveal(button: HTMLButtonElement) {
    const orb = document.querySelector('.landscape .orb')?.getBoundingClientRect();
    let origin = button.getBoundingClientRect();
    if (orb && header.current) {
      const center = orb.top + orb.height / 2;
      if (center > header.current.getBoundingClientRect().bottom && center < innerHeight) origin = orb;
    }
    const x = origin.left + origin.width / 2;
    const y = origin.top + origin.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.documentElement.style.setProperty('--theme-origin', `${x}px ${y}px`);
    document.documentElement.style.setProperty('--theme-radius', `${radius}px`);
  }

  const themeLabel = dark ? (pt ? 'Usar tema claro' : 'Use light theme') : (pt ? 'Usar tema escuro' : 'Use dark theme');
  return (
    <>
      <a className="skip" href="#main">{pt ? 'Ir para o conteúdo' : 'Skip to content'}</a>
      <header className="masthead" ref={header}>
        <a className="brand" href={projectPage ? '/' : '#inicio'}>Gabriel Lemes</a>
        <nav className="main-nav" aria-label={pt ? 'Navegação principal' : 'Main navigation'}>
          <button className="nav-trigger" type="button" aria-expanded="false" aria-controls="nav-projects">
            {pt ? 'Projetos' : 'Projects'}<Icon name="caret-down" size={13} />
          </button>
          <button className="nav-trigger" type="button" aria-expanded="false" aria-controls="nav-profile">
            {pt ? 'Trajetória' : 'Background'}<Icon name="caret-down" size={13} />
          </button>
          <a className="nav-contact" href="#contact">{pt ? 'Contato' : 'Contact'}</a>
          <div className="nav-popover" inert>
            <div className="nav-panel">
              <div className="nav-scroll">
                <div id="nav-projects" className="nav-view" hidden>
                  <ul className="nav-projects">
                    {projects.map(item => <li key={item.href}><a href={item.href}>{item.name}</a></li>)}
                  </ul>
                  <a className="nav-all" href={prefix + '#projects'}>
                    {pt ? 'Todos os projetos' : 'All projects'}<Icon name="arrow-right" size={14} />
                  </a>
                </div>
                <div id="nav-profile" className="nav-view" hidden>
                  <div className="nav-profile">
                    <div className="nav-profile-links">
                      <a href={prefix + '#experience'}><Icon name="briefcase" size={16} />{pt ? 'Experiência' : 'Experience'}<Icon name="arrow-right" size={14} /></a>
                      <a href={prefix + '#skills'}><Icon name="toolbox" size={16} />{pt ? 'Habilidades' : 'Skills'}<Icon name="arrow-right" size={14} /></a>
                    </div>
                    <Education />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </nav>
        <div className="settings">
          <LanguageToggle />
          <button className="theme" type="button" aria-label={themeLabel} title={themeLabel} onClick={toggleTheme}>
            <Icon name={dark ? 'sun' : 'moon'} size={17} />
          </button>
        </div>
      </header>
      {projectPage && (
        <a className="project-back" href="/#projects">
          <Icon name="arrow-left" size={14} />{pt ? 'Voltar aos projetos' : 'Back to projects'}
        </a>
      )}
    </>
  );
}
