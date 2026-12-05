import { useLanguage } from '../hooks/useLanguage';
import Icon from './Icon';

const texts = {
  pt: {
    title: 'Vamos conversar?',
    about: 'Tem um projeto ou uma oportunidade em mente? Pode me chamar por e-mail.'
  },
  en: {
    title: 'Let’s talk',
    about: 'Have a project or an opportunity in mind? Send me an email.'
  }
} as const;

export default function Footer({ showArt }: { showArt: boolean }) {
  const { lang } = useLanguage();
  const copy = texts[lang];

  return (
    <footer id="contact" className={`contact${showArt ? ' contact-with-art' : ''}`}>
      <div className="contact-content">
        <h2>{copy.title}</h2>
        <p>{copy.about}</p>
        <div className="contact-links">
          <a href="mailto:gabrielsilvarz@outlook.com">gabrielsilvarz@outlook.com</a>
          <a href="tel:+5516993909231">+55 16 9 9390-9231</a>
          <div className="social">
            <a className="inline-link" href="https://github.com/Hisennn">GitHub<Icon name="arrow-up-right" size={14} /></a>
            <a className="inline-link" href="https://www.linkedin.com/in/gabrieldslemes/">LinkedIn<Icon name="arrow-up-right" size={14} /></a>
          </div>
        </div>
        <small>© {new Date().getFullYear()} Gabriel Lemes</small>
      </div>
      {showArt && (
        <div className="contact-art" aria-hidden="true">
          <img src="/images/editorial-flowers.webp" alt="" width={1536} height={1024} loading="lazy" decoding="async" />
        </div>
      )}
    </footer>
  );
}
