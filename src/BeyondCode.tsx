import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { DrawRule, SectionTitle } from './motion';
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
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: (i % 2) * 0.1, duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <div className="beyond-top">
              <span className="beyond-num">0{i + 1}</span>
              <span className="beyond-emoji" aria-hidden>
                {card.emoji}
              </span>
            </div>
            <h3 className="beyond-title">{card.title}</h3>
            <p className="beyond-text">{card.text}</p>

            {card.link && (
              <a className="arrow-link" href={card.link.href} target="_blank" rel="noreferrer" style={{ color: 'var(--red-2)' }}>
                <SiLetterboxd size={14} /> {card.link.label.replace(' →', '')} <FiArrowUpRight size={14} />
              </a>
            )}

            <div className="beyond-tags">
              {card.tags.map((tag) =>
                tag.href ? (
                  <a key={tag.label} className="tag" href={tag.href} target="_blank" rel="noreferrer">
                    {tag.label}
                  </a>
                ) : (
                  <span key={tag.label} className="tag">
                    {tag.label}
                  </span>
                ),
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
