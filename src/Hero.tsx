import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { CountUp, MaskLine } from './motion';
import { FiGlobe } from 'react-icons/fi';
import { NAV_ITEMS, RESUME_URL } from './nav';
import { FiDownload } from 'react-icons/fi';
import { SOCIALS } from './socials';

interface HeroProps {
  onScrollTo: (id: string) => void;
}

/**
 * Drop a portrait at public/portrait.jpg (tall crop, dark background works best).
 * Until then, the centre of the hero stays empty.
 */
const PORTRAIT_SRC = '/portrait.jpg';

const STATUS_LINES = [
  'shipping KMP modules',
  'reviewing pull requests',
  'debating biriyani rankings',
  'watching Tamil cinema',
  'optimizing Gradle builds',
];

const STATS = [
  { num: '7+', label: ['Years', 'experience'] },
  { num: '3', label: ['Platforms,', 'one codebase'] },
  { num: '50%', label: ['Less dev time', 'with shared KMP'] },
];


const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.7, ease: [0.2, 0.7, 0.2, 1] as const },
});

export default function Hero({ onScrollTo }: HeroProps) {
  const [statusIdx, setStatusIdx] = useState(0);
  const [hasPortrait, setHasPortrait] = useState(true);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const wordY = useTransform(scrollYProgress, [0, 1], ['0%', '45%']);
  const wordScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const wordOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);

  useEffect(() => {
    const id = setInterval(() => setStatusIdx((i) => (i + 1) % STATUS_LINES.length), 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <div ref={heroRef} className={`hero ${hasPortrait ? "" : "no-portrait"}`}>
      <div className="container hero-top">
        <div className="hero-role eyebrow">
          <div className="red">Member Technical Staff</div>
          <div style={{ color: 'var(--text-2)' }}>Zoho · Since 2019</div>
        </div>
        <nav className="hero-links" aria-label="Sections">
          {NAV_ITEMS.map((item) => (
            <button key={item.id} onClick={() => onScrollTo(item.id)}>
              {item.label}
            </button>
          ))}
        </nav>
        <div className="hero-avail eyebrow" style={{ color: 'var(--text-2)' }}>
          <span className="live-dot" aria-hidden /> Open to conversations <span className="spark twinkle">✦</span>
        </div>
      </div>

      <div className="hero-stage">
        {/* The giant backdrop word — SVG textLength makes it span the container exactly */}
        <motion.div
          className="hero-word"
          style={{ y: wordY, scale: wordScale, opacity: wordOpacity }}
          aria-hidden
          initial={{ clipPath: 'inset(100% -5% -20% -5%)', y: 40 }}
          animate={{ clipPath: 'inset(-20% -5% -20% -5%)', y: 0 }}
          transition={{ duration: 1.2, ease: [0.7, 0, 0.2, 1] }}
        >
          <svg viewBox="0 0 1000 330" preserveAspectRatio="xMidYMin meet">
            <text x="0" y="318" fontSize="412" textLength="1000" lengthAdjust="spacing">
              HELLO!
            </text>
          </svg>
        </motion.div>

        {hasPortrait && (
        <motion.div
          className="hero-portrait"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <img src={PORTRAIT_SRC} alt="Prashanth Sridhar" onError={() => setHasPortrait(false)} />
        </motion.div>
        )}

        <motion.div className="container hero-grid" style={{ y: contentY }}>
          <div className="hero-left">
            <motion.div className="hero-hello" {...rise(0.35)}>
              this is
            </motion.div>
            <h1 className="h-display hero-name">
              <MaskLine delay={0.5}>Prashanth</MaskLine>
              <MaskLine delay={0.62}>Sridhar</MaskLine>
            </h1>
            <motion.div className="hero-title" {...rise(0.55)}>
              Multiplatform Engineer
              <br />& KMP Architect
            </motion.div>
            <motion.p className="hero-bio" {...rise(0.65)}>
              I build the shared Kotlin Multiplatform framework that powers{' '}
              <a href="https://www.zoho.com/projects/" target="_blank" rel="noreferrer">
                Zoho Projects
              </a>{' '}
              across Android, iOS &amp; Desktop. 7+ years crafting scalable mobile systems, now with AI in the loop — fuelled by filter
              coffee and AR Rahman playlists.
            </motion.p>
            <motion.div className="hero-cta" {...rise(0.72)}>
              <a className="btn" href={RESUME_URL} download>
                Download Resume <FiDownload size={14} />
              </a>
              <button className="btn btn-ghost" onClick={() => onScrollTo('contact')}>
                Get in touch
              </button>
            </motion.div>
            <motion.div className="hero-meta" {...rise(0.8)}>
              <span className="hero-loc eyebrow">
                <FiGlobe className="red" size={14} /> Coimbatore, India
              </span>
              <div className="hero-socials">
                {SOCIALS.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
                    {s.icon}
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="hero-right">
            <motion.div className="hero-motto" {...rise(0.6)}>
              <span className="icon-circle spin-slow">✦</span>
              <div>
                Compile once,
                <br />
                run everywhere.
                <div className="hero-status" aria-live="polite">
                  <b>now:</b>{' '}
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={statusIdx}
                      style={{ display: 'inline-block' }}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25 }}
                    >
                      {STATUS_LINES[statusIdx]}
                    </motion.span>
                  </AnimatePresence>
                  <span className="cursor" />
                </div>
              </div>
            </motion.div>

            <motion.div className="stats" {...rise(0.75)}>
              {STATS.map((s) => (
                <div key={s.num} className="stat">
                  <span className="stat-num">
                    <CountUp value={s.num} delay={0.8} />
                  </span>
                  <span className="stat-label">
                    {s.label[0]}
                    <br />
                    {s.label[1]}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
