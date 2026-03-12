import ProductCard from './ProductCard';
import SkeletonCard from './SkeletonCard';
import type { Product } from '../types/product';

// ─── ProductGrid ──────────────────────────────────────────────────────────────

interface Props {
  products: Product[];
  loading: boolean;
  error: string | null;
  skeletonCount?: number;
}

const grid: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
  gap: '28px',
};

export default function ProductGrid({ products, loading, error, skeletonCount = 8 }: Props) {
  if (error) return (
    <div style={{ textAlign: 'center', padding: '80px 24px', fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: '22px', color: 'var(--slate)' }}>
      {error}
    </div>
  );

  if (loading) return (
    <div style={grid} aria-busy="true">
      {Array.from({ length: skeletonCount }).map((_, i) => <SkeletonCard key={i} />)}
    </div>
  );

  if (products.length === 0) return (
    <div style={{ textAlign: 'center', padding: '80px 24px', fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', fontWeight: 300, fontSize: '22px', color: 'var(--slate)' }}>
      No pieces found in this category.
    </div>
  );

  return (
    <div style={grid}>
      {products.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
    </div>
  );
}
