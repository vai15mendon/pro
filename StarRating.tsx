// ─── StarRating ───────────────────────────────────────────────────────────────

interface Props { rate: number; count: number; }

export default function StarRating({ rate, count }: Props) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }} aria-label={`${rate} out of 5`}>
      <div style={{ display: 'flex', gap: '2px' }} aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => {
          const filled = i < Math.floor(rate);
          const half   = !filled && i < rate;
          const id     = `hg-${i}-${rate}`;
          return (
            <svg key={i} width="12" height="12" viewBox="0 0 24 24"
              fill={filled ? 'var(--gold)' : half ? `url(#${id})` : 'none'}
              stroke="var(--gold)" strokeWidth="1.5"
            >
              {half && (
                <defs>
                  <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">
                    <stop offset="50%" stopColor="var(--gold)" />
                    <stop offset="50%" stopColor="transparent" />
                  </linearGradient>
                </defs>
              )}
              <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
            </svg>
          );
        })}
      </div>
      <span style={{ fontFamily: "'Jost'", fontWeight: 300, fontSize: '11px', letterSpacing: '0.08em', color: 'var(--slate)' }}>
        ({count})
      </span>
    </div>
  );
}
