import { ProductCard } from './ProductCard';
import { useCategoryProducts } from '../../queries/product.queries';

export function ProductGrid() {
  const { data: categories, isError, isLoading } = useCategoryProducts();

  if (isLoading) return <div className="p-6 text-[#3D5A45]">Loading products…</div>;
  if (isError) return <div className="p-6 text-red-700">Couldn't load products.</div>;
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
      {categories.map((cat) =>
        cat.products.map((prod) => <ProductCard key={prod.id} product={prod} />),
      )}
    </div>
  );
}
