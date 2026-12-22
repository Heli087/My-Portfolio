import { IconArrowUp } from './Icons';

export default function Footer({ profile, onNavigate }) {
  const year = new Date().getFullYear();

  const handleBackToTop = () => {
    if (onNavigate) {
      onNavigate('about');
    } else {
      const prefersReduced =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', '#about');
      }
    }
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-bottom">
          <span>© {year} {profile.full_name}.</span>
          <button
            type="button"
            className="btn btn-secondary btn-sm back-to-top-btn"
            onClick={handleBackToTop}
            aria-label="Back to top"
          >
            <IconArrowUp width="15" height="15" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
