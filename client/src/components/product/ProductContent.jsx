import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { ArrowLeft, Euro, Minus, Plus, ShoppingCart, Store } from 'lucide-react';
import { useGetVendor } from '../../queries/user.queries';

const UNITS = [
  { value: 'pcs', label: 'Pieces' },
  { value: 'kg', label: 'Kilograms' },
  { value: 'g', label: 'Grams' },
];

export function ProductContent({ product }) {
  const navigate = useNavigate();
  const images = product.images?.length ? product.images : [product.productImg];

  const { data: vendor, isLoading, isError } = useGetVendor(product.vendorId);

  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [unit, setUnit] = useState('pcs');

  const finalPrice = product.price * (1 - (product.discount ?? 0) / 100);
  const total = finalPrice * quantity;

  function handleAddToCart() {
    // TODO: dispatch to cart
    console.log({ productId: product.id, quantity, unit });
  }

  return (
    <section className="flex flex-col gap-6">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="flex w-fit items-center gap-1 text-sm font-medium text-[#3D5A45] hover:underline"
      >
        <ArrowLeft size={18} />
        Back
      </button>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Images */}
        <div className="flex flex-col gap-3">
          <div className="aspect-4/3 w-full overflow-hidden rounded-xl bg-[#EEF2EC]">
            <img
              src={images[activeImage]}
              alt={product.productName}
              className="h-full w-full object-cover"
            />
          </div>

          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  className={`h-16 w-20 shrink-0 overflow-hidden rounded-lg border-2 ${
                    i === activeImage ? 'border-[#3D5A45]' : 'border-transparent'
                  }`}
                >
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col gap-5">
          {/* Vendor */}
          {isLoading && <div className="h-12 w-48 animate-pulse rounded-lg bg-[#EEF2EC]" />}

          {vendor && (
            <Link
              to={`/vendor/${product.vendorId}`}
              className="flex w-fit items-center gap-3 rounded-lg border border-[#3D5A45]/20 px-3 py-2 transition-colors hover:border-[#3D5A45] hover:bg-[#3D5A45]/5"
            >
              <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-full bg-[#EEF2EC] text-[#3D5A45]">
                {vendor.avatar ? (
                  <img src={vendor.avatar} alt="" className="h-full w-full object-cover" />
                ) : (
                  <Store size={20} />
                )}
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-xs text-gray-500">Sold by</span>
                <span className="font-semibold text-[#3D5A45]">
                  {vendor.name ?? `Vendor #${product.vendorId}`}
                </span>
              </span>
            </Link>
          )}

          {isError && <p className="text-sm text-gray-500">Vendor info unavailable.</p>}

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <p className="flex items-center text-3xl font-bold text-[#B78449]">
              <Euro size={26} strokeWidth={2.5} />
              {finalPrice.toFixed(2)}
            </p>
            {product.discount > 0 && (
              <p className="text-lg text-gray-400 line-through">€{product.price.toFixed(2)}</p>
            )}
          </div>

          <p className="text-base leading-relaxed text-gray-700">{product.description}</p>

          {product.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#3D5A45]/40 px-3 py-0.5 text-sm capitalize text-[#3D5A45]"
                >
                  {tag.replace(/-/g, ' ')}
                </span>
              ))}
            </div>
          )}

          {/* Quantity + unit */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-lg border-2 border-[#3D5A45]/40">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-2 text-[#3D5A45] hover:bg-[#3D5A45]/10"
              >
                <Minus size={16} />
              </button>
              <input
                type="number"
                min={1}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                className="w-14 bg-transparent text-center font-semibold text-[#3D5A45] outline-none"
              />
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => q + 1)}
                className="p-2 text-[#3D5A45] hover:bg-[#3D5A45]/10"
              >
                <Plus size={16} />
              </button>
            </div>

            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              aria-label="Unit"
              className="rounded-lg border-2 border-[#3D5A45]/40 bg-white px-3 py-2 text-[#3D5A45] outline-none focus:border-[#3D5A45]"
            >
              {UNITS.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-[#807e7e]/30 pt-4">
            <p className="text-lg text-gray-700">
              Total: <span className="font-bold text-[#B78449]">€{total.toFixed(2)}</span>
            </p>
            <button
              type="button"
              onClick={handleAddToCart}
              className="flex items-center gap-2 rounded-xl bg-[#3D5A45] px-5 py-3 font-bold text-white transition-colors hover:bg-[#2f4636] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D5A45] focus-visible:ring-offset-2"
            >
              <ShoppingCart size={20} />
              Add to cart
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
