import { Euro } from 'lucide-react';

export function ProductPrice({ price, finalPrice, discount }) {
  return (
    <div className="flex items-baseline gap-3">
      <p className="flex items-center text-3xl font-bold text-[#B78449]">
        <Euro size={26} strokeWidth={2.5} />
        {finalPrice.toFixed(2)}
      </p>
      {discount > 0 && <p className="text-lg text-gray-400 line-through">€{price.toFixed(2)}</p>}
    </div>
  );
}
