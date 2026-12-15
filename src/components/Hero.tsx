import { useLanguage } from '../hooks/useLanguage';
import Icon from './Icon';
import Landscape from './Landscape';

const texts = {
  pt: {
    contact: 'Contato',
    resume: 'Currículo',
    about: 'Desenvolvo sites e sistemas web, da definição do escopo à publicação. Também trabalho com e‑commerce, logística de loja e atendimento ao cliente.'
  },
  en: {
    contact: 'Contact',
    resume: 'Résumé',
    about: 'I build websites and web apps from scoping to launch. I also work in e-commerce, store logistics and customer service.'
  }
} as const;

export default function Hero() {
  const { lang } = useLanguage();
  const copy = texts[lang];
  const resumeLanguage = lang === 'en' ? 'en' : 'pt-br';

  return (
    <section id="inicio" className="intro" aria-labelledby="intro-heading">
      <Landscape />
      <div className="intro-copy">
        <h1 id="intro-heading"><span>Gabriel</span> <span>Lemes</span></h1>
        <p className="lead">{copy.about}</p>
        <div className="intro-links">
          <a className="button button-primary" href="#contact">{copy.contact}<Icon name="arrow-right" size={15} /></a>
          <a className="button button-secondary" href={`/gabriel-lemes-resume-original-${resumeLanguage}.pdf`} download>
            {copy.resume}<Icon name="download-simple" size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
