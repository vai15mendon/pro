import { useState, useEffect, useMemo } from 'react';
import type { Product, SortOption } from '../types/product';

// ─── useProducts ──────────────────────────────────────────────────────────────

export interface UseProductsReturn {
  filtered: Product[];
  categories: string[];
  loading: boolean;
  error: string | null;
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
  sortBy: SortOption;
  setSortBy: (sort: SortOption) => void;
}

export function useProducts(): UseProductsReturn {
  const [products, setProducts]         = useState<Product[]>([]);
  const [loading, setLoading]           = useState(true);
  const [error, setError]               = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortBy, setSortBy]             = useState<SortOption>('default');

  useEffect(() => {
    let cancelled = false;
    fetch('https://fakestoreapi.com/products')
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<Product[]>;
      })
      .then(data => {
        if (!cancelled) { setProducts(data); setLoading(false); }
      })
      .catch(() => {
        if (!cancelled) { setError('Unable to load products. Please try again.'); setLoading(false); }
      });
    return () => { cancelled = true; };
  }, []);

  const categories = useMemo(
    () => [...new Set(products.map(p => p.category))],
    [products]
  );

  const filtered = useMemo(() => {
    const base = activeCategory === 'all'
      ? [...products]
      : products.filter(p => p.category === activeCategory);
    return base.sort((a, b) => {
      if (sortBy === 'price-asc')  return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating')     return b.rating.rate - a.rating.rate;
      return 0;
    });
  }, [products, activeCategory, sortBy]);

  return { filtered, categories, loading, error, activeCategory, setActiveCategory, sortBy, setSortBy };
}
