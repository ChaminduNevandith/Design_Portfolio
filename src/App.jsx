import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import ScrollExperience from './animation/ScrollExperience';
import ScrollChapters from './components/ScrollChapters';
import Cursor from './components/Cursor';
import Privacy from './pages/Privacy';
import License from './pages/License';
import { normalizePath } from './utils/navigation';
import './App.css';

const getPathname = () => normalizePath(window.location.pathname);

function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [pathname, setPathname] = useState(getPathname);

  useEffect(() => {
    const handleScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onPopState = () => setPathname(getPathname());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (pathname === '/') document.title = 'Chamindu Nevandith — UI/UX Designer & Software Developer';
  }, [pathname]);

  if (pathname === '/privacy') {
    return (
      <div className="site-shell legal-shell">
        <Cursor />
        <Privacy />
      </div>
    );
  }

  if (pathname === '/license') {
    return (
      <div className="site-shell legal-shell">
        <Cursor />
        <License />
      </div>
    );
  }

  return (
    <div className="site-shell">
      <div className="scroll-progress" style={{ transform: `scaleX(${scrollProgress / 100})` }} aria-hidden="true" />
      <ScrollExperience />
      <ScrollChapters />
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
