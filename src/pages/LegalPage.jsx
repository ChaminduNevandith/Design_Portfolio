import { ArrowUpRight } from 'lucide-react';
import RouteLink from '../components/RouteLink';

const LegalPage = ({ active, number, title, intro, updated, children }) => (
  <div className="legal-page">
    <header className="legal-topbar">
      <div className="container legal-topbar-inner">
        <RouteLink to="/" className="legal-brand" aria-label="Chamindu Nevandith — back to portfolio">
          CN<span>.</span>
        </RouteLink>
        <nav className="legal-nav" aria-label="Legal pages">
          <RouteLink to="/privacy" className={`legal-nav-link ${active === 'privacy' ? 'is-active' : ''}`} aria-current={active === 'privacy' ? 'page' : undefined}>
            Privacy
          </RouteLink>
          <RouteLink to="/license" className={`legal-nav-link ${active === 'license' ? 'is-active' : ''}`} aria-current={active === 'license' ? 'page' : undefined}>
            License
          </RouteLink>
          <RouteLink to="/" className="legal-home-link">
            Back to site <ArrowUpRight size={14} />
          </RouteLink>
        </nav>
      </div>
    </header>

    <main className="container legal-main">
      <header className="legal-hero">
        <p className="kicker">Legal / {number}</p>
        <h1 className="display legal-title">{title}</h1>
        <p className="section-copy">{intro}</p>
        <div className="legal-meta mono">
          <span>Last updated · {updated}</span>
          <span>Chamindu Nevandith</span>
        </div>
      </header>
      <span className="section-rule" aria-hidden="true" />
      <article className="legal-article">{children}</article>
    </main>

    <footer className="footer legal-footer">
      <div className="container footer-main">
        <RouteLink to="/" className="footer-mark" aria-label="Chamindu Nevandith — back to portfolio">CN<span>.</span></RouteLink>
        <nav className="footer-legal footer-legal--page" aria-label="Legal pages">
          <RouteLink to="/privacy" className={active === 'privacy' ? 'is-active' : ''}>Privacy</RouteLink>
          <span aria-hidden="true">·</span>
          <RouteLink to="/license" className={active === 'license' ? 'is-active' : ''}>License</RouteLink>
        </nav>
      </div>
      <div className="container footer-bottom">
        <small>© {new Date().getFullYear()} Chamindu Nevandith.</small>
        <span className="mono">UI/UX Design · Software Development</span>
      </div>
    </footer>
  </div>
);

export default LegalPage;
