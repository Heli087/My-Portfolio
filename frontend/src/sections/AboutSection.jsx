import Reveal from '../components/Reveal';
import { IconDownload, IconGlobe, IconGraduation, IconSparkles } from '../components/Icons';

export default function AboutSection({ profile, education, projects }) {
  const primaryEdu = education?.[0];
  const fullName = (profile.full_name || 'Heli Parmar').trim();
  const nameParts = fullName.split(/\s+/);
  const firstName = nameParts[0] || 'Heli';
  const lastName = nameParts.slice(1).join(' ');

  return (
    <section id="about" className="about-hero-section" tabIndex={-1} aria-label="About Heli Parmar">
      {/* Subtle atmospheric color washes */}
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="about-hero-grid">
          {/* Left editorial lead: Name + About Summary + Quick Academic Facts */}
          <div className="about-hero-main">
            {profile.status_badge && (
              <div className="hero-badge">
                <span className="hero-badge-dot" aria-hidden="true" />
                <span>{profile.status_badge}</span>
              </div>
            )}

            <p className="hero-welcome">{profile.hero_headline || "Welcome to Heli's Portfolio"}</p>

            <h1 className="about-hero-name">
              <span>{firstName}</span>
              {lastName && <span className="name-italic"> {lastName}</span>}
            </h1>

            <p className="about-hero-summary">{profile.about_summary}</p>

            <div className="about-fact-strip" aria-label="Key academic details">
              {primaryEdu?.score_value && (
                <div className="about-fact-item">
                  <span className="about-fact-value">{primaryEdu.score_value}</span>
                  <span className="about-fact-label">Overall CGPA</span>
                </div>
              )}
              {primaryEdu?.duration && (
                <div className="about-fact-item">
                  <span className="about-fact-value">
                    {primaryEdu.duration.replace('Expected Graduation: ', '')}
                  </span>
                  <span className="about-fact-label">Expected Graduation</span>
                </div>
              )}
              <div className="about-fact-item">
                <span className="about-fact-value">{projects?.length || 0}</span>
                <span className="about-fact-label">Portfolio Projects</span>
              </div>
              {profile.location && (
                <div className="about-fact-item">
                  <span className="about-fact-value">{profile.location}</span>
                  <span className="about-fact-label">Location</span>
                </div>
              )}
            </div>

            {profile.has_resume && (
              <div className="hero-resume-row">
                <a
                  href={profile.resume_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <IconDownload width="15" height="15" />
                  Download Resume PDF
                </a>
              </div>
            )}
          </div>

          {/* Right editorial profile card: Monogram + University + AI & Continuous Learning */}
          <aside className="about-hero-card" aria-label="Profile overview and learning focus">
            <div className="about-card-top">
              <div className="hero-monogram" aria-hidden="true">HP</div>
              <div className="about-card-meta">
                <div className="about-card-uni">
                  <IconGraduation width="15" height="15" />
                  <span>{primaryEdu?.university || 'Gujarat Technological University'}</span>
                </div>
                <div className="about-card-degree">
                  {primaryEdu?.degree || 'B.E. in Computer Science Engineering'}
                </div>
              </div>
            </div>

            {profile.about_highlights?.length > 0 && (
              <div className="about-card-section">
                <h2 className="about-card-heading">
                  <IconSparkles width="17" height="17" />
                  <span>AI &amp; Continuous Learning</span>
                </h2>
                <ul className="bullet-list">
                  {profile.about_highlights.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>

        {/* Clean balanced row for Core Strengths & Languages */}
        {(profile.strengths?.length > 0 || profile.languages?.length > 0) && (
          <div className="about-meta-row">
            {profile.strengths?.length > 0 && (
              <Reveal delay={60}>
                <div className="surface-card about-meta-card">
                  <h2 className="about-subhead">Core Strengths</h2>
                  <div className="chip-cloud">
                    {profile.strengths.map((strength, i) => (
                      <span key={i} className="chip chip-gold">
                        {strength}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            )}

            {profile.languages?.length > 0 && (
              <Reveal delay={120}>
                <div className="surface-card about-meta-card">
                  <h2 className="about-subhead">
                    <IconGlobe />
                    <span>Languages</span>
                  </h2>
                  <div className="chip-cloud">
                    {profile.languages.map((lang, i) => (
                      <span key={i} className="chip chip-teal">
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
