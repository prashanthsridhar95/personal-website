import { motion } from 'framer-motion';
import { FiCpu, FiZap, FiShield } from 'react-icons/fi';
import { DrawRule, SectionTitle } from './motion';
import { stagger, popIn } from './anim';

const POINTS = [
  {
    icon: <FiCpu size={20} />,
    title: 'AI as a pair programmer',
    text: 'Claude is part of my everyday development loop — scaffolding modules, working through refactors, and drafting tests alongside me.',
  },
  {
    icon: <FiZap size={20} />,
    title: 'Faster exploration',
    text: 'I use AI to explore approaches and prototype ideas quickly, so the time goes into choosing the right architecture rather than typing it out.',
  },
  {
    icon: <FiShield size={20} />,
    title: 'Engineer stays accountable',
    text: 'AI speeds me up; it doesn’t sign off. Every change is reviewed, tested and owned by me before it ships.',
  },
];

const TOOLS = ['Claude', 'Claude Code', 'AI-assisted development'];

export default function AIWorkflow() {
  return (
    <div className="container">
      <div className="section-head">
        <SectionTitle>AI in my Workflow</SectionTitle>
        <DrawRule />
        <span className="aside">Built with AI in the loop</span>
      </div>

      <div className="ai-grid">
        {POINTS.map((p, i) => (
          <motion.article
            key={p.title}
            className="ai-card"
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: i * 0.12, duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <div className="ai-top">
              <span className="ai-num">0{i + 1}</span>
              <span className="icon-circle ai-icon">{p.icon}</span>
            </div>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </motion.article>
        ))}
      </div>

      <motion.div
        className="ai-tools"
        variants={stagger(0.08)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        <span className="sub" style={{ margin: 0 }}>
          Tools
        </span>
        {TOOLS.map((t) => (
          <motion.span key={t} className="tag ai-tag" variants={popIn}>
            <span className="ai-dot" aria-hidden />
            {t}
          </motion.span>
        ))}
      </motion.div>
    </div>
  );
}
