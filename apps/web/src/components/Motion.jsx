import React, { useEffect, useRef } from 'react';
import { animate, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

const SPRING = { stiffness: 120, damping: 18, mass: 0.6 };

/** Leans gently towards the mouse, wherever it is on the page. */
export const Tilt = ({ children, className = '', max = 7 }) => {
  const ref = useRef(null);
  const still = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), SPRING);
  const rotateY = useSpring(useMotionValue(0), SPRING);

  useEffect(() => {
    if (still || !window.matchMedia('(hover: hover)').matches) return undefined;
    const onMove = (e) => {
      const box = ref.current.getBoundingClientRect();
      if (box.bottom < 0 || box.top > window.innerHeight) return;
      const clamp = (n) => Math.max(-1, Math.min(1, n));
      rotateY.set(clamp((e.clientX - box.left - box.width / 2) / window.innerWidth) * max * 1.6);
      rotateX.set(clamp((box.top + box.height / 2 - e.clientY) / window.innerHeight) * max);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [still, max, rotateX, rotateY]);

  return (
    <motion.div ref={ref} className={className} style={{ rotateX, rotateY, transformPerspective: 1100 }}>
      {children}
    </motion.div>
  );
};

/** A number that rolls to its new value whenever it changes. */
export const RollingNumber = ({ value, format }) => {
  const ref = useRef(null);
  const last = useRef(value);
  const still = useReducedMotion();

  useEffect(() => {
    const show = (n) => {
      last.current = n;
      if (ref.current) ref.current.textContent = format(Math.round(n));
    };
    if (still) {
      show(value);
      return undefined;
    }
    const run = animate(last.current, value, { duration: 0.5, ease: 'easeOut', onUpdate: show });
    return () => run.stop();
  }, [value, format, still]);

  return <span ref={ref}>{format(value)}</span>;
};
