// ─── HeroSection ──────────────────────────────────────────────────────────────

export default function HeroSection() {
  return (
    <section style={{ textAlign: 'center', padding: '72px 24px 56px', borderBottom: '1px solid var(--linen)' }}>
      <p style={{ fontFamily: "'Jost'", fontWeight: 300, fontSize: '10px', letterSpacing: '0.35em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '20px' }}>
        Spring / Summer Collection
      </p>
      <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: 'clamp(42px, 6vw, 72px)', lineHeight: 1.05, letterSpacing: '0.04em', color: 'var(--obsidian)', marginBottom: '20px' }}>
        The Art of<br />
        <em style={{ fontStyle: 'italic', fontWeight: 300 }}>Refined Living</em>
      </h1>
      <p style={{ fontFamily: "'Jost'", fontWeight: 300, fontSize: '14px', letterSpacing: '0.08em', color: 'var(--slate)', maxWidth: '440px', margin: '0 auto', lineHeight: 1.8 }}>
        Curated objects and garments for those who understand that true luxury lies in the detail.
      </p>
    </section>
  );
}
