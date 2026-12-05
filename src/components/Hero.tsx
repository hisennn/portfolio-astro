import { useLanguage } from '../hooks/useLanguage';
import Icon from './Icon';

const texts = {
  pt: {
    role: 'Desenvolvimento web e operações',
    location: 'Batatais, SP, Brasil',
    contact: 'Contato',
    resume: 'Currículo',
    about: 'Desenvolvo sites e sistemas web e acompanho os projetos da definição do escopo à publicação. Também trabalho com atendimento ao cliente e apoio às operações, incluindo e-commerce e logística de loja.'
  },
  en: {
    role: 'Web development and operations',
    location: 'Batatais, SP, Brazil',
    contact: 'Contact',
    resume: 'Résumé',
    about: 'I build websites and web applications and see projects through from scoping to launch. I also work in customer service and support day-to-day operations, including e-commerce and store logistics.'
  }
} as const;

export default function Hero() {
  const { lang } = useLanguage();
  const copy = texts[lang];
  const resumeLanguage = lang === 'en' ? 'en' : 'pt-br';

  return (
    <section id="inicio" className="intro" aria-labelledby="intro-heading">
      <div>
        <h1 id="intro-heading">Gabriel Lemes</h1>
        <p className="role">{copy.role}</p>
      </div>
      <div className="intro-body">
        <p className="lead">{copy.about}</p>
        <p className="location">{copy.location}</p>
        <div className="intro-links">
          <a className="inline-link button-link" href="#contact">{copy.contact}<Icon name="arrow-up-right" size={14} /></a>
          <a className="inline-link resume" href={`/gabriel-lemes-resume-original-${resumeLanguage}.pdf`} download>
            {copy.resume}<Icon name="download-simple" size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
