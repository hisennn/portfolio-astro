import { useLanguage } from '../hooks/useLanguage';
import Icon from './Icon';

const texts = {
  pt: {
    title: 'Formação',
    course: 'Análise e Desenvolvimento de Sistemas',
    summary: 'Claretiano · concluído em 2026'
  },
  en: {
    title: 'Education',
    course: 'Systems Analysis and Development',
    summary: 'Claretiano · completed in 2026'
  }
} as const;

export default function Education() {
  const { lang } = useLanguage();
  const copy = texts[lang];
  return (
    <section id="education" className="nav-education" data-tone="ochre" aria-labelledby="education-heading">
      <span className="nav-education-icon"><Icon name="graduation-cap" size={18} /></span>
      <div>
        <h2 id="education-heading">{copy.title}</h2>
        <p className="degree">{copy.course}</p>
        <p>{copy.summary}</p>
      </div>
    </section>
  );
}
