// ─── SkeletonCard ─────────────────────────────────────────────────────────────

export default function SkeletonCard() {
  const sh: React.CSSProperties = {
    background: 'linear-gradient(90deg, var(--parchment) 25%, var(--linen) 50%, var(--parchment) 75%)',
    backgroundSize: '800px 100%',
    animation: 'shimmer 1.6s infinite',
    borderRadius: '2px',
  };
  return (
    <div aria-hidden="true" style={{ background: '#fff', borderRadius: '2px', overflow: 'hidden', boxShadow: 'var(--shadow-soft)' }}>
      <div style={{ ...sh, height: '320px', borderRadius: 0 }} />
      <div style={{ padding: '24px 20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ ...sh, height: '10px', width: '50%' }} />
        <div style={{ ...sh, height: '14px', width: '85%', animationDelay: '0.1s' }} />
        <div style={{ ...sh, height: '14px', width: '65%', animationDelay: '0.2s' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px', paddingTop: '12px', borderTop: '1px solid var(--parchment)' }}>
          <div style={{ ...sh, height: '22px', width: '28%' }} />
          <div style={{ ...sh, height: '34px', width: '36%' }} />
        </div>
      </div>
    </div>
  );
}
