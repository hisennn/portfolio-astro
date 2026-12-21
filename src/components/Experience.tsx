import { useEffect, useId, useRef } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import Icon from './Icon';

const texts = {
  pt: {
    title: 'Experiência',
    present: 'atual',
    remote: 'Remoto',
    onsite: 'Presencial',
    details: 'Detalhes',
    closeDetails: 'Fechar detalhes'
  },
  en: {
    title: 'Experience',
    present: 'Present',
    remote: 'Remote',
    onsite: 'On-site',
    details: 'Details',
    closeDetails: 'Close details'
  }
} as const;

const experiences = [
  {
    company: 'Lojas ÉD Mais',
    role: {
      pt: 'Auxiliar de logística e operações de loja',
      en: 'Store Operations and Logistics Assistant'
    },
    start: { pt: 'dez. 2026', en: 'Dec 2026' },
    summary: {
      pt: 'Apoio a operação do e-commerce e a logística da loja. Também ajudo no caixa, onde tenho contato com clientes.',
      en: 'I support e-commerce operations and store logistics. I also help at the register, where I interact with customers.'
    },
    locationDetails: { pt: 'Batatais, SP, Brasil', en: 'Batatais, SP, Brazil' },
    type: 'onsite' as const
  },
  {
    company: 'Baltimore Re-Construction, LLC',
    role: { pt: 'Desenvolvedor de software e operações', en: 'Software Developer and Operations' },
    start: { pt: 'out. 2025', en: 'Oct 2025' },
    summary: {
      pt: 'Desenvolvo o portal de clientes e mantenho o site da empresa. Também cuido da comunicação com clientes e organizo planilhas e documentos da operação.',
      en: 'I develop the client portal and maintain the company website. I also communicate with clients and organize spreadsheets and documents for day-to-day operations.'
    },
    details: {
      pt: [
        {
          title: 'Portal do cliente',
          text: 'O portal reúne clientes, projetos, etapas, arquivos e seleção de materiais. Desenvolvo e mantenho o sistema com React Router, TypeScript e PostgreSQL. Implementei autenticação, permissões de acesso, assinatura eletrônica de contratos com SignWell e atualizações em tempo real com Ably.'
        },
        {
          title: 'Testes e publicação',
          text: 'Mantenho testes automatizados com node:test e Playwright. Uso GitHub Actions para rodar os testes, verificar tipos, gerar o build e publicar.'
        },
        {
          title: 'Site e canais digitais',
          text: 'Criei o site da empresa e cuido do conteúdo, do SEO técnico e das publicações na Cloudflare. Também atualizo o Perfil da Empresa no Google e o Instagram.'
        },
        {
          title: 'Comunicação e operações',
          text: 'Falo com clientes e uso inglês no dia a dia do trabalho remoto. Organizo planilhas e documentos com informações de clientes, projetos, materiais e estimativas.'
        }
      ],
      en: [
        {
          title: 'Client portal',
          text: 'The portal brings together clients, projects, project phases, files, and material selections. I develop and maintain it using React Router, TypeScript, and PostgreSQL. I implemented authentication, access permissions, electronic contract signing with SignWell, and real-time updates with Ably.'
        },
        {
          title: 'Testing and deployment',
          text: 'I maintain automated tests with node:test and Playwright. GitHub Actions runs the tests, checks types, builds the app, and deploys it.'
        },
        {
          title: 'Website and online profiles',
          text: 'I built the company website and handle its content, technical SEO, and Cloudflare deployments. I also update the Google Business Profile and Instagram account.'
        },
        {
          title: 'Client communication and operations',
          text: 'I communicate with clients and use English daily while working remotely. I organize spreadsheets and documents covering clients, projects, materials, and estimates.'
        }
      ]
    },
    locationDetails: { pt: 'Baltimore, MD, EUA', en: 'Baltimore, MD, USA' },
    type: 'remote' as const
  },
  {
    company: 'Freelancer',
    role: { pt: 'Desenvolvedor de software', en: 'Software Developer' },
    start: { pt: 'abr. 2025', en: 'Apr 2025' },
    summary: {
      pt: 'Crio sites responsivos e aplicações web para profissionais e pequenas empresas, do escopo à publicação.',
      en: 'I build responsive websites and web apps for professionals and small businesses, from scoping to launch.'
    },
    details: {
      pt: [
        { title: 'Desenvolvimento', text: 'Uso React, Next.js, TypeScript e Tailwind CSS. Publico os projetos na Vercel.' },
        { title: 'Contato com clientes', text: 'Defino o escopo e acompanho os ajustes até a entrega, por WhatsApp e e-mail.' }
      ],
      en: [
        { title: 'Development', text: 'I use React, Next.js, TypeScript, and Tailwind CSS. I deploy projects to Vercel.' },
        { title: 'Client communication', text: 'I define the scope and coordinate revisions through delivery over WhatsApp and email.' }
      ]
    },
    locationDetails: { pt: 'Brasil', en: 'Brazil' },
    type: 'remote' as const
  },
  {
    company: 'Trail Dev',
    role: { pt: 'Estagiário em Desenvolvimento de Software', en: 'Software Development Intern' },
    start: { pt: 'mar. 2025', en: 'Mar 2025' },
    end: { pt: 'jul. 2025', en: 'Jul 2025' },
    summary: {
      pt: 'Recriei o site da Pluralsign em Next.js e fiz atualizações no site da Inovaice.',
      en: 'I rebuilt the Pluralsign website in Next.js and made updates to the Inovaice website.'
    },
    details: {
      pt: [
        { title: 'Pluralsign', text: 'Migrei o site de Ruby on Rails para Next.js, mantendo as páginas e funcionalidades existentes.' },
        { title: 'Inovaice', text: 'Atualizei o CMS Strapi e o front-end do site.' }
      ],
      en: [
        { title: 'Pluralsign', text: 'I migrated the site from Ruby on Rails to Next.js and kept its existing pages and features.' },
        { title: 'Inovaice', text: 'I updated the Strapi CMS and the site’s frontend.' }
      ]
    },
    locationDetails: { pt: 'Batatais, SP, Brasil', en: 'Batatais, SP, Brazil' },
    type: 'onsite' as const
  }
];

