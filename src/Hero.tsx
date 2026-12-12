import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiGlobe } from 'react-icons/fi';
import { NAV_ITEMS } from './nav';
import { SOCIALS } from './socials';

interface HeroProps {
  onScrollTo: (id: string) => void;
}

/**
 * Drop a portrait at public/portrait.jpg (tall crop, dark background works best).
 * Until then, the hero falls back to an outlined monogram.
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

  useEffect(() => {
    const id = setInterval(() => setStatusIdx((i) => (i + 1) % STATUS_LINES.length), 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="hero">
      <div className="container hero-top">
        <div className="hero-role eyebrow">
          <div className="red">Mobile Platform Engineer</div>
          <div style={{ color: 'var(--text-2)' }}>KMP Architect · Zoho</div>
        </div>
        <nav className="hero-links" aria-label="Sections">
          {NAV_ITEMS.map((item) => (
            <button key={item.id} onClick={() => onScrollTo(item.id)}>
              {item.label}
            </button>
          ))}
        </nav>
        <div className="hero-avail eyebrow" style={{ color: 'var(--text-2)' }}>
          Open to conversations <span className="spark">✦</span>
        </div>
      </div>

      <div className="hero-stage">
        {/* The giant backdrop word — SVG textLength makes it span the container exactly */}
        <motion.div
          className="hero-word"
          aria-hidden
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <svg viewBox="0 0 1000 300" preserveAspectRatio="xMidYMin meet">
            <text x="0" y="262" fontSize="330" textLength="1000" lengthAdjust="spacingAndGlyphs">
              PORTFOLIO
            </text>
          </svg>
        </motion.div>

        <motion.div
          className="hero-portrait"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
        >
          {hasPortrait ? (
            <img src={PORTRAIT_SRC} alt="Prashanth Sridhar" onError={() => setHasPortrait(false)} />
          ) : (
            <div className="hero-monogram" aria-hidden>
              <span>PS</span>
            </div>
          )}
        </motion.div>

        <div className="container hero-grid">
          <div className="hero-left">
            <motion.div className="hero-hello" {...rise(0.35)}>
              Hello, I'm
            </motion.div>
            <motion.h1 className="h-display hero-name" {...rise(0.45)}>
              Prashanth
              <br />
              Sridhar
            </motion.h1>
            <motion.div className="hero-title" {...rise(0.55)}>
              Mobile Platform Engineer
              <br />& KMP Architect
            </motion.div>
            <motion.p className="hero-bio" {...rise(0.65)}>
              I build the shared Kotlin Multiplatform framework that powers{' '}
              <a href="https://www.zoho.com/projects/" target="_blank" rel="noreferrer">
                Zoho Projects
              </a>{' '}
              across Android, iOS &amp; Desktop. 7+ years crafting scalable mobile systems — fuelled by filter
              coffee and AR Rahman playlists.
            </motion.p>
            <motion.div className="hero-meta" {...rise(0.75)}>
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
              <span className="icon-circle">✦</span>
              <div>
                Compile once,
                <br />
                run everywhere.
                <div className="hero-status" aria-live="polite">
                  <b>now:</b> {STATUS_LINES[statusIdx]}
                  <span className="cursor" />
                </div>
              </div>
            </motion.div>

            <motion.div className="stats" {...rise(0.75)}>
              {STATS.map((s) => (
                <div key={s.num} className="stat">
                  <span className="stat-num">{s.num}</span>
                  <span className="stat-label">
                    {s.label[0]}
                    <br />
                    {s.label[1]}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
