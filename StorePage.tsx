import Navbar         from '../components/Navbar';
import MarqueeBanner  from '../components/MarqueeBanner';
import HeroSection    from '../components/HeroSection';
import CategoryFilter from '../components/CategoryFilter';
import SortSelect     from '../components/SortSelect';
import ProductGrid    from '../components/ProductGrid';
import Footer         from '../components/Footer';
import { useProducts } from '../hooks/useProducts';

// ─── StorePage ────────────────────────────────────────────────────────────────

export default function StorePage() {
  const { filtered, categories, loading, error, activeCategory, setActiveCategory, sortBy, setSortBy } = useProducts();

  return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)' }}>
      <Navbar />
      <MarqueeBanner />
      <HeroSection />

      {/* Toolbar */}
      <div style={{ maxWidth: '1380px', margin: '0 auto', padding: '0 40px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', paddingTop: '40px' }}>
          <CategoryFilter categories={categories} active={activeCategory} onChange={setActiveCategory} />
          <div style={{ paddingBottom: '2px' }}>
            <SortSelect value={sortBy} onChange={setSortBy} />
          </div>
        </div>

        {/* Count */}
        <p style={{ fontFamily: "'Jost'", fontWeight: 300, fontSize: '11px', letterSpacing: '0.15em', color: 'var(--slate)', padding: '20px 0' }}>
          {loading ? 'Loading…' : `${filtered.length} ${filtered.length === 1 ? 'piece' : 'pieces'}`}
        </p>
      </div>

      {/* Grid */}
      <main style={{ maxWidth: '1380px', margin: '0 auto', padding: '0 40px 100px' }}>
        <ProductGrid products={filtered} loading={loading} error={error} />
      </main>

      <Footer />
    </div>
  );
}
