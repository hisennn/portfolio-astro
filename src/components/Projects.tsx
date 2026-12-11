import { useLanguage } from '../hooks/useLanguage';
import { projects, projectCopy } from '../projects';
import type { Project } from '../projects';
import Icon from './Icon';

type FeaturedProject = Extract<Project, { preview: string }>;
export type ProjectPreviews = Record<FeaturedProject['preview'], string>;

const featured = projects.filter((item): item is FeaturedProject => 'preview' in item);
const otherProjects = projects.filter(item => !('preview' in item));

export default function Projects({ previews }: { previews: ProjectPreviews }) {
  const { lang } = useLanguage();
  const copy = projectCopy[lang];

  return (
    <section id="projects" className="section-block" aria-labelledby="projects-heading">
      <h2 id="projects-heading">{copy.title}</h2>
      <div className="project-grid">
        {featured.map(item => (
          <article key={item.href}>
            <a className="card project-link" href={item.href}>
              <div className="project-preview">
                <img src={previews[item.preview]} alt="" decoding="async" width={800} height={450} />
              </div>
              <div className="project-body">
                <div className="project-heading"><h3>{item.name}</h3><Icon name="arrow-up-right" size={17} /></div>
                <p>{copy[item.descKey]}</p>
              </div>
            </a>
          </article>
        ))}
      </div>
      <div className="project-index">
        <h3>{copy.otherTitle}</h3>
        <ul>
          {otherProjects.map(item => (
            <li key={item.href}>
              <a href={item.href} className="project-index-link">
                <strong>{item.name}</strong>
                <span>{copy[item.descKey]}</span>
                <Icon name="arrow-up-right" size={15} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
