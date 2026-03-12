// ─── CategoryFilter ───────────────────────────────────────────────────────────

interface Props {
  categories: string[];
  active: string;
  onChange: (cat: string) => void;
}

const LABELS: Record<string, string> = {
  all: 'All Pieces',
  "men's clothing": 'Menswear',
  "women's clothing": 'Womenswear',
  jewelery: 'Jewellery',
  electronics: 'Objects',
};

function label(cat: string) {
  return LABELS[cat] ?? cat.replace(/\b\w/g, c => c.toUpperCase());
}

export default function CategoryFilter({ categories, active, onChange }: Props) {
  const tabs = ['all', ...categories];
  return (
    <div role="tablist" style={{ display: 'flex', borderBottom: '1px solid var(--linen)', overflowX: 'auto', scrollbarWidth: 'none' }}>
      {tabs.map(cat => {
        const isActive = active === cat;
        return (
          <button key={cat} role="tab" aria-selected={isActive} onClick={() => onChange(cat)}
            style={{
              background: 'none', border: 'none',
              borderBottom: isActive ? '1.5px solid var(--obsidian)' : '1.5px solid transparent',
              padding: '14px 26px',
              fontFamily: "'Jost'", fontWeight: isActive ? 400 : 300, fontSize: '11px',
              letterSpacing: '0.2em', textTransform: 'uppercase',
              color: isActive ? 'var(--obsidian)' : 'var(--slate)',
              cursor: 'pointer', transition: 'all 0.3s ease', whiteSpace: 'nowrap',
              marginBottom: '-1px', outline: 'none',
            }}
            onMouseEnter={e => { if (!isActive) e.currentTarget.style.color = 'var(--charcoal)'; }}
            onMouseLeave={e => { if (!isActive) e.currentTarget.style.color = 'var(--slate)'; }}
          >
            {label(cat)}
          </button>
        );
      })}
    </div>
  );
}
