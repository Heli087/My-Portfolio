import Reveal from '../components/Reveal';
import { IconGitHub, IconLinkedIn, IconMail, IconPhone } from '../components/Icons';

export default function ContactSection({ profile }) {
  return (
    <section id="contact" className="portfolio-section" tabIndex={-1}>
      <div className="container">
        <Reveal>
          <header className="section-header" style={{ maxWidth: '640px', marginInline: 'auto', textAlign: 'center' }}>
            <div className="section-eyebrow" style={{ justifyContent: 'center' }}>Contact</div>
            <h2 className="section-title">Let&apos;s Connect</h2>
            <p className="section-subtitle">
              Open to software development opportunities and thoughtful collaborations. Reach out directly through any of the channels below.
            </p>
          </header>
        </Reveal>

        <Reveal delay={80}>
          <div className="contact-cards-grid">
            <a href={`mailto:${profile.email}`} className="surface-card contact-card">
              <span className="icon-tile">
                <IconMail />
              </span>
              <div className="contact-item-body">
                <div className="contact-item-label">Email</div>
                <div className="contact-item-value">{profile.email}</div>
              </div>
            </a>

            <a href={`tel:${profile.phone}`} className="surface-card contact-card">
              <span className="icon-tile icon-tile-teal">
                <IconPhone />
              </span>
              <div className="contact-item-body">
                <div className="contact-item-label">Phone</div>
                <div className="contact-item-value">{profile.phone_display || profile.phone}</div>
              </div>
            </a>

            <a
              href={profile.linkedin_url}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-card contact-card"
            >
              <span className="icon-tile">
                <IconLinkedIn />
              </span>
              <div className="contact-item-body">
                <div className="contact-item-label">LinkedIn</div>
                <div className="contact-item-value">{profile.linkedin_url}</div>
              </div>
            </a>

            {profile.github_url && (
              <a
                href={profile.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card contact-card"
              >
                <span className="icon-tile icon-tile-teal">
                  <IconGitHub />
                </span>
                <div className="contact-item-body">
                  <div className="contact-item-label">GitHub</div>
                  <div className="contact-item-value">{profile.github_url}</div>
                </div>
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
