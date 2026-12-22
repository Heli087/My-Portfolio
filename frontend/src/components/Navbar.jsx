import { useEffect, useState } from 'react';
import ThemeToggle from './ThemeToggle';
import { IconClose, IconGitHub, IconLinkedIn, IconMail, IconMenu, IconPhone } from './Icons';

export default function Navbar({ navItems, activeSection, onNavigate, profile }) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Prevent background scroll when mobile menu drawer is open
  useEffect(() => {
    if (!drawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [drawerOpen]);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setDrawerOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container header-inner">
          <a
            href="#about"
            className="brand-mark"
            onClick={(e) => handleLinkClick(e, 'about')}
            aria-label="Heli Parmar — Back to top"
          >
            <span className="brand-badge" aria-hidden="true">HP</span>
            <span className="brand-text">
              <span className="brand-name">{profile?.full_name || 'Heli Parmar'}</span>
              <span className="brand-sub">Portfolio</span>
            </span>
          </a>

          {/* Single-row sticky horizontal navigation — NO dropdown menus */}
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav-link ${isActive ? 'target-current' : ''}`}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={(e) => handleLinkClick(e, item.id)}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="header-actions">
            <ThemeToggle />
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
            >
              <IconMenu width="21" height="21" />
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div
          className="mobile-drawer-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <aside
            id="mobile-nav-drawer"
            className="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
          >
            <div className="mobile-drawer-header">
              <div className="brand-mark">
                <span className="brand-badge" aria-hidden="true">HP</span>
                <span className="brand-name">{profile?.full_name || 'Heli Parmar'}</span>
              </div>
              <button
                type="button"
                className="icon-link-btn"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
              >
                <IconClose />
              </button>
            </div>

            <nav className="mobile-drawer-nav" aria-label="Mobile sections">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`mobile-nav-link ${activeSection === item.id ? 'is-active' : ''}`}
                  aria-current={activeSection === item.id ? 'true' : undefined}
                  onClick={(e) => handleLinkClick(e, item.id)}
                >
                  <span>{item.label}</span>
                </a>
              ))}
            </nav>

            {profile && (
              <div className="mobile-drawer-footer">
                <a href={`mailto:${profile.email}`} className="mobile-drawer-contact">
                  <IconMail />
                  <span>{profile.email}</span>
                </a>
                <a href={`tel:${profile.phone}`} className="mobile-drawer-contact">
                  <IconPhone />
                  <span>{profile.phone_display || profile.phone}</span>
                </a>
                <a
                  href={profile.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mobile-drawer-contact"
                >
                  <IconLinkedIn />
                  <span>LinkedIn</span>
                </a>
                {profile.github_url && (
                  <a
                    href={profile.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mobile-drawer-contact"
                  >
                    <IconGitHub />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
