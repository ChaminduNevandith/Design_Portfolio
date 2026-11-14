import { ArrowUp } from 'lucide-react';

const Footer = () => <footer className="footer">
  <div className="section-wrap footer-row">
    <small>© {new Date().getFullYear()} Chamindu Nevandith · Designed with simplicity in mind.</small>
    <button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top <ArrowUp size={14} /></button>
  </div>
</footer>;

export default Footer;
