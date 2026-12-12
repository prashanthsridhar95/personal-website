/* Mini SVG illustrations for each project thumbnail */
/* ── Mini visual illustrations for each project ── */

export function SharedBackendVisual({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 220 80" fill="none" className="viz">
      {/* Three platform blocks */}
      <rect x="20" y="8" width="40" height="24" rx="4" fill={color} opacity={0.15} stroke={color} strokeWidth="1" />
      <text x="40" y="24" textAnchor="middle" fill={color} fontSize="8" fontFamily="var(--mono)" opacity={0.7}>AND</text>
      <rect x="90" y="8" width="40" height="24" rx="4" fill={color} opacity={0.15} stroke={color} strokeWidth="1" />
      <text x="110" y="24" textAnchor="middle" fill={color} fontSize="8" fontFamily="var(--mono)" opacity={0.7}>iOS</text>
      <rect x="160" y="8" width="40" height="24" rx="4" fill={color} opacity={0.15} stroke={color} strokeWidth="1" />
      <text x="180" y="24" textAnchor="middle" fill={color} fontSize="8" fontFamily="var(--mono)" opacity={0.7}>DSK</text>
      {/* Connector lines */}
      <line x1="40" y1="32" x2="40" y2="50" stroke={color} strokeWidth="1" opacity={0.35} />
      <line x1="110" y1="32" x2="110" y2="50" stroke={color} strokeWidth="1" opacity={0.35} />
      <line x1="180" y1="32" x2="180" y2="50" stroke={color} strokeWidth="1" opacity={0.35} />
      <line x1="40" y1="50" x2="180" y2="50" stroke={color} strokeWidth="1" opacity={0.35} />
      <line x1="110" y1="50" x2="110" y2="56" stroke={color} strokeWidth="1" opacity={0.35} />
      {/* Shared layer */}
      <rect x="40" y="56" width="140" height="20" rx="4" fill={color} opacity={0.12} stroke={color} strokeWidth="1.2" />
      <text x="110" y="69" textAnchor="middle" fill={color} fontSize="8" fontFamily="var(--mono)" fontWeight="600">KMP Shared Layer</text>
    </svg>
  );
}

export function ConfigDrivenVisual({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 220 80" fill="none" className="viz">
      {/* JSON config block */}
      <rect x="8" y="6" width="60" height="68" rx="4" fill={color} opacity={0.08} stroke={color} strokeWidth="0.8" />
      <text x="38" y="18" textAnchor="middle" fill={color} fontSize="6" fontFamily="var(--mono)" opacity={0.5}>config.json</text>
      {/* JSON lines */}
      <rect x="14" y="24" width="36" height="3" rx="1" fill={color} opacity={0.2} />
      <rect x="14" y="32" width="28" height="3" rx="1" fill={color} opacity={0.15} />
      <rect x="14" y="40" width="36" height="3" rx="1" fill={color} opacity={0.2} />
      <rect x="14" y="48" width="22" height="3" rx="1" fill={color} opacity={0.12} />
      <rect x="14" y="56" width="32" height="3" rx="1" fill={color} opacity={0.18} />
      <rect x="14" y="64" width="26" height="3" rx="1" fill={color} opacity={0.12} />
      {/* Arrow */}
      <line x1="70" y1="40" x2="88" y2="40" stroke={color} strokeWidth="1" opacity={0.4} />
      <polygon points="88,36.5 95,40 88,43.5" fill={color} opacity={0.4} />
      {/* Engine box */}
      <rect x="95" y="26" width="52" height="28" rx="4" fill={color} opacity={0.15} stroke={color} strokeWidth="1.2" />
      <text x="121" y="38" textAnchor="middle" fill={color} fontSize="6.5" fontFamily="var(--mono)" fontWeight="600" opacity={0.85}>Engine</text>
      <text x="121" y="48" textAnchor="middle" fill={color} fontSize="5" fontFamily="var(--mono)" opacity={0.5}>Core</text>
      {/* Lines to products */}
      <line x1="147" y1="33" x2="160" y2="18" stroke={color} strokeWidth="0.8" opacity={0.3} />
      <line x1="147" y1="40" x2="160" y2="40" stroke={color} strokeWidth="0.8" opacity={0.3} />
      <line x1="147" y1="47" x2="160" y2="58" stroke={color} strokeWidth="0.8" opacity={0.3} />
      {/* Product boxes */}
      <rect x="160" y="10" width="50" height="16" rx="3" fill={color} opacity={0.1} stroke={color} strokeWidth="0.7" />
      <text x="185" y="21" textAnchor="middle" fill={color} fontSize="6" fontFamily="var(--mono)" opacity={0.6}>Projects</text>
      <rect x="160" y="32" width="50" height="16" rx="3" fill={color} opacity={0.1} stroke={color} strokeWidth="0.7" />
      <text x="185" y="43" textAnchor="middle" fill={color} fontSize="6" fontFamily="var(--mono)" opacity={0.6}>CRM</text>
      <rect x="160" y="52" width="50" height="16" rx="3" fill={color} opacity={0.1} stroke={color} strokeWidth="0.7" />
      <text x="185" y="63" textAnchor="middle" fill={color} fontSize="6" fontFamily="var(--mono)" opacity={0.6}>Desk</text>
    </svg>
  );
}

