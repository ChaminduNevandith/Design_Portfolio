import { useEffect, useRef, useState } from 'react';

const chapters = [
  { id: 'home', number: '01', label: 'Intro' },
  { id: 'about', number: '02', label: 'About' },
  { id: 'projects', number: '03', label: 'Work' },
  { id: 'skills', number: '04', label: 'Toolkit' },
  { id: 'experience', number: '05', label: 'Journey' },
  { id: 'contact', number: '06', label: 'Contact' },
];

const ScrollChapters = () => {
  const [active, setActive] = useState('home');
  const fillRef = useRef(null);
  const dotRef = useRef(null);
  const counterRef = useRef(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (fillRef.current) fillRef.current.style.transform = `scaleY(${progress})`;
      if (dotRef.current) dotRef.current.style.top = `${progress * 100}%`;
      const footer = document.querySelector('.footer');
      const footerInView = footer && footer.getBoundingClientRect().top < window.innerHeight - 8;
      if (counterRef.current) counterRef.current.style.opacity = footerInView ? '0' : '1';
      frame = 0;
    };
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(update); };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const sections = chapters.map((chapter) => document.getElementById(chapter.id)).filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]) setActive(visible[0].target.id);
    }, { rootMargin: '-32% 0px -48% 0px', threshold: [0, 0.2, 0.6] });

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const current = chapters.find((chapter) => chapter.id === active) || chapters[0];

  return (
    <>
      <div className="chapter-rail" aria-hidden="true">
        <div className="chapter-rail-line">
          <span className="chapter-rail-fill" ref={fillRef} />
        </div>
        {chapters.map((chapter) => (
          <span className={`chapter-rail-item ${active === chapter.id ? 'is-active' : ''}`} key={chapter.id}>
            <span className="chapter-rail-dot" />
            <span className="chapter-rail-label">{chapter.label}</span>
          </span>
        ))}
      </div>

      <div className="chapter-counter" ref={counterRef} aria-hidden="true">
        <span className="mono">{current.number} / {String(chapters.length).padStart(2, '0')}</span>
        <strong>{current.label}</strong>
      </div>
    </>
  );
};

export default ScrollChapters;
