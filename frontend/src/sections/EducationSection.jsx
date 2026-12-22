import Reveal from '../components/Reveal';
import { IconGraduation } from '../components/Icons';

export default function EducationSection({ education }) {
  return (
    <section id="education" className="portfolio-section section-alt" tabIndex={-1}>
      <div className="container">
        <Reveal>
          <header className="section-header">
            <div className="section-eyebrow">Education</div>
            <h2 className="section-title">Academic Foundation</h2>
            <p className="section-subtitle">
              Formal education supporting my journey in computer science and software development.
            </p>
          </header>
        </Reveal>

        <div className="timeline">
          {education.map((edu, idx) => (
            <Reveal key={edu.id} delay={idx * 90} className="timeline-item">
              <span className="timeline-node" aria-hidden="true" />
              <article className="surface-card">
                <div className="edu-header">
                  <div>
                    <h3 className="edu-degree">{edu.degree}</h3>
                    <div className="edu-institution">{edu.institution}</div>
                    {edu.university && <div className="edu-university">{edu.university}</div>}
                  </div>
                  <div className="edu-meta">
                    {edu.duration && (
                      <span className="duration-badge">
                        <IconGraduation width="15" height="15" />
                        <span>{edu.duration}</span>
                      </span>
                    )}
                    {edu.score_value && (
                      <span className="score-badge">
                        {edu.score_label ? `${edu.score_label}: ` : ''}
                        {edu.score_value}
                      </span>
                    )}
                  </div>
                </div>

                {edu.highlights?.length > 0 && (
                  <ul className="bullet-list" style={{ marginTop: '0.85rem' }}>
                    {edu.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
