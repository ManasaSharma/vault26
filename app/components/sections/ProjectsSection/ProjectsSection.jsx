import { copy } from '@/lib/content';
import Section from '@/components/common/Section';

export default function ProjectsSection() {
  return (
    <Section id="projects" aria-labelledby="projects-title">
    
      <div className="sectionHeading">
        <div>
          <p className="sectionHeadingEyebrow">{copy.projects.label}</p>
          <h2 id="projects-title" className="type-headline-lg">{copy.projects.title}</h2>
        </div>
        <p className="sectionHeadingDescription">{copy.projects.description}</p></div><div className="layout-grid layout-grid--three">{[1, 2, 3].map(number => <article key={number} className="portfolio-card"><div className="skeleton-project-image" aria-hidden="true"><span className="skeleton-label">{copy.projects.preview}</span></div><p className="skeleton-label">{copy.projects.category}</p><h3 className="skeleton-title">{copy.projects.project} {number}</h3><div className="layout-placeholder" aria-hidden="true"><span /><span /><span /></div></article>)}</div>
  </Section>
  );
}
