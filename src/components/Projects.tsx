import { useLanguage } from '../hooks/useLanguage';
import { projects, projectCopy } from '../projects';
import type { Project, ProjectPreviews } from '../projects';
import Icon from './Icon';

const featured = projects.filter(item => item.featured);
const otherProjects = projects.filter(item => !item.featured);

function ProjectPreview({ project, src }: { project: Project; src: string }) {
  return (
    <div className="project-preview" data-tone={project.tone}>
      <img src={src} alt="" decoding="async" loading="lazy" width={800} height={450} />
    </div>
  );
}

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
              <ProjectPreview project={item} src={previews[item.preview]} />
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
              <a href={item.href} className="card project-mini">
                <ProjectPreview project={item} src={previews[item.preview]} />
                <span className="project-mini-body">
                  <span className="project-heading"><strong>{item.name}</strong><Icon name="arrow-up-right" size={15} /></span>
                  <span className="project-mini-description">{copy[item.descKey]}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
