// ─── Footer ───────────────────────────────────────────────────────────────────

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer style={{ background: 'var(--obsidian)', textAlign: 'center', padding: '48px 24px' }}>
      <div style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: '28px', letterSpacing: '0.28em', color: 'rgba(255,255,255,0.75)', marginBottom: '16px' }}>
        Maison <em>Atelier</em>
      </div>
      <div style={{ width: '32px', height: '1px', background: 'var(--gold)', margin: '0 auto 20px', opacity: 0.5 }} />
      <nav style={{ display: 'flex', justifyContent: 'center', gap: '28px', marginBottom: '24px' }}>
        {['About', 'Sustainability', 'Privacy', 'Contact'].map(link => (
          <a key={link} href="#"
            style={{ fontFamily: "'Jost'", fontWeight: 300, fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', textDecoration: 'none', transition: 'color 0.25s' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.7)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.35)')}
          >{link}</a>
        ))}
      </nav>
      <p style={{ fontFamily: "'Jost'", fontWeight: 200, fontSize: '10px', letterSpacing: '0.28em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.2)' }}>
        © {year} Maison Atelier · All Rights Reserved · Crafted with intention
      </p>
    </footer>
  );
}
