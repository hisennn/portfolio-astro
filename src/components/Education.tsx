'use client';

import { useLanguage } from '../hooks/useLanguage';

const texts = {
  pt: {
    title: 'Formação',
    status: 'Concluído em jul. 2026',
    uni: 'Centro Universitário Claretiano',
    uniCourse: 'Análise e Desenvolvimento de Sistemas',
    uniType: 'Tecnólogo'
  },
  en: {
    title: 'Education',
    status: 'Completed Jul. 2026',
    uni: 'Claretiano University Center',
    uniCourse: 'Systems Analysis and Development',
    uniType: 'Technologist Degree'
  }
} as const;

export default function Education() {
  const { lang } = useLanguage();
  const copy = texts[lang];
  return (
    <section id="education" className="nav-education" aria-labelledby="education-heading">
      <h2 id="education-heading">{copy.title}</h2>
      <p className="degree">{copy.uniCourse}</p>
      <p>{copy.uni}</p>
      <p>{copy.uniType} · {copy.status}</p>
    </section>
  );
}
