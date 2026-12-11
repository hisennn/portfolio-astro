import type { CSSProperties } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { toolGroups } from '../skills';

const texts = {
  pt: {
    title: 'Habilidades',
    profile: [
      {
        title: 'Operações e contato com clientes',
        items: 'Apoio ao e-commerce, à logística de loja e às rotinas de caixa. Contato com clientes na loja, por WhatsApp e e-mail.'
      },
      {
        title: 'Planilhas e organização',
        items: 'Excel e Google Planilhas para organizar e filtrar registros. Microsoft Office e Google Workspace para documentos e comunicação.'
      },
      { title: 'Idiomas', items: 'Inglês avançado · Espanhol básico' }
    ],
    technicalTitle: 'Desenvolvimento web',
    practicesTitle: 'Práticas',
    practices: [
      'Interfaces responsivas',
      'SEO técnico',
      'Modelagem de dados',
      'APIs e integrações',
      'Autenticação e autorização',
      'Uploads e arquivos',
      'Depuração',
      'Testes automatizados e CI/CD',
      'Publicação e manutenção'
    ]
  },
  en: {
    title: 'Skills',
    profile: [
      {
        title: 'Operations and customer communication',
        items: 'Support for e-commerce, store logistics and register duties. Customer communication in store, on WhatsApp and by email.'
      },
      {
        title: 'Spreadsheets and organization',
        items: 'Excel and Google Sheets for organizing and filtering records. Microsoft Office and Google Workspace for documents and communication.'
      },
      { title: 'Languages', items: 'Advanced English · Basic Spanish' }
    ],
    technicalTitle: 'Web development',
    practicesTitle: 'Practices',
    practices: [
      'Responsive interfaces',
      'Technical SEO',
      'Data modeling',
      'APIs and integrations',
      'Authentication and authorization',
      'File handling',
      'Debugging',
      'Automated testing and CI/CD',
      'Deployment and maintenance'
    ]
  }
} as const;

export default function Skills() {
  const { lang } = useLanguage();
  const copy = texts[lang];

  return (
    <section id="skills" className="section-block" aria-labelledby="skills-heading">
      <h2 id="skills-heading">{copy.title}</h2>
      <div className="skill-grid profile-skills">
        {copy.profile.map(group => (
          <div className="skill-group" key={group.title}><h3>{group.title}</h3><p>{group.items}</p></div>
        ))}
      </div>
      <div className="technical-skills">
        <h3>{copy.technicalTitle}</h3>
        <div className="skill-grid">
          {toolGroups.map(group => (
            <div className="skill-group" key={group.en}>
              <h4>{group[lang]}</h4>
              <ul className="tool-list">
                {group.tools.map(tool => (
                  <li key={tool.name}>
                    <span className="tool-icon" aria-hidden="true" style={{ '--icon': `url("${tool.icon}")` } as CSSProperties} />
                    {tool.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="skill-group"><h4>{copy.practicesTitle}</h4><p>{copy.practices.join(' · ')}</p></div>
        </div>
      </div>
    </section>
  );
}
