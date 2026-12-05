export const projectCopy = {
  pt: {
    title: 'Projetos',
    moreProjects: 'Ver mais projetos',
    fewerProjects: 'Recolher projetos',
    experienceLink: 'Ver experiência',
    brcPortal:
      'Portal interno da Baltimore Re-Construction para organizar clientes, projetos, arquivos, seleções de materiais, contratos e comunicação.',
    kiromilog:
      'Aplicação para acompanhar animes e mangás, com listas, perfis, favoritos, mensagens e atualizações em tempo real.',
    baltre:
      'Site institucional da Baltimore Re-Construction com serviços, regiões atendidas, trabalhos realizados e canais de contato.',
    isaPsi:
      'Site profissional da psicóloga Isadora Tomazini, com apresentação do atendimento e canais de contato.',
    ana:
      'Portfólio de arquitetura com os projetos da Ana Zabala e acesso direto aos canais de contato.',
    coord:
      'Ferramenta para salvar, organizar e reencontrar coordenadas do Minecraft.'
  },
  en: {
    title: 'Projects',
    moreProjects: 'See more projects',
    fewerProjects: 'Show fewer projects',
    experienceLink: 'View experience',
    brcPortal:
      "Baltimore Re-Construction's internal portal for organizing clients, projects, files, material selections, contracts, and communication.",
    kiromilog:
      'An anime and manga tracker with lists, profiles, favorites, messages, and real-time updates.',
    baltre:
      "Baltimore Re-Construction's company website with services, service areas, completed work, and contact options.",
    isaPsi:
      "A professional website for psychologist Isadora Tomazini, presenting her practice and contact options.",
    ana:
      "An architecture portfolio presenting Ana Zabala's projects and contact information.",
    coord:
      'A tool for saving, organizing, and finding Minecraft coordinates.'
  }
} as const;

export const projects = [
  {
    name: 'BRC Client Portal',
    href: '/projects/brc-client-portal/',
    descKey: 'brcPortal',
    preview: 'brc'
  },
  {
    name: 'Kiromilog',
    href: '/projects/kiromilog/',
    descKey: 'kiromilog',
    preview: 'kiromilog'
  },
  {
    name: 'Baltimore Re-Construction',
    href: '/projects/baltimore-reconstruction/',
    descKey: 'baltre'
  },
  {
    name: 'Ana Zabala Portfolio',
    href: '/projects/ana-zabala/',
    descKey: 'ana'
  },
  {
    name: 'Isadora Tomazini',
    href: '/projects/isadora-tomazini/',
    descKey: 'isaPsi'
  },
  {
    name: 'Coordinate Saver',
    href: '/projects/coordinate-saver/',
    descKey: 'coord'
  }
] as const;

export type Project = (typeof projects)[number];
