import { useState } from 'react';
import { ShoppingCart } from 'lucide-react';
import { QuantityInput } from './QuantityInput';

const UNITS = [
  { value: 'pcs', label: 'Pieces' },
  { value: 'kg', label: 'Kilograms' },
  { value: 'g', label: 'Grams' },
];

export function ProductPurchase({ productId, unitPrice }) {
  const [quantity, setQuantity] = useState(1);
  const [unit, setUnit] = useState('pcs');

  const total = unitPrice * quantity;

  function handleAddToCart() {
    // TODO: dispatch to cart
    console.log({ productId, quantity, unit });
  }

  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <QuantityInput value={quantity} onChange={setQuantity} />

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
    </>
  );
}
