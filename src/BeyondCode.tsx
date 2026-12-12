import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { DrawRule, SectionTitle, CountUp } from './motion';
import { stagger, popIn } from './anim';
import { SiLetterboxd } from 'react-icons/si';
import type { ReactNode } from 'react';

interface Tag {
  label: string;
  href?: string;
}

interface Card {
  emoji: string;
  title: ReactNode;
  text: ReactNode;
  tags: Tag[];
  link?: { href: string; label: string };
}

const CARDS: Card[] = [
  {
    emoji: '🍔',
    title: 'Foodie at Heart',
    text: <>From Coimbatore's street-side kaalan to Chettinad spreads — a sucker for a perfect burger (recent favourite: <a href="https://www.instagram.com/smashguys.in/" target="_blank" rel="noreferrer">Smash Guys</a>), great biriyani, and filter coffee that hits different. Swiggy over Zomato, any day.</>,
    tags: [
      { label: 'Burgers', href: 'https://en.wikipedia.org/wiki/Hamburger' },
      { label: 'Biriyani', href: 'https://en.wikipedia.org/wiki/Biryani' },
      { label: 'Filter Coffee', href: 'https://en.wikipedia.org/wiki/Indian_filter_coffee' },
      { label: 'Smash Guys', href: 'https://www.instagram.com/smashguys.in/' },
    ],
  },
  {
    emoji: '🎬',
    title: <>Cinema Payyan <small>(Not <a href="https://cinemapayyan.com" target="_blank" rel="noreferrer">him</a>. Though he's my brother 😜)</small></>,
    text: <>You can find me at <a href="https://maps.app.goo.gl/vY5gbPvwKufQewGg6" target="_blank" rel="noreferrer">Broadway cinemas</a> almost every weekend. Tamil cinema, Hollywood, auteur films — if it's on the big screen, I'm there. Recent favourite — <a href="https://en.wikipedia.org/wiki/The_Odyssey_(2026_film)" target="_blank" rel="noreferrer">The Odyssey</a>. Also a total sucker for Premium Large Formats — there's something about watching a film the way it was meant to be seen. Currently hunting PLF screens across India; have checked off IMAX with Laser, EPIQ, and HyperX so far. The list keeps growing.</>,
    tags: [
      { label: 'Broadway Cinemas', href: 'https://maps.app.goo.gl/vY5gbPvwKufQewGg6' },
      { label: 'The Odyssey', href: 'https://en.wikipedia.org/wiki/The_Odyssey_(2026_film)' },
      { label: 'EPIQ' },
      { label: 'HyperX' },
      { label: 'IMAX with Laser' },
    ],
    link: {
      href: 'https://letterboxd.com/prashanth_s95/diary/',
      label: 'My Letterboxd →',
    },
  },
  {
    emoji: '🦁',
    title: '#YelloveForever 💛',
    text: "Die-hard CSK fan and MS Dhoni devotee. Was at the Narendra Modi Stadium for the IPL 2023 final — watched Thala lift the 5th trophy live, surrounded by a roaring yellow sea. That night rewired something in my brain permanently. Nothing beats a Chepauk evening under the lights, but Ahmedabad on May 29th came pretty close.",
    tags: [
      { label: 'CSK', href: 'https://en.wikipedia.org/wiki/Chennai_Super_Kings' },
      { label: 'Dhoni', href: 'https://en.wikipedia.org/wiki/MS_Dhoni' },
      { label: 'IPL 2023 Final', href: 'https://en.wikipedia.org/wiki/2023_IPL_final' },
      { label: 'Chepauk', href: 'https://en.wikipedia.org/wiki/M._A._Chidambaram_Stadium' },
    ],
  },
  {
    emoji: '🎵',
    title: 'Rahman Forever',
    text: "AR Rahman's music is the soundtrack to life. Dil Se Re, Kun Faya Kun — these are my go-to tracks. If there's a concert, I'm there, no questions asked.",
    tags: [
      { label: 'AR Rahman', href: 'https://en.wikipedia.org/wiki/A._R._Rahman' },
      { label: 'Dil Se Re', href: 'https://en.wikipedia.org/wiki/Dil_Se_Re' },
      { label: 'Live Concerts' },
      { label: 'BGMs' },
    ],
  },
];

export default function BeyondCode() {
  return (
    <div className="container">
      <div className="section-head">
        <SectionTitle>Beyond the Code</SectionTitle>
        <DrawRule />
        <span className="aside">Food · Films · Fandom</span>
      </div>

      <div className="beyond-grid">
        {CARDS.map((card, i) => (
          <motion.article
            key={i}
            className="beyond-card"
            style={{ transformPerspective: 1000, transformOrigin: 'bottom' }}
            initial={{ opacity: 0, y: 50, rotateX: 28 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: (i % 2) * 0.15, duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <div className="beyond-top">
              <span className="beyond-num">
                0<CountUp value={String(i + 1)} delay={0.3} />
              </span>
              <motion.span
                className="beyond-emoji"
                aria-hidden
                initial={{ scale: 0, rotate: -40 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + (i % 2) * 0.15, type: 'spring', stiffness: 260, damping: 12 }}
              >
                {card.emoji}
              </motion.span>
            </div>
            <h3 className="beyond-title">{card.title}</h3>
            <p className="beyond-text">{card.text}</p>

            {card.link && (
              <a className="arrow-link" href={card.link.href} target="_blank" rel="noreferrer" style={{ color: 'var(--red-2)' }}>
                <SiLetterboxd size={14} /> {card.link.label.replace(' →', '')} <FiArrowUpRight size={14} />
              </a>
            )}

            <motion.div
              className="beyond-tags"
              variants={stagger(0.06)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              {card.tags.map((tag) =>
                tag.href ? (
                  <motion.a key={tag.label} variants={popIn} className="tag" href={tag.href} target="_blank" rel="noreferrer">
                    {tag.label}
                  </motion.a>
                ) : (
                  <motion.span key={tag.label} variants={popIn} className="tag">
                    {tag.label}
                  </motion.span>
                ),
              )}
            </motion.div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
