import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const TRAIL_COUNT = 5;
const interactiveSelector = 'a, button, summary, input, textarea, label, .work-item';

const Cursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const trailRefs = useRef([]);

  useEffect(() => {
    const canUseCursor = window.matchMedia('(pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)').matches;
    if (!canUseCursor) return undefined;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const trail = trailRefs.current.filter(Boolean);
    if (!dot || !ring) return undefined;

    document.documentElement.classList.add('custom-cursor');
    gsap.set([dot, ring, ...trail], { opacity: 0 });

    const moveDotX = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power3' });
    const moveDotY = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power3' });
    const moveRingX = gsap.quickTo(ring, 'x', { duration: 0.32, ease: 'power3' });
    const moveRingY = gsap.quickTo(ring, 'y', { duration: 0.32, ease: 'power3' });
    const rotateRing = gsap.quickTo(ring, 'rotation', { duration: 0.3, ease: 'power3' });
    const stretchRingX = gsap.quickTo(ring, 'scaleX', { duration: 0.25, ease: 'power3' });
    const stretchRingY = gsap.quickTo(ring, 'scaleY', { duration: 0.25, ease: 'power3' });
    const scaleDot = gsap.quickTo(dot, 'scale', { duration: 0.18, ease: 'power3' });

    const trailSetters = trail.map((node) => ({
      x: gsap.quickTo(node, 'x', { duration: 0.45, ease: 'power3' }),
      y: gsap.quickTo(node, 'y', { duration: 0.45, ease: 'power3' }),
      opacity: gsap.quickTo(node, 'opacity', { duration: 0.3, ease: 'power2' }),
    }));

    let last = null;
    let idleTimer = 0;

    const onMove = ({ clientX, clientY, target }) => {
      gsap.to([dot, ring], { opacity: 1, duration: 0.2, overwrite: 'auto' });
      ring.classList.toggle('is-hovering', Boolean(target.closest?.(interactiveSelector)));

      const dx = last ? clientX - last.x : 0;
      const dy = last ? clientY - last.y : 0;
      const speed = Math.min(Math.hypot(dx, dy), 70);
      const angle = speed > 1 ? (Math.atan2(dy, dx) * 180) / Math.PI : 0;

      moveDotX(clientX);
      moveDotY(clientY);
      moveRingX(clientX);
      moveRingY(clientY);
      rotateRing(angle);
      stretchRingX(1 + speed / 240);
      stretchRingY(1 - speed / 420);
      scaleDot(1 + speed / 280);

      trailSetters.forEach((setter, index) => {
        const lag = (index + 1) * 0.12;
        setter.x(clientX - dx * lag);
        setter.y(clientY - dy * lag);
        setter.opacity(Math.min(0.4, 0.12 + speed / 220));
      });

      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        trailSetters.forEach((setter) => setter.opacity(0));
        rotateRing(0);
        stretchRingX(1);
        stretchRingY(1);
        scaleDot(1);
      }, 140);

      last = { x: clientX, y: clientY };
    };

    const onDown = () => {
      ring.classList.remove('is-clicking');
      void ring.offsetWidth;
      ring.classList.add('is-clicking');
    };

    const onAnimationEnd = (event) => {
      if (event.target === ring) ring.classList.remove('is-clicking');
    };

    const onLeave = () => gsap.to([dot, ring, ...trail], { opacity: 0, duration: 0.2, overwrite: 'auto' });

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown);
    document.addEventListener('mouseleave', onLeave);
    ring.addEventListener('animationend', onAnimationEnd);

    return () => {
      window.clearTimeout(idleTimer);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      document.removeEventListener('mouseleave', onLeave);
      ring.removeEventListener('animationend', onAnimationEnd);
      gsap.killTweensOf([dot, ring, ...trail]);
      document.documentElement.classList.remove('custom-cursor');
    };
  }, []);

  return (
    <>
      {Array.from({ length: TRAIL_COUNT }, (_, index) => (
        <span
          className="cursor-trail-dot"
          key={index}
          ref={(node) => { trailRefs.current[index] = node; }}
          aria-hidden="true"
        />
      ))}
      <div className="cursor-ring" ref={ringRef} aria-hidden="true" />
      <div className="cursor-dot" ref={dotRef} aria-hidden="true" />
    </>
  );
};

export default Cursor;
