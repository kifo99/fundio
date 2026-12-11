import { useMemo, useState } from 'react';
import { ProductFilters } from '../product/ProductFilters';
import { ProductGrid } from '../product/ProductGrid';

const DEFAULT_FILTERS = { sortBy: null, tags: [] };

export function CategoryContent({ data }) {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const visibleProducts = useMemo(() => {
    let list = data.products;

    if (filters.tags.length > 0) {
      list = list.filter((p) => filters.tags.some((tag) => p.tags?.includes(tag)));
    }

    if (filters.sortBy === 'lowest') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (filters.sortBy === 'highest') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (filters.sortBy === 'newest') {
      list = [...list].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return list;
  }, [data.products, filters]);

  return (
    <div className="grid w-full grid-cols-1 gap-2 md:grid-cols-[minmax(16rem,22rem)_1fr]">
      <ProductFilters onSetFilters={setFilters} products={data.products} />
      <ProductGrid products={visibleProducts} />
    </div>
  );
}
