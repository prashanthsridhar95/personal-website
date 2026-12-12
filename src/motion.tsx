import { useEffect, useRef, useState, type ReactNode } from 'react';
import { EASE } from './anim';
import { animate, motion, useInView, useReducedMotion, useScroll, useSpring } from 'framer-motion';

/** Thin red bar at the very top that tracks scroll progress. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden />;
}

/** Counts from 0 up to the number inside `value` (keeps prefix/suffix like "+" or "%"). */
export function CountUp({ value, delay = 0 }: { value: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const match = value.match(/^(\D*)(\d+)(.*)$/);
  const target = match ? Number(match[2]) : 0;
  const [n, setN] = useState(reduce || !match ? target : 0);

  useEffect(() => {
    if (!inView || reduce || !target) return;
    const controls = animate(0, target, {
      duration: 1.4,
      delay,
      ease: EASE,
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, target, delay]);

  if (!match) return <span ref={ref}>{value}</span>;
  return (
    <span ref={ref}>
      {match[1]}
      {n}
      {match[3]}
    </span>
  );
}

/** Text line that slides up from behind a mask. */
export function MaskLine({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  // Observe the (unclipped) wrapper: the inner text starts hidden inside the mask,
  // so the browser would never report it as visible.
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  return (
    <span ref={ref} className="mask-line">
      <motion.span
        style={{ display: 'inline-block' }}
        initial={{ y: '105%' }}
        animate={inView ? { y: 0 } : { y: '105%' }}
        transition={{ delay, duration: 0.85, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/** Section heading whose text slides up from a mask when scrolled into view. */
export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="h-section">
      <MaskLine>{children}</MaskLine>
    </h2>
  );
}

/** Horizontal rule that draws itself in when scrolled into view. */
export function DrawRule() {
  return (
    <motion.div
      className="rule"
      style={{ transformOrigin: 'left' }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.1, ease: EASE }}
    />
  );
}
