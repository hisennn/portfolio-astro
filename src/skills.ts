import astro from 'simple-icons/icons/astro.svg?url';
import bun from 'simple-icons/icons/bun.svg?url';
import claude from 'simple-icons/icons/claude.svg?url';
import cloudflare from 'simple-icons/icons/cloudflare.svg?url';
import drizzle from 'simple-icons/icons/drizzle.svg?url';
import figma from 'simple-icons/icons/figma.svg?url';
import git from 'simple-icons/icons/git.svg?url';
import github from 'simple-icons/icons/github.svg?url';
import javascript from 'simple-icons/icons/javascript.svg?url';
import neon from 'simple-icons/icons/neon.svg?url';
import nextjs from 'simple-icons/icons/nextdotjs.svg?url';
import nodejs from 'simple-icons/icons/nodedotjs.svg?url';
import npm from 'simple-icons/icons/npm.svg?url';
import postgresql from 'simple-icons/icons/postgresql.svg?url';
import react from 'simple-icons/icons/react.svg?url';
import reactRouter from 'simple-icons/icons/reactrouter.svg?url';
import supabase from 'simple-icons/icons/supabase.svg?url';
import tailwind from 'simple-icons/icons/tailwindcss.svg?url';
import typescript from 'simple-icons/icons/typescript.svg?url';
import database from './assets/icons/database.svg?url';
import hermesAgent from './assets/icons/hermes-agent.svg?url';
import openai from './assets/icons/openai.svg?url';

export type Tool = { name: string; icon: string };

export const toolGroups: { pt: string; en: string; tools: Tool[] }[] = [
  {
    pt: 'Linguagens e front-end',
    en: 'Languages & frontend',
    tools: [
      { name: 'TypeScript', icon: typescript },
      { name: 'JavaScript', icon: javascript },
      { name: 'React', icon: react },
      { name: 'React Router', icon: reactRouter },
      { name: 'Next.js', icon: nextjs },
      { name: 'Astro', icon: astro },
      { name: 'Tailwind CSS', icon: tailwind }
    ]
  },
  {
    pt: 'Backend e dados',
    en: 'Backend & data',
    tools: [
      { name: 'Node.js', icon: nodejs },
      { name: 'SQL', icon: database },
      { name: 'PostgreSQL', icon: postgresql },
      { name: 'Neon', icon: neon },
      { name: 'Supabase', icon: supabase },
      { name: 'Drizzle ORM', icon: drizzle }
    ]
  },
  {
    pt: 'Ferramentas',
    en: 'Tools',
    tools: [
      { name: 'Git', icon: git },
      { name: 'GitHub', icon: github },
      { name: 'npm', icon: npm },
      { name: 'Bun', icon: bun },
      { name: 'Figma', icon: figma },
      { name: 'Cloudflare', icon: cloudflare }
    ]
  },
  {
    pt: 'Uso de IA',
    en: 'AI tools',
    tools: [
      { name: 'Claude Code', icon: claude },
      { name: 'OpenAI Codex', icon: openai },
      { name: 'Hermes Agent', icon: hermesAgent }
    ]
  }
];
