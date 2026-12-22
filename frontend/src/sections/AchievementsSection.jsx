import Reveal from '../components/Reveal';
import { IconAward, IconExternal } from '../components/Icons';

export default function AchievementsSection({ achievements }) {
  if (!achievements?.length) return null;

  return (
    <section id="achievements" className="portfolio-section section-alt" tabIndex={-1}>
      <div className="container">
        <Reveal>
          <header className="section-header">
            <div className="section-eyebrow">Achievements &amp; Certifications</div>
            <h2 className="section-title">Hackathons &amp; Verified Learning</h2>
            <p className="section-subtitle">
              Certifications and hackathon participation documented on my resume.
            </p>
          </header>
        </Reveal>

        <div className="achievements-grid">
          {achievements.map((item, idx) => (
            <Reveal key={item.id} delay={(idx % 3) * 80}>
              <article className="surface-card achievement-card">
                <div className="achievement-top">
                  <span className={`chip ${idx % 2 === 0 ? 'chip-gold' : 'chip-teal'}`}>
                    <IconAward width="14" height="14" />
                    <span>{item.category}</span>
                  </span>
                  {item.date_label && <span className="tech-tag">{item.date_label}</span>}
                </div>

                <div>
                  <h3 className="achievement-title">{item.title}</h3>
                  <div className="achievement-issuer">{item.issuer}</div>
                </div>

                {item.description && <p className="achievement-desc">{item.description}</p>}

                {item.credential_url && (
                  <a
                    href={item.credential_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-detail-trigger"
                    style={{ marginTop: 'auto' }}
                  >
                    <span>View Credential</span>
                    <IconExternal width="14" height="14" />
                  </a>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
