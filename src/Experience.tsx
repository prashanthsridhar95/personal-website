import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { stagger, popIn, slideIn } from './anim';
import { SectionTitle } from './motion';
import { FiChevronRight, FiSearch, FiLayers, FiCode, FiSend, FiTrendingUp } from 'react-icons/fi';

const ROLES = [
  {
    title: 'Multiplatform Engineer & KMP Architect',
    period: '2022 – Now',
    current: true,
    highlights: [
      "Built the Multi-Product KMP SDK — a config-driven engine powering Zoho's multi-product suite across mobile, macOS & Windows. Products onboard via JSON config without touching platform code.",
      'Own the Kotlin Multiplatform architecture powering Zoho Projects across Android, iOS & Desktop.',
      'Drive cross-platform decisions — API layer, persistence (SQLDelight), and shared business logic.',
      'Define technical direction for the mobile org; mentor junior engineers on platform design.',
    ],
  },
  {
    title: 'Technology Specialist',
    period: '2020 – 2022',
    highlights: [
      'Led development of high-impact modules — Gantt Chart and Spreadsheet View.',
      'Built org-wide reusable UI components adopted across multiple Zoho Android apps.',
      'Introduced Jetpack Compose into the codebase; championed modern Android practices.',
    ],
  },
  {
    title: 'Android Engineer',
    period: '2019 – 2020',
    highlights: [
      'Started as a fresh grad — shipped production features for Zoho Projects Android within weeks.',
      'Shipped Global Search across tasks, issues, and milestones.',
      'Earned trust fast. Took ownership of critical modules by end of first year.',
    ],
  },
];

const SKILLS = [
  'Kotlin',
  'Java',
  'C / C++',
  'KMP / KMM',
  'Jetpack Compose',
  'Android SDK',
  'SQLDelight',
  'Room',
  'SQLite',
  'Retrofit',
  'Dagger / Hilt',
  'ViewModel',
  'LiveData',
  'Data Binding',
  'MVVM · MVI · MVP',
  'Clean Architecture',
  'Gradle',
  'Git',
  'REST APIs',
  'Espresso · JUnit',
  'l10n / i18n',
  'Design Patterns',
  'AI-Assisted Dev (Claude)',
];

const PROCESS = [
  { icon: <FiSearch size={17} />, title: 'Discover', text: 'Understand the product, its users, and the platform constraints.' },
  { icon: <FiLayers size={17} />, title: 'Architect', text: 'Draw module boundaries, data flow, and the shared API surface.' },
  { icon: <FiCode size={17} />, title: 'Build', text: 'Shared Kotlin first, thin platform glue, tests alongside — with Claude as my AI pair programmer.' },
  { icon: <FiSend size={17} />, title: 'Ship', text: 'Review, tune the Gradle build, and release across every platform.' },
  { icon: <FiTrendingUp size={17} />, title: 'Evolve', text: 'Measure, refactor, mentor — and scale it to the next product.' },
];

const fade = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6, ease: [0.2, 0.7, 0.2, 1] as const },
};

export default function Experience() {
  const [open, setOpen] = useState(0);

  return (
    <div className="band">
      {/* Experience & skills */}
      <motion.div className="band-col" {...fade}>
        <SectionTitle>Experience &amp; Skills</SectionTitle>

        <div className="sub">Member Technical Staff · Zoho · Feb 2019 – Present</div>
        <p className="roles-note">The roles I've played along the way</p>
        {ROLES.map((r, i) => {
          const isOpen = open === i;
          return (
            <div key={r.title} className={`role ${isOpen ? 'open' : ''}`}>
              <button className="role-head" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}>
                <span className="role-title">
                  <FiChevronRight className="chev" size={15} />
                  {r.title}
                </span>
                <span className="role-period">{r.period}</span>
                {r.current && (
                  <span className="role-co" style={{ paddingLeft: 25 }}>
                    <span className="now">Current</span>
                  </span>
                )}
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.ul
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ overflow: 'hidden' }}
                  >
                    {r.highlights.map((h, j) => (
                      <motion.li
                        key={h}
                        initial={{ opacity: 0, x: -14 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.15 + j * 0.08, duration: 0.45 }}
                      >
                        {h}
                      </motion.li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
          );
        })}

        <div className="skills">
          <div className="sub">Skills</div>
          <motion.div
            className="skill-tags"
            variants={stagger(0.03)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-40px' }}
          >
            {SKILLS.map((s) => (
              <motion.span key={s} className="tag" variants={popIn} whileHover={{ y: -2 }}>
                {s}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Work process */}
      <motion.div className="band-col" {...fade} transition={{ ...fade.transition, delay: 0.1 }}>
        <SectionTitle>Work Process</SectionTitle>
        <motion.ol
          className="process"
          variants={stagger(0.14)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
        >
          {PROCESS.map((s, i) => (
            <motion.li key={s.title} className="step" variants={slideIn}>
              <motion.span
                className="step-line"
                aria-hidden
                variants={{ hidden: { scaleY: 0 }, show: { scaleY: 1, transition: { delay: 0.3, duration: 0.6 } } }}
              />
              <span className="step-num">0{i + 1}</span>
              <span className="icon-circle">{s.icon}</span>
              <div>
                <h4>{s.title}</h4>
                <p>{s.text}</p>
              </div>
            </motion.li>
          ))}
        </motion.ol>
      </motion.div>

      {/* Quote */}
      <motion.div className="band-col quote-col" {...fade} transition={{ ...fade.transition, delay: 0.2 }}>
        <motion.div
          className="quote-wipe"
          aria-hidden
          initial={{ scaleY: 1 }}
          whileInView={{ scaleY: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ delay: 0.2, duration: 1, ease: [0.7, 0, 0.2, 1] }}
        />
        <div style={{ position: 'relative' }}>
          <div className="quote-mark float" aria-hidden>
            “
          </div>
          <p className="quote-text">
            Good architecture is invisible — you only notice it when it's missing.
          </p>
          <motion.div
            className="quote-sign"
            initial={{ clipPath: 'inset(-40% 100% -40% -15%)' }}
            whileInView={{ clipPath: 'inset(-40% -15% -40% -15%)' }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 1.4, ease: 'easeInOut' }}
          >
            Prashanth
          </motion.div>
        </div>
        <motion.div
          className="quote-foot"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1.1, duration: 0.6 }}
        >
          Let's build something
          <br />
          that scales.
          <span className="spark twinkle">✦</span>
        </motion.div>
      </motion.div>
    </div>
  );
}
