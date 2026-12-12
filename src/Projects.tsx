import { useRef, useState, type ReactNode } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { CountUp } from './motion';
import { FiArrowRight } from 'react-icons/fi';
import {
  ConfigDrivenVisual,
  SharedBackendVisual,
  GanttVisual,
  SpreadsheetVisual,
  DesignSystemVisual,
  GlobalSearchVisual,
} from './visuals';
import { DrawRule, SectionTitle } from './motion';
import { usePointerVars } from './anim';

interface Project {
  title: string;
  kind: string;
  headline: [string, string];
  brand: string;
  theme?: 'light' | 'crimson';
  description: string;
  tags: string[];
  visual: ReactNode;
}

// The SVG visuals paint with currentColor, so each thumbnail's --accent tints them.
const C = 'currentColor';

const PROJECTS: Project[] = [
  {
    title: 'Multi-Product KMP SDK',
    kind: 'Kotlin Multiplatform SDK',
    headline: ['One engine.', 'Many products.'],
    brand: 'Zoho · SDK',
    description:
      "A config-driven KMP SDK powering Zoho's multi-product suite across mobile and desktop. Products onboard entirely via JSON configs — sharing a single engine for data pipelines and lifecycles without touching platform code.",
    tags: ['KMP', 'Config-Driven', 'Kotlin', 'Architecture'],
    visual: <ConfigDrivenVisual color={C} />,
  },
  {
    title: 'Shared Backend Framework',
    kind: 'Cross-platform framework',
    headline: ['Write once.', 'Ship thrice.'],
    brand: 'Zoho Projects',
    theme: 'light',
    description:
      'Cross-platform KMP framework powering Zoho Projects across Android, iOS & Desktop. API communication, SQLDelight persistence, clean interfaces — ~50% less dev time.',
    tags: ['KMP', 'SQLDelight', 'REST API'],
    visual: <SharedBackendVisual color={C} />,
  },
  {
    title: 'Gantt Chart',
    kind: 'Android · Custom view',
    headline: ['Plan it.', 'See it.'],
    brand: 'Zoho Projects',
    theme: 'crimson',
    description: 'Visual project timeline for Android — planning, tracking, and quick-glance overviews.',
    tags: ['XML', 'Custom View', 'Kotlin'],
    visual: <GanttVisual color={C} />,
  },
  {
    title: 'Spreadsheet View',
    kind: 'Reusable listing component',
    headline: ['Every row.', 'Any data.'],
    brand: 'Zoho Projects',
    theme: 'light',
    description:
      'Versatile listing component adapted for Tasks and Users modules. Reusable across data domains.',
    tags: ['Jetpack Compose', 'Custom Layout'],
    visual: <SpreadsheetVisual color={C} />,
  },
  {
    title: 'Design System',
    kind: 'Org-wide UI kit',
    headline: ['One look.', 'Every app.'],
    brand: 'Zoho · Android',
    description: "Org-wide reusable UI components ensuring visual consistency across Zoho's Android apps.",
    tags: ['Jetpack Compose', 'Design Tokens'],
    visual: <DesignSystemVisual color={C} />,
  },
  {
    title: 'Global Search',
    kind: 'Search experience',
    headline: ['Find', 'anything.'],
    brand: 'Zoho Projects',
    theme: 'crimson',
    description: 'Full-text search across tasks, issues, milestones and more in Zoho Projects.',
    tags: ['Search', 'REST API', 'UX'],
    visual: <GlobalSearchVisual color={C} />,
  },
];

const FEATURED = 3;

function ProjectCard({ p, i }: { p: Project; i: number }) {
  const thumbRef = usePointerVars<HTMLDivElement>();
  const cardRef = useRef<HTMLElement>(null);
  const inView = useInView(cardRef, { once: true, margin: '-80px' });
  const d = (i % FEATURED) * 0.15;
  return (
    <motion.article
      ref={cardRef}
      className={`project ${inView ? 'in-view' : ''}`}
      style={{ ['--d' as string]: `${d}s` }}
      tabIndex={0}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay: (i % FEATURED) * 0.1, duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <div ref={thumbRef} className={`thumb ${p.theme ?? ''}`}>
        <div className="thumb-bar">
          <span>{p.brand}</span>
          <nav aria-hidden>
            <span>Home</span>
            <span>Docs</span>
            <span>About</span>
          </nav>
        </div>
        <div className="thumb-headline h-display">
          {p.headline[0]}
          <em>{p.headline[1]}</em>
        </div>
        <div className="thumb-viz">{p.visual}</div>
        <span className="thumb-cta">Explore</span>
        <div className="thumb-curtain" aria-hidden />

        <div className="thumb-overlay">
          <p>{p.description}</p>
          <div className="tags">
            {p.tags.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="project-meta">
        <span className="project-num">
          {i < 9 && '0'}
          <CountUp value={String(i + 1)} delay={d + 0.3} />
        </span>
        <div>
          <div className="project-title">{p.title}</div>
          <div className="project-kind">{p.kind}</div>
        </div>
        <FiArrowRight className="project-arrow" size={22} />
      </div>
      <p className="project-desc">{p.description}</p>
    </motion.article>
  );
}

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? PROJECTS : PROJECTS.slice(0, FEATURED);

  return (
    <div className="container">
      <div className="section-head">
        <SectionTitle>Selected Projects</SectionTitle>
        <DrawRule />
        <button className="arrow-link" onClick={() => setShowAll((s) => !s)} aria-expanded={showAll}>
          {showAll ? 'Show fewer' : 'View all projects'}
          <FiArrowRight size={18} style={{ transform: showAll ? 'rotate(-90deg)' : undefined, transition: 'transform 0.25s' }} />
        </button>
      </div>

      <div className="projects-grid">
        <AnimatePresence initial={false}>
          {visible.map((p, i) => (
            <ProjectCard key={p.title} p={p} i={i} />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
