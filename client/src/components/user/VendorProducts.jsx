import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useCategoryProducts } from '../../queries/product.queries';
import { ProductCard } from '../product/ProductCard';

export function VendorProducts({ vendorId }) {
  const [isOpen, setIsOpen] = useState(false);
  const { data: categories, isLoading, isError } = useCategoryProducts();

  if (isLoading) return <p className="text-[#3D5A45]">Loading products…</p>;
  if (isError) return <p className="text-red-700">Couldn't load products.</p>;

  const products = categories
    .flatMap((c) => c.products)
    .filter((p) => String(p.vendorId) === vendorId);

  return (
    <section className="border-t-2 border-[#807e7e]/40 pt-4">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between rounded-lg px-2 py-3 text-left text-2xl font-bold text-[#3D5A45] hover:bg-[#3D5A45]/5"
      >
        {isOpen ? 'Hide products' : 'Show products'} ({products.length})
        <ChevronDown
          size={26}
          className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <div className="pt-4">
            {products.length === 0 ? (
              <p className="text-gray-500">This vendor has no products yet.</p>
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {products.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
