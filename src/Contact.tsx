import { useState, useRef, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend, FiArrowRight, FiDownload } from 'react-icons/fi';
import { RESUME_URL } from './nav';
import { MaskLine } from './motion';
import { FaLinkedinIn } from 'react-icons/fa';
import emailjs from '@emailjs/browser';
import { stagger, slideIn } from './anim';

const LINKS = [
  { icon: <FiMail size={16} />, label: 'hello@prashanthsridhar.com', href: 'mailto:hello@prashanthsridhar.com' },
  { icon: <FaLinkedinIn size={15} />, label: 'linkedin.com/in/prashanthsridhar95', href: 'https://linkedin.com/in/prashanthsridhar95' },
  { icon: <FiPhone size={16} />, label: '+91 80564 33341', href: 'tel:+918056433341' },
  { icon: <FiMapPin size={16} />, label: 'Coimbatore, Tamil Nadu' },
  { icon: <FiDownload size={16} />, label: 'Download my resume (PDF)', href: RESUME_URL, download: true },
];

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { delay, duration: 0.6, ease: [0.2, 0.7, 0.2, 1] as const },
});

export default function Contact() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sent' | 'error'>('idle');
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    setStatus('idle');
    try {
      await emailjs.sendForm('service_33qz0cc', 'template_7fcuidd', formRef.current!, '31wOO7duIeAzXk8Pm');
      setStatus('sent');
      formRef.current?.reset();
    } catch {
      setStatus('error');
    } finally {
      setSending(false);
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <div className="container contact-grid">
      <motion.div {...fade()}>
        <h2 className="contact-title">
          <MaskLine>Let's work</MaskLine>
          <MaskLine delay={0.1}>
            together<span className="spark twinkle">✦</span>
          </MaskLine>
        </h2>
        <p className="contact-lede">
          Got an idea, a project, or just want to debate the best biriyani in Coimbatore? I'm all ears.
        </p>
        <a className="contact-badge eyebrow" href="mailto:hello@prashanthsridhar.com">
          <span className="icon-circle">
            <FiArrowRight size={16} />
          </span>
          Open to conversations
        </a>
      </motion.div>

      <motion.ul
        className="contact-list"
        variants={stagger(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
      >
        {LINKS.map((l) => (
          <motion.li key={l.label} variants={slideIn}>
            {l.href ? (
              <a
                href={l.href}
                target={l.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                download={'download' in l ? true : undefined}
              >
                <span className="icon-circle">{l.icon}</span>
                {l.label}
              </a>
            ) : (
              <span className="row">
                <span className="icon-circle">{l.icon}</span>
                {l.label}
              </span>
            )}
          </motion.li>
        ))}
      </motion.ul>

      <motion.form
        ref={formRef}
        onSubmit={handleSubmit}
        className="form"
        variants={stagger(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
      >
        <motion.div className="form-row" variants={slideIn}>
          <label>
            Name
            <input className="input" name="name" placeholder="Your name" required />
          </label>
          <label>
            Email
            <input className="input" name="email" type="email" placeholder="you@email.com" required />
          </label>
        </motion.div>
        <motion.label variants={slideIn}>
          Subject
          <input className="input" name="subject" placeholder="What's it about?" />
        </motion.label>
        <motion.label variants={slideIn}>
          Message
          <textarea className="input" name="message" rows={5} placeholder="Tell me what you're building…" required />
        </motion.label>
        <motion.button variants={slideIn} type="submit" className="btn" disabled={sending}>
          {sending ? 'Sending…' : 'Send message'} <FiSend size={14} />
        </motion.button>
        <div className="form-status" role="status">
          {status === 'sent' && <span style={{ color: '#4ade80' }}>Message sent — I'll get back to you soon.</span>}
          {status === 'error' && <span className="red">Something went wrong. Try emailing me directly.</span>}
        </div>
      </motion.form>
    </div>
  );
}
