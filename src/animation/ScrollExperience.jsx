import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ScrollExperience = () => {
  useLayoutEffect(() => {
    const root = document.querySelector('.site-shell');
    if (!root) return undefined;

    const context = gsap.context(() => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduceMotion) return;

      const isMobile = window.matchMedia('(max-width: 800px)').matches;
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      intro
        .from('.hero-kicker', { y: 18, opacity: 0, duration: .7 })
        .from('.hero-char', { yPercent: 110, opacity: 0, duration: .9, stagger: .035, ease: 'power4.out' }, '-=.25')
        .from('.hero-lede, .hero-actions', { y: 24, opacity: 0, duration: .7, stagger: .12 }, '-=.45')
        .from('.hero-image-wrap', { clipPath: 'inset(0 0 100% 0)', scale: 1.08, duration: 1.15 }, '-=.8')
        .from('.hero-image-label, .hero-note', { scale: .8, opacity: 0, duration: .6, stagger: .12 }, '-=.55');

      gsap.to('.hero-image-wrap', {
        yPercent: isMobile ? -8 : 14,
        rotate: isMobile ? 2 : -1,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 },
      });
      gsap.to('.hero-grid', {
        yPercent: -12,
        opacity: .35,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: '85% top', scrub: 1 },
      });
      gsap.to('.orb', {
        xPercent: 25,
        yPercent: 30,
        scale: 1.35,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.4 },
      });

      gsap.utils.toArray('.scroll-reveal').forEach((element) => {
        gsap.from(element, {
          y: 42,
          opacity: 0,
          duration: .9,
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 84%', once: true },
        });
      });
      gsap.utils.toArray('.section-heading').forEach((element) => {
        gsap.from(element, {
          clipPath: 'inset(0 0 100% 0)',
          y: 18,
          duration: 1,
          ease: 'power4.out',
          scrollTrigger: { trigger: element, start: 'top 82%', once: true },
        });
      });
      gsap.utils.toArray('.image-reveal').forEach((element) => {
        gsap.from(element, {
          clipPath: 'inset(0 100% 0 0)',
          scale: 1.12,
          duration: 1.2,
          ease: 'power4.inOut',
          scrollTrigger: { trigger: element, start: 'top 85%', once: true },
        });
      });
      gsap.to('.marquee-track', {
        xPercent: -18,
        ease: 'none',
        scrollTrigger: { trigger: '.marquee', start: 'top bottom', end: 'bottom top', scrub: 1 },
      });
      gsap.utils.toArray('.work-stage-image').forEach((element) => {
        gsap.to(element, {
          yPercent: 6,
          scale: 1.06,
          ease: 'none',
          scrollTrigger: {
            trigger: '.work-list',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      });
      ScrollTrigger.refresh();
    }, root);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    return () => {
      window.removeEventListener('load', refresh);
      context.revert();
    };
  }, []);

  return null;
};

export default ScrollExperience;