export function GanttVisual({ color }: { color: string }) {
  const bars = [
    { x: 16, w: 100, y: 10 },
    { x: 50, w: 80, y: 26 },
    { x: 30, w: 120, y: 42 },
    { x: 80, w: 90, y: 58 },
  ];
  return (
    <svg viewBox="0 0 220 80" fill="none" className="viz">
      {/* Grid lines */}
      {[55, 110, 165].map((x) => (
        <line key={x} x1={x} y1="0" x2={x} y2="80" stroke={color} strokeWidth="0.5" opacity={0.1} />
      ))}
      {/* Bars */}
      {bars.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={b.y} width={b.w} height={10} rx="3" fill={color} opacity={0.12 + i * 0.06} />
          <rect x={b.x} y={b.y} width={b.w} height={10} rx="3" stroke={color} strokeWidth="0.8" fill="none" opacity={0.3} />
          {/* Progress fill */}
          <rect x={b.x} y={b.y} width={b.w * (0.4 + i * 0.15)} height={10} rx="3" fill={color} opacity={0.25} />
        </g>
      ))}
      {/* Today marker */}
      <line x1="140" y1="2" x2="140" y2="76" stroke={color} strokeWidth="1.2" opacity={0.5} strokeDasharray="3 3" />
      <circle cx="140" cy="2" r="2.5" fill={color} opacity={0.6} />
    </svg>
  );
}

export function SpreadsheetVisual({ color }: { color: string }) {
  const cols = 5;
  const rows = 4;
  const cellW = 36;
  const cellH = 14;
  const gap = 2;
  const startX = 14;
  const startY = 8;
  return (
    <svg viewBox="0 0 220 80" fill="none" className="viz">
      {/* Header row */}
      {Array.from({ length: cols }).map((_, c) => (
        <rect key={`h-${c}`} x={startX + c * (cellW + gap)} y={startY} width={cellW} height={cellH} rx="2" fill={color} opacity={0.2} />
      ))}
      {/* Data rows */}
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((_, c) => (
          <rect
            key={`${r}-${c}`}
            x={startX + c * (cellW + gap)}
            y={startY + (r + 1) * (cellH + gap)}
            width={cellW}
            height={cellH}
            rx="2"
            fill={color}
            opacity={0.06 + (r === 1 && c < 3 ? 0.08 : 0)}
            stroke={color}
            strokeWidth="0.5"
            strokeOpacity={0.15}
          />
        ))
      )}
      {/* Selection highlight */}
      <rect x={startX + 0 * (cellW + gap) - 1} y={startY + 2 * (cellH + gap) - 1} width={cellW * 3 + gap * 2 + 2} height={cellH + 2} rx="3" fill="none" stroke={color} strokeWidth="1.2" opacity={0.5} />
    </svg>
  );
}

