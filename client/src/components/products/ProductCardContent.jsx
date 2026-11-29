import { Link } from 'react-router';
import { Euro, ShoppingCart } from 'lucide-react';

export function ProductCardContent({ id, title, description, price }) {
  return (
    <div className="flex flex-1 flex-col gap-1.5 p-3">
      <h2 className="truncate text-base font-bold text-[#3D5A45]">{title}</h2>

      <div className="flex items-start justify-between gap-2">
        <p className="line-clamp-2 flex-1 text-xs text-gray-600">{description}</p>
        <p className="flex shrink-0 items-center text-sm font-semibold text-[#B78449]">
          <Euro size={14} strokeWidth={2.5} />
          {price}
        </p>
      </div>

      <div className="mt-auto flex items-center justify-between pt-2">
        <Link to={`/product/${id}`} className="text-sm font-medium text-[#3D5A45] hover:underline">
          More
        </Link>
        <button
          type="button"
          aria-label="Add to cart"
          className="rounded-md bg-[#3D5A45] p-1.5 text-white transition-colors hover:bg-[#2F4736]"
        >
          <ShoppingCart size={16} />
        </button>
      </div>
    </div>
  );
}
