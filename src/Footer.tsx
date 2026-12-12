import { FiArrowUp } from 'react-icons/fi';
import { SOCIALS } from './socials';

export default function Footer({ onTop }: { onTop: () => void }) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>
          © {new Date().getFullYear()} Prashanth Sridhar<span className="red"> ✦ </span>Coimbatore
        </span>
        <div className="hero-socials">
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
              {s.icon}
            </a>
          ))}
        </div>
        <button className="to-top" onClick={onTop}>
          Back to top <FiArrowUp size={14} />
        </button>
      </div>
    </footer>
  );
}
