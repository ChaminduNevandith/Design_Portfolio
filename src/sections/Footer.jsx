import { ArrowUp } from 'lucide-react';
import RouteLink from '../components/RouteLink';

const Footer = () => (
  <footer className="footer">
    <div className="container footer-main">
      <a className="footer-mark" href="#home" aria-label="Chamindu Nevandith — back to top">CN<span>.</span></a>
      <button className="back-top" type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        Back to top <ArrowUp size={14} />
      </button>
    </div>
    <div className="container footer-bottom">
      <small>© {new Date().getFullYear()} Chamindu Nevandith.</small>
      <div className="footer-legal">
        <RouteLink to="/privacy">Privacy</RouteLink>
        <span aria-hidden="true">·</span>
        <RouteLink to="/license">License</RouteLink>
        <span className="footer-role mono">UI/UX Design · Software Development</span>
      </div>
    </div>
  </footer>
);

export default Footer;
