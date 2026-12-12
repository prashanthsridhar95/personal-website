import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiDownload } from 'react-icons/fi';
import { NAV_ITEMS, RESUME_URL } from './nav';

/** Slim sticky bar that slides in once the hero has scrolled away. */
export default function Nav({ onScrollTo }: { onScrollTo: (id: string) => void }) {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    onScrollTo(id);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.header
          className="nav"
          initial={{ y: -64 }}
          animate={{ y: 0 }}
          exit={{ y: -64 }}
          transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <div className="container nav-inner">
            <button className="nav-logo" onClick={() => go('hero')} aria-label="Prashanth Sridhar — back to top">
              PS<span className="red">.</span>
            </button>
            <nav className="nav-links" aria-label="Sections">
              {NAV_ITEMS.map((item) => (
                <button key={item.id} onClick={() => go(item.id)}>
                  {item.label}
                </button>
              ))}
              <a className="nav-resume" href={RESUME_URL} download>
                Resume <FiDownload size={12} />
              </a>
            </nav>
            <button
              className="nav-burger"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
          </div>
          <AnimatePresence>
            {open && (
              <motion.nav
                className="nav-mobile"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                style={{ overflow: 'hidden' }}
              >
                {NAV_ITEMS.map((item, i) => (
                  <button key={item.id} onClick={() => go(item.id)}>
                    <span>0{i + 1}</span>
                    {item.label}
                  </button>
                ))}
                <a className="btn" href={RESUME_URL} download style={{ marginTop: 16 }}>
                  Download Resume <FiDownload size={14} />
                </a>
              </motion.nav>
            )}
          </AnimatePresence>
        </motion.header>
      )}
    </AnimatePresence>
  );
}
