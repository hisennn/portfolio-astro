import { useLanguage } from '../hooks/useLanguage';
import Icon from './Icon';

const texts = {
  pt: {
    role: 'Desenvolvimento web e operações',
    location: 'Batatais, SP, Brasil',
    contact: 'Contato',
    resume: 'Currículo',
    about: 'Desenvolvo sites e sistemas web e acompanho os projetos da definição do escopo à publicação. Também apoio operações de e-commerce e logística de loja e tenho experiência no contato com clientes.'
  },
  en: {
    role: 'Web development and operations',
    location: 'Batatais, SP, Brazil',
    contact: 'Contact',
    resume: 'Résumé',
    about: 'I build websites and web applications and see projects through from scoping to launch. I also support e-commerce and store operations and have experience working with customers.'
  }
} as const;

export default function Hero() {
  const { lang } = useLanguage();
  const copy = texts[lang];
  const resumeLanguage = lang === 'en' ? 'en' : 'pt-br';

  return (
    <section id="inicio" className="intro" aria-labelledby="intro-heading">
      <h1 id="intro-heading">Gabriel Lemes</h1>
      <p className="role">{copy.role}</p>
      <p className="lead">{copy.about}</p>
      <p className="location"><Icon name="map-pin" size={16} />{copy.location}</p>
      <div className="intro-links">
        <a className="button button-primary" href="#contact">{copy.contact}<Icon name="arrow-right" size={15} /></a>
        <a className="button button-secondary" href={`/gabriel-lemes-resume-original-${resumeLanguage}.pdf`} download>
          {copy.resume}<Icon name="download-simple" size={15} />
        </a>
      </div>
    </section>
  );
}