export function DesignSystemVisual({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 220 80" fill="none" className="viz">
      {/* Button component */}
      <rect x="12" y="8" width="56" height="20" rx="4" fill={color} opacity={0.2} stroke={color} strokeWidth="0.8" />
      <text x="40" y="21" textAnchor="middle" fill={color} fontSize="7" fontFamily="var(--mono)" opacity={0.6}>Button</text>
      {/* Toggle */}
      <rect x="80" y="10" width="28" height="14" rx="7" fill={color} opacity={0.15} stroke={color} strokeWidth="0.8" />
      <circle cx="100" cy="17" r="5" fill={color} opacity={0.35} />
      {/* Chip */}
      <rect x="120" y="10" width="40" height="16" rx="8" fill={color} opacity={0.1} stroke={color} strokeWidth="0.8" />
      <circle cx="130" cy="18" r="3" fill={color} opacity={0.3} />
      {/* Card block */}
      <rect x="170" y="6" width="38" height="26" rx="4" fill={color} opacity={0.08} stroke={color} strokeWidth="0.8" />
      <rect x="175" y="11" width="28" height="4" rx="1" fill={color} opacity={0.2} />
      <rect x="175" y="19" width="18" height="3" rx="1" fill={color} opacity={0.12} />
      <rect x="175" y="25" width="24" height="3" rx="1" fill={color} opacity={0.12} />
      {/* Color swatches row */}
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={24 + i * 20} cy={52} r={7} fill={color} opacity={0.08 + i * 0.06} stroke={color} strokeWidth="0.6" />
      ))}
      {/* Spacing ruler */}
      <line x1="140" y1="48" x2="200" y2="48" stroke={color} strokeWidth="0.5" opacity={0.25} />
      {[140, 152, 168, 188, 200].map((x) => (
        <line key={x} x1={x} y1="45" x2={x} y2="51" stroke={color} strokeWidth="0.8" opacity={0.3} />
      ))}
      {/* Typography lines */}
      <rect x="12" y="66" width="70" height="4" rx="1" fill={color} opacity={0.2} />
      <rect x="12" y="74" width="50" height="3" rx="1" fill={color} opacity={0.1} />
      <rect x="100" y="66" width="50" height="4" rx="1" fill={color} opacity={0.15} />
      <rect x="100" y="74" width="35" height="3" rx="1" fill={color} opacity={0.08} />
    </svg>
  );
}

export function GlobalSearchVisual({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 220 80" fill="none" className="viz">
      {/* Search bar */}
      <rect x="20" y="6" width="180" height="22" rx="6" fill={color} opacity={0.08} stroke={color} strokeWidth="1" />
      {/* Magnifying glass icon */}
      <circle cx="34" cy="17" r="5" stroke={color} strokeWidth="1.2" opacity={0.5} fill="none" />
      <line x1="38" y1="21" x2="42" y2="25" stroke={color} strokeWidth="1.2" opacity={0.5} />
      {/* Search text placeholder */}
      <rect x="48" y="14" width="60" height="4" rx="1" fill={color} opacity={0.2} />
      {/* Cursor blink */}
      <rect x="112" y="11" width="1.5" height="10" rx="0.5" fill={color} opacity={0.4} />
      {/* Result items */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="20" y={36 + i * 16} width="180" height="12" rx="3" fill={color} opacity={0.04 + (i === 0 ? 0.06 : 0)} stroke={color} strokeWidth="0.5" strokeOpacity={0.15} />
          <rect x="28" y={39 + i * 16} width={40 - i * 8} height="3" rx="1" fill={color} opacity={0.25 - i * 0.05} />
          <rect x="28" y={44 + i * 16} width={80 + i * 10} height="2" rx="1" fill={color} opacity={0.1} />
          {/* Match highlight */}
          <rect x={72 + i * 16} y={39 + i * 16} width="16" height="3" rx="1" fill={color} opacity={0.35} />
        </g>
      ))}
    </svg>
  );
}

