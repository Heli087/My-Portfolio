import { useCallback, useEffect, useMemo, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AboutSection from '../sections/AboutSection';
import EducationSection from '../sections/EducationSection';
import SkillsSection from '../sections/SkillsSection';
import ToolsSection from '../sections/ToolsSection';
import ProjectsSection from '../sections/ProjectsSection';
import AchievementsSection from '../sections/AchievementsSection';
import ContactSection from '../sections/ContactSection';
import { publicApi } from '../services/api';

export default function PortfolioPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeSection, setActiveSection] = useState('about');

  const loadPortfolio = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const bundle = await publicApi.getPortfolio();
      setData(bundle);
    } catch (err) {
      setError(err.message || 'Unable to load portfolio data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPortfolio();
  }, [loadPortfolio]);

  // Starts directly with About — no Home link
  const navItems = useMemo(() => {
    const items = [
      { id: 'about', label: 'About' },
      { id: 'education', label: 'Education' },
      { id: 'skills', label: 'Skills' },
      { id: 'tools', label: 'Tools' },
      { id: 'projects', label: 'Projects' },
    ];
    if (data?.achievements?.length > 0) {
      items.push({ id: 'achievements', label: 'Achievements' });
    }
    items.push({ id: 'contact', label: 'Contact' });
    return items;
  }, [data?.achievements?.length]);

  const handleNavigate = useCallback((sectionId) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    setActiveSection(sectionId);
    const header = document.querySelector('.site-header');
    const offset = header ? header.getBoundingClientRect().height + 4 : 74;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', `#${sectionId}`);
    }
    target.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (!data) return;

    const sectionEls = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (typeof CSS !== 'undefined' && CSS.supports && CSS.supports('scroll-target-group: auto')) {
      const syncAria = () => {
        const currentLink = document.querySelector('.desktop-nav a:target-current');
        if (currentLink) {
          const id = currentLink.getAttribute('href')?.replace('#', '');
          if (id) setActiveSection(id);
        }
      };
      syncAria();
      document.addEventListener('scrollend', syncAria, { passive: true });
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible[0]?.target?.id) {
            setActiveSection(visible[0].target.id);
          }
        },
        { rootMargin: '-28% 0px -55% 0px', threshold: [0, 0.25, 0.5] }
      );
      sectionEls.forEach((el) => observer.observe(el));
      return () => {
        document.removeEventListener('scrollend', syncAria);
        observer.disconnect();
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-32% 0px -55% 0px', threshold: 0 }
    );
    sectionEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [data, navItems]);

  if (loading) {
    return (
      <div className="page-loader" role="status" aria-live="polite">
        <div>
          <div className="loader-monogram">HP</div>
          <p style={{ margin: 0, fontWeight: 500 }}>Loading Heli&apos;s Portfolio...</p>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="page-loader">
        <div className="surface-card" style={{ maxWidth: '460px' }}>
          <div className="loader-monogram">HP</div>
          <h1 style={{ fontFamily: 'var(--font-display)', marginTop: 0 }}>Could not load portfolio</h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            {error || 'Please verify that the Python FastAPI backend is running on port 8000.'}
          </p>
          <button type="button" className="btn btn-primary" onClick={loadPortfolio}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        navItems={navItems}
        activeSection={activeSection}
        onNavigate={handleNavigate}
        profile={data.profile}
      />

      <main id="main-content">
        <AboutSection
          profile={data.profile}
          education={data.education}
          projects={data.projects}
        />
        <EducationSection education={data.education} />
        <SkillsSection skills={data.skills} />
        <ToolsSection tools={data.tools} />
        <ProjectsSection projects={data.projects} />
        <AchievementsSection achievements={data.achievements} />
        <ContactSection profile={data.profile} />
      </main>

      <Footer profile={data.profile} onNavigate={handleNavigate} />
    </>
  );
}