function positionDetails(panel: HTMLDivElement, button: HTMLButtonElement) {
  if (!window.matchMedia('(min-width: 760px)').matches) return;

  const gap = 6;
  const anchor = button.getBoundingClientRect();
  const shell = panel.closest('.site-shell')?.getBoundingClientRect();
  const rightEdge = shell?.right ?? document.documentElement.clientWidth - 8;
  const headerBottom = document.querySelector('.masthead')?.getBoundingClientRect().bottom ?? 0;
  const below = window.innerHeight - anchor.bottom - gap - 8;
  const above = anchor.top - Math.max(0, headerBottom) - gap - 8;

  panel.style.removeProperty('--record-height');
  const openAbove = panel.offsetHeight > below && above > below;
  panel.toggleAttribute('data-above', openAbove);
  panel.style.setProperty('--record-x', `${Math.min(anchor.left, rightEdge - panel.offsetWidth) + window.scrollX}px`);
  panel.style.setProperty('--record-y', `${(openAbove ? anchor.top - gap : anchor.bottom + gap) + window.scrollY}px`);
  panel.style.setProperty('--record-height', `${Math.max(0, openAbove ? above : below)}px`);
}

function ExperienceRecord({ exp, lang }: { exp: (typeof experiences)[number]; lang: keyof typeof texts }) {
  const detailsId = useId();
  const details = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const panel = details.current;
    const button = trigger.current;
    if (!panel || !button) return;

    const reposition = () => {
      if (panel.matches(':popover-open')) positionDetails(panel, button);
    };

    window.addEventListener('resize', reposition);
    return () => window.removeEventListener('resize', reposition);
  }, []);

  function toggleDetails() {
    const panel = details.current;
    const button = trigger.current;
    if (!panel || !button) return;
    if (panel.matches(':popover-open')) {
      panel.hidePopover();
      return;
    }

    panel.showPopover({ source: button });
    positionDetails(panel, button);
    panel.querySelector('.record-details-content')!.scrollTop = 0;
  }

  return (
    <article className="role-record">
      <header>
        <div className="record-heading">
          <h3>{exp.company}</h3>
          {exp.details && (
            <button
              ref={trigger}
              type="button"
              className="record-details-trigger"
              aria-label={`${texts[lang].details} · ${exp.company}`}
              popoverTarget={detailsId}
              onClick={event => {
                event.preventDefault();
                toggleDetails();
              }}
            >
              {texts[lang].details}<Icon name="caret-down" size={12} />
            </button>
          )}
        </div>
        <p className="record-role">{exp.role[lang]}</p>
        <p className="record-meta">
          <span className="record-date">
            {exp.start[lang]} — {exp.end ? exp.end[lang] : <span className="record-current">{texts[lang].present}</span>}
          </span>
          <span>{exp.locationDetails[lang]} · {texts[lang][exp.type]}</span>
        </p>
      </header>
      <p className="record-summary">{exp.summary[lang]}</p>
      {exp.details && (
        <div id={detailsId} ref={details} className="record-details" popover="auto">
          <button
            type="button"
            className="record-details-close"
            aria-label={texts[lang].closeDetails}
            popoverTarget={detailsId}
            popoverTargetAction="hide"
          >
            <Icon name="x" size={15} />
          </button>
          <div className="record-details-content" tabIndex={0}>
            <dl>
              {exp.details[lang].map(detail => (
                <div key={detail.title}>
                  <dt>{detail.title}</dt>
                  <dd>{detail.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      )}
    </article>
  );
}

export default function Experience() {
  const { lang } = useLanguage();
  return (
    <section id="experience" className="section-block career" aria-labelledby="experience-heading">
      <h2 id="experience-heading">{texts[lang].title}</h2>
      <div>
        {experiences.map(exp => <ExperienceRecord key={exp.company} exp={exp} lang={lang} />)}
      </div>
    </section>
  );
}
