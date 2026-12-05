'use client';

import Icon from './Icon';
import { useLanguage } from '../hooks/useLanguage';

const texts = {
  pt: {
    title: 'Habilidades',
    productivityTitle: 'Produtividade e organização',
    productivity: [
      'Microsoft Office (Word, Excel, PowerPoint e Outlook)',
      'Google Workspace (Docs, Planilhas, Slides, Drive e Gmail)'
    ],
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
      'Deploy'
    ],
    workStyleTitle: 'Forma de trabalho',
    workStyle: [
      'Atendimento e suporte ao cliente',
      'Definição de escopo',
      'Organização de planilhas e documentos',
      'Acompanhamento de ajustes e entregas'
    ]
  },
  en: {
    title: 'Skills',
    productivityTitle: 'Productivity and organization',
    productivity: [
      'Microsoft Office (Word, Excel, PowerPoint and Outlook)',
      'Google Workspace (Docs, Sheets, Slides, Drive and Gmail)'
    ],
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
      'Deployment'
    ],
    workStyleTitle: 'Working style',
    workStyle: [
      'Customer service and support',
      'Scope definition',
      'Spreadsheet and document organization',
      'Client feedback and delivery'
    ]
  }
} as const;

const skillGroups = [
  { pt: 'Linguagens e front-end', en: 'Languages & frontend', items: 'TypeScript · JavaScript · React · React Router · Next.js · Astro · Tailwind CSS' },
  { pt: 'Backend e dados', en: 'Backend & data', items: 'Node.js · SQL · PostgreSQL · Neon · Supabase · Drizzle ORM' },
  { pt: 'Ferramentas', en: 'Tools', items: 'Git · GitHub · npm · Bun · Figma · Cloudflare' },
  { pt: 'Uso de IA', en: 'AI tools', items: 'Claude Code · OpenAI Codex · Hermes Agent' }
];

export default function Skills() {
  const { lang } = useLanguage();
  const copy = texts[lang];
  const extra = [
    { title: copy.practicesTitle, items: copy.practices.join(' · ') },
    { title: copy.productivityTitle, items: copy.productivity.join(' · ') },
    { title: copy.workStyleTitle, items: copy.workStyle.join(' · ') },
    { title: lang === 'pt' ? 'Idiomas' : 'Languages', items: lang === 'pt' ? 'Inglês avançado · Espanhol básico' : 'Advanced English · Basic Spanish' }
  ];

  return (
    <section id="skills" className="section-block" aria-labelledby="skills-heading">
      <h2 id="skills-heading">{copy.title}</h2>
      <div className="skill-grid">
        {skillGroups.map(group => <div className="skill-group" key={group.en}><h3>{group[lang]}</h3><p>{group.items}</p></div>)}
      </div>
      <details className="additional">
        <summary>{lang === 'pt' ? 'Mais habilidades' : 'More skills'}<Icon name="caret-down" size={14} /></summary>
        <div className="skill-grid">
          {extra.map(group => <div className="skill-group" key={group.title}><h3>{group.title}</h3><p>{group.items}</p></div>)}
        </div>
      </details>
    </section>
  );
}
