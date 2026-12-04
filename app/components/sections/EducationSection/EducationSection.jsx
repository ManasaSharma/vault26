import { copy } from '@/lib/content';
import Section from '@/components/common/Section';

export default function EducationSection({ education = [] }) {
  if (!education.length) return null;
  return (
    <Section id="education" aria-labelledby="education-title">
      <h2 id="education-title" className="ui-section-title">{copy.education.title}</h2>
      <div className="layout-grid layout-grid--two">
        {education.map(entry => (
          <article className="portfolio-card" key={`${entry.institution}-${entry.year}`}>
            <h3>{entry.degree}</h3>
            <p>{entry.institution}</p>
            <p className="ui-muted">{entry.location} · {entry.year}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
