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

export default function Footer() {
  const { lang } = useLanguage();
  const copy = texts[lang];

  return (
    <footer id="contact" className="contact">
      <h2>{copy.title}</h2>
      <p>{copy.about}</p>
      <div className="contact-links">
        <a href="mailto:gabrielsilvarz@outlook.com">gabrielsilvarz@outlook.com</a>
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
