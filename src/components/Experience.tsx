'use client';

import { useLanguage } from '../hooks/useLanguage';

const texts = {
  pt: {
    title: 'Experiência',
    remote: 'Remoto',
    onsite: 'Presencial'
  },
  en: {
    title: 'Experience',
    remote: 'Remote',
    onsite: 'On-site'
  }
} as const;

const experiences = [
  {
    company: 'Lojas ÉD Mais',
    role: {
      pt: 'Auxiliar de logística e operações de loja',
      en: 'Store Operations and Logistics Assistant'
    },
    date: { pt: 'dez. 2026 — atual', en: 'Dec 2026 — Present' },
    items: {
      pt: [
        'Apoio a operação do e-commerce e a logística da loja.',
        'Auxilio nas rotinas de caixa, onde também tenho contato com os clientes.'
      ],
      en: [
        'Support e-commerce operations and store logistics.',
        'Help with register duties and assist customers at checkout.'
      ]
    },
    locationDetails: { pt: 'Batatais, SP, Brasil', en: 'Batatais, SP, Brazil' },
    type: 'onsite' as const
  },
  {
    company: 'Baltimore Re-Construction, LLC',
    role: { pt: 'Desenvolvedor de software e operações', en: 'Software Developer and Operations' },
    date: { pt: 'out. 2025 — atual', en: 'Oct 2025 — Present' },
    items: {
      pt: [
        'Desenvolvo e mantenho o Portal do Cliente BRC para gerenciar clientes, projetos, etapas, arquivos e seleção de materiais, com React Router, TypeScript e PostgreSQL.',
        'Implementei autenticação, permissões de acesso, assinatura eletrônica de contratos com SignWell e atualizações em tempo real com Ably.',
        'Mantenho testes automatizados com node:test e Playwright e um fluxo de testes, verificação de tipos, build e deploy no GitHub Actions.',
        'Criei e mantenho o site da empresa, incluindo conteúdo, SEO técnico e deploys na Cloudflare.',
        'Atualizo o Perfil da Empresa no Google e o Instagram, cuido da comunicação com clientes e uso inglês no dia a dia do trabalho remoto.',
        'Apoio as operações diárias organizando planilhas, documentos e informações de clientes, projetos, materiais e estimativas.'
      ],
      en: [
        'Develop and maintain the BRC Client Portal for managing clients, projects, phases, files, and material selections, using React Router, TypeScript, and PostgreSQL.',
        'Implemented authentication, access permissions, electronic contract signing with SignWell, and real-time updates with Ably.',
        'Maintain automated tests with node:test and Playwright and a GitHub Actions workflow for testing, type checking, builds, and deployment.',
        'Develop and maintain the company website, including content updates, technical SEO, and Cloudflare deployments.',
        'Update the Google Business Profile and Instagram account, communicate with clients, and use English daily while working remotely.',
        'Support daily operations by organizing spreadsheets, documents, and information related to clients, projects, materials, and estimates.'
      ]
    },
    locationDetails: { pt: 'Baltimore, MD, EUA', en: 'Baltimore, MD, USA' },
    type: 'remote' as const
  },
  {
    company: 'Freelancer',
    role: { pt: 'Desenvolvedor de software', en: 'Software Developer' },
    date: { pt: 'abr. 2025 — atual', en: 'Apr 2025 — Present' },
    items: {
      pt: [
        'Desenvolvo sites responsivos e aplicações web para profissionais e pequenas empresas com React, Next.js, TypeScript e Tailwind CSS.',
        'Atendo clientes por WhatsApp e e-mail, defino o escopo e acompanho os ajustes até a entrega. Publico os projetos na Vercel.'
      ],
      en: [
        'Build responsive websites and web applications for professionals and small businesses using React, Next.js, TypeScript, and Tailwind CSS.',
        'Support clients via WhatsApp and email, define the scope, and follow up on revisions through delivery. Deploy projects to Vercel.'
      ]
    },
    locationDetails: { pt: 'Brasil', en: 'Brazil' },
    type: 'remote' as const
  },
  {
    company: 'Trail Dev',
    role: { pt: 'Estagiário em Desenvolvimento de Software', en: 'Software Development Intern' },
    date: { pt: 'mar. 2025 — jul. 2025', en: 'Mar 2025 — Jul 2025' },
    items: {
      pt: [
        'Recriei em Next.js um site da Pluralsign originalmente desenvolvido em Ruby on Rails, preservando as páginas e funcionalidades existentes.',
        'Atualizei o CMS Strapi e o front-end do site da Inovaice.'
      ],
      en: [
        'Rebuilt a Ruby on Rails website in Next.js for Pluralsign while preserving its existing pages and functionality.',
        "Updated the Strapi CMS and frontend of Inovaice's website."
      ]
    },
    locationDetails: { pt: 'Batatais, SP, Brasil', en: 'Batatais, SP, Brazil' },
    type: 'onsite' as const
  }
];

export default function Experience() {
  const { lang } = useLanguage();
  return (
    <section id="experience" className="section-block career" aria-labelledby="experience-heading">
      <h2 id="experience-heading">{texts[lang].title}</h2>
      {experiences.map(exp => (
        <article key={exp.company} className="role-record">
          <h3>{exp.company}</h3>
          <p className="record-role">{exp.role[lang]}</p>
          <p className="record-meta">{exp.date[lang]} · {exp.locationDetails[lang]} · {texts[lang][exp.type]}</p>
          <ul>
            {exp.items[lang].map(item => <li key={item}>{item}</li>)}
          </ul>
        </article>
      ))}
    </section>
  );
}
