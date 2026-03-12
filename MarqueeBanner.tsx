// ─── MarqueeBanner ────────────────────────────────────────────────────────────

const ITEMS = [
  'Free Shipping on Orders Over $200',
  'New Arrivals Every Thursday',
  'Complimentary Gift Wrapping',
  'Sustainable & Ethically Sourced',
  'Exclusive Member Offers',
];

export default function MarqueeBanner() {
  const text = ITEMS.join('  ·  ');
  return (
    <div style={{ background: 'var(--obsidian)', color: 'var(--gold-light)', height: '36px', display: 'flex', alignItems: 'center', overflow: 'hidden', marginTop: '68px' }}>
      <div style={{ display: 'flex', whiteSpace: 'nowrap', animation: 'marquee 22s linear infinite', fontFamily: "'Jost'", fontWeight: 300, fontSize: '10px', letterSpacing: '0.22em', textTransform: 'uppercase' }}>
        {[text, text].map((t, i) => (
          <span key={i} style={{ paddingRight: '80px' }}>{t}</span>
        ))}
      </div>
    </div>
  );
}
