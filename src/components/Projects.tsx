import { useEffect, useRef } from 'react';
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
  const section = useRef<HTMLElement>(null);
  const copy = projectCopy[lang];

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.intersectionRatio < .2) continue;
        observer.unobserve(entry.target);
        if (!motion.matches) entry.target.animate([{ opacity: .75 }, { opacity: 1 }], {
          duration: 340,
          easing: 'ease-out'
        });
      }
    }, { threshold: .2 });
    section.current?.querySelectorAll('.project-preview').forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="section-block work" ref={section} aria-labelledby="projects-heading">
      <div className="work-heading">
        <h2 id="projects-heading">{copy.title}</h2>
        <a href="#experience" className="inline-link experience-jump">{copy.experienceLink}<Icon name="arrow-down" size={15} /></a>
      </div>
      <div className="project-grid">
        {featured.map(item => (
          <article className="project-card" key={item.href}>
            <a className="project-link" href={item.href}>
              <div className="project-preview">
                <img src={previews[item.preview]} alt="" decoding="async" width={800} height={450} />
              </div>
              <div className="project-heading"><h3>{item.name}</h3><Icon name="arrow-up-right" size={17} /></div>
              <p>{copy[item.descKey]}</p>
            </a>
          </article>
        ))}
      </div>
      <details className="project-directory">
        <summary>
          <span className="project-expand-label">{copy.moreProjects}</span>
          <span className="project-collapse-label">{copy.fewerProjects}</span>
          <Icon name="caret-down" size={15} />
        </summary>
        <ul>
          {otherProjects.map(item => (
            <li key={item.href}>
              <a href={item.href} className="project-directory-link">
                <span><strong>{item.name}</strong><span className="project-directory-description">{copy[item.descKey]}</span></span>
                <Icon name="arrow-up-right" size={14} />
              </a>
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}
