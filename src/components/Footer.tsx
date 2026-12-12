import { useEffect, useState } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import Icon from './Icon';

const email = 'gabrielsilvarz@outlook.com';

const texts = {
  pt: {
    title: 'Vamos conversar?',
    about: 'Tem um projeto ou uma oportunidade em mente? Pode me chamar por e-mail.',
    copy: 'Copiar',
    copied: 'Copiado'
  },
  en: {
    title: 'Let’s talk',
    about: 'Have a project or an opportunity in mind? Send me an email.',
    copy: 'Copy',
    copied: 'Copied'
  }
} as const;

export default function Footer() {
  const { lang } = useLanguage();
  const copy = texts[lang];
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [copied]);

  function copyEmail() {
    navigator.clipboard.writeText(email).then(() => setCopied(true), () => {});
  }

  return (
    <footer id="contact" className="contact">
      <h2>{copy.title}</h2>
      <p>{copy.about}</p>
      <div className="contact-links">
        <div className="contact-email">
          <a href={`mailto:${email}`}>{email}</a>
          <button type="button" className="copy-email" data-copied={copied || undefined} onClick={copyEmail}>
            <Icon name={copied ? 'check' : 'copy'} size={14} />
            <span aria-live="polite">{copied ? copy.copied : copy.copy}</span>
          </button>
        </div>
        <a href="tel:+5516993909231">+55 16 9 9390-9231</a>
      </div>
      <div className="social">
        <a href="https://github.com/Hisennn"><Icon name="github-logo" size={18} />GitHub</a>
        <a href="https://www.linkedin.com/in/gabrieldslemes/"><Icon name="linkedin-logo" size={18} />LinkedIn</a>
      </div>
      <small>© {new Date().getFullYear()} Gabriel Lemes</small>
    </footer>
  );
}
