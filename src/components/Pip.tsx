/**
 * Pip: an original helper drone drawn for this site.
 * A lantern-shaped body, one wide visor and a signal beacon on a short mast.
 */
export function Pip({ className, animated = true, title }: { className?: string; animated?: boolean; title?: string }) {
  return (
    <svg
      viewBox="0 0 88 104"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <g className={animated ? "pip-float" : undefined}>
        {/* mast and beacon */}
        <line x1="44" y1="22" x2="44" y2="10" stroke="var(--pip-mast, var(--ink))" strokeWidth="3" strokeLinecap="round" />
        <circle cx="44" cy="8" r="5" fill="var(--mint)" className={animated ? "pip-beacon" : undefined} />
        {/* side fins */}
        <rect x="4" y="44" width="10" height="22" rx="5" fill="var(--orange)" opacity="0.75" />
        <rect x="74" y="44" width="10" height="22" rx="5" fill="var(--orange)" opacity="0.75" />
        {/* lantern body */}
        <rect x="12" y="22" width="64" height="62" rx="24" fill="var(--orange)" />
        <rect x="20" y="26" width="48" height="6" rx="3" fill="#ffffff" opacity="0.28" />
        {/* visor */}
        <rect x="20" y="40" width="48" height="24" rx="12" fill="#0e1a2b" />
        <g className={animated ? "pip-blink" : undefined}>
          <rect x="32" y="46" width="6" height="12" rx="3" fill="#7ff0c8" />
          <rect x="50" y="46" width="6" height="12" rx="3" fill="#7ff0c8" />
        </g>
        {/* status light */}
        <rect x="38" y="70" width="12" height="4" rx="2" fill="#0e1a2b" opacity="0.35" />
      </g>
      {/* hover glow */}
      <ellipse cx="44" cy="98" rx="20" ry="4" fill="var(--orange)" opacity="0.18" />
    </svg>
  );
}
