import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ScrollExperience = () => {
  useLayoutEffect(() => {
    const root = document.querySelector('.site-shell');
    if (!root) return undefined;

    let cancelled = false;
    const context = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      intro
        .from('[data-hero-kicker]', { y: 18, opacity: 0, duration: 0.7 })
        .from('[data-hero-word-inner]', { yPercent: 112, opacity: 0, duration: 1.05, stagger: 0.075, ease: 'power4.out' }, '-=0.35')
        .from('[data-hero-lede], [data-hero-actions]', { y: 24, opacity: 0, duration: 0.75, stagger: 0.12 }, '-=0.6')
        .from('[data-hero-media]', { clipPath: 'inset(0 0 100% 0)', scale: 1.06, duration: 1.2, ease: 'power4.inOut' }, '-=0.95')
        .from('[data-hero-badge], [data-hero-scroll]', { opacity: 0, scale: 0.9, duration: 0.6, stagger: 0.1 }, '-=0.65');

      gsap.to('[data-hero-ghost]', {
        yPercent: -18,
        xPercent: 4,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 },
      });
      gsap.to('[data-hero-media]', {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 },
      });
      gsap.to('[data-hero-copy]', {
        yPercent: -8,
        opacity: 0.45,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: '80% top', scrub: 1 },
      });

      // Continuous chapter storytelling: each section's ghost word rises and
      // dissolves across its full scroll range, linking one section to the next.
      gsap.utils.toArray('[data-chapter-drift]').forEach((element) => {
        const distance = Number(element.dataset.chapterDrift || 12);
        const section = element.closest('section') || element;
        gsap.timeline({
          scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1 },
        })
          .fromTo(element, { yPercent: distance, opacity: 0 }, { yPercent: 0, opacity: 0.85, ease: 'none', duration: 0.5 })
          .to(element, { yPercent: -distance, opacity: 0, ease: 'none', duration: 0.5 });
      });

      // Headings drift slowly in the opposite direction to the page, giving
      // every section a subtle layered depth while normal scrolling is kept.
      gsap.utils.toArray('[data-heading-drift]').forEach((element) => {
        gsap.fromTo(element, { yPercent: 7 }, {
          yPercent: -7,
          ease: 'none',
          scrollTrigger: {
            trigger: element.closest('section') || element,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      });

      // A hairline draws itself as each section arrives, then the next one takes over.
      gsap.utils.toArray('[data-section-rule]').forEach((rule) => {
        gsap.fromTo(rule, { scaleX: 0 }, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: rule.closest('section') || rule,
            start: 'top 88%',
            end: 'top 28%',
            scrub: 1,
          },
        });
      });

      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        gsap.from(element, {
          y: 34,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 86%', once: true },
        });
      });

      gsap.utils.toArray('[data-stagger]').forEach((group) => {
        gsap.from(Array.from(group.children), {
          y: 28,
          opacity: 0,
          duration: 0.75,
          stagger: 0.09,
          ease: 'power3.out',
          scrollTrigger: { trigger: group, start: 'top 84%', once: true },
        });
      });

      gsap.utils.toArray('[data-line-reveal]').forEach((element) => {
        gsap.from(element, {
          clipPath: 'inset(0 0 105% 0)',
          y: 20,
          duration: 1,
          ease: 'power4.out',
          scrollTrigger: { trigger: element, start: 'top 86%', once: true },
        });
      });

      gsap.utils.toArray('[data-image-reveal]').forEach((element) => {
        gsap.from(element, {
          clipPath: 'inset(0 100% 0 0)',
          scale: 1.08,
          duration: 1.15,
          ease: 'power4.inOut',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        });
      });

      gsap.utils.toArray('[data-parallax]').forEach((element) => {
        gsap.to(element, {
          yPercent: Number(element.dataset.parallax || -8),
          ease: 'none',
          scrollTrigger: {
            trigger: element.closest('section') || element,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      });

      gsap.utils.toArray('[data-work-media]').forEach((element) => {
        gsap.fromTo(element, { yPercent: -4 }, {
          yPercent: 4,
          ease: 'none',
          scrollTrigger: { trigger: element, start: 'top bottom', end: 'bottom top', scrub: 1 },
        });
      });

      gsap.to('[data-marquee]', {
        xPercent: -10,
        ease: 'none',
        scrollTrigger: { trigger: '.marquee', start: 'top bottom', end: 'bottom top', scrub: 1 },
      });

      ScrollTrigger.refresh();
    }, root);

    const refresh = () => { if (!cancelled) ScrollTrigger.refresh(); };
    window.addEventListener('load', refresh);
    if (document.fonts) document.fonts.ready.then(refresh);

    return () => {
      cancelled = true;
      window.removeEventListener('load', refresh);
      context.revert();
    };
  }, []);

  return null;
};

export default ScrollExperience;
