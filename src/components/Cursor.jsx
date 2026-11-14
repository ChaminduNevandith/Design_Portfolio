import { useEffect } from 'react';
import gsap from 'gsap';

const Cursor = () => {
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return undefined;
    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    if (!dot || !ring) return undefined;
    const moveDot = gsap.quickTo(dot, 'x', { duration: .12, ease: 'power3' });
    const moveDotY = gsap.quickTo(dot, 'y', { duration: .12, ease: 'power3' });
    const moveRing = gsap.quickTo(ring, 'x', { duration: .35, ease: 'power3' });
    const moveRingY = gsap.quickTo(ring, 'y', { duration: .35, ease: 'power3' });
    const onMove = ({ clientX, clientY }) => {
      moveDot(clientX); moveDotY(clientY); moveRing(clientX); moveRingY(clientY);
    };
    const onOver = ({ target }) => {
      if (target.closest('a, button, .work-row')) ring.classList.add('is-hovering');
    };
    const onOut = ({ target }) => {
      if (target.closest('a, button, .work-row')) ring.classList.remove('is-hovering');
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerover', onOver);
    window.addEventListener('pointerout', onOut);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerover', onOver);
      window.removeEventListener('pointerout', onOut);
    };
  }, []);

  return <><div className="cursor-dot" aria-hidden="true" /><div className="cursor-ring" aria-hidden="true" /></>;
};

export default Cursor;
