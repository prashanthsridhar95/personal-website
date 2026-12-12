/** Infinite scrolling ticker band. Content is duplicated so the loop is seamless. */
export default function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const row = items.flatMap((t, i) => [
    <span key={`t${i}`} className="marquee-item">
      {t}
    </span>,
    <span key={`s${i}`} className="marquee-star" aria-hidden>
      ✦
    </span>,
  ]);
  return (
    <div className="marquee" aria-hidden>
      <div className={`marquee-track ${reverse ? 'reverse' : ''}`}>
        <div className="marquee-group">{row}</div>
        <div className="marquee-group">{row}</div>
      </div>
    </div>
  );
}
