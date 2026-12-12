export const projectCopy = {
  pt: {
    title: 'Projetos',
    otherTitle: 'Outros projetos',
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
    otherTitle: 'Other projects',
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
  { name: 'BRC Client Portal', href: '/projects/brc-client-portal/', descKey: 'brcPortal', preview: 'brc', tone: 'clay', featured: true },
  { name: 'Kiromilog', href: '/projects/kiromilog/', descKey: 'kiromilog', preview: 'kiromilog', tone: 'moss', featured: true },
  { name: 'Baltimore Re-Construction', href: '/projects/baltimore-reconstruction/', descKey: 'baltre', preview: 'baltre', tone: 'ochre', featured: false },
  { name: 'Ana Zabala Portfolio', href: '/projects/ana-zabala/', descKey: 'ana', preview: 'ana', tone: 'stone', featured: false },
  { name: 'Isadora Tomazini', href: '/projects/isadora-tomazini/', descKey: 'isaPsi', preview: 'isaPsi', tone: 'rose', featured: false },
  { name: 'Coordinate Saver', href: '/projects/coordinate-saver/', descKey: 'coord', preview: 'coord', tone: 'mist', featured: false }
] as const;

export type Project = (typeof projects)[number];
export type ProjectPreviews = Record<Project['preview'], string>;
