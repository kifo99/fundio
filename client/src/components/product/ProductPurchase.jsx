import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useSelector } from 'react-redux';
import { ShoppingCart } from 'lucide-react';
import { QuantityInput } from './QuantityInput';
import { useAddToCart, useCart, useCreateCart } from '../../queries/cart.queries';

const UNITS = [
  { value: 'pcs', label: 'Pieces' },
  { value: 'kg', label: 'Kilograms' },
  { value: 'g', label: 'Grams' },
];

export function ProductPurchase({ productId, unitPrice }) {
  const navigate = useNavigate();
  const isAuth = useSelector((state) => state.auth.isAuth);
  const [quantity, setQuantity] = useState(1);
  const [unit, setUnit] = useState('pcs');

  const { data: cartData, isLoading: isCartLoading } = useCart(isAuth);
  const { mutateAsync: createCart, isPending: isCreatingCart } = useCreateCart();
  const { mutate: addToCart, isPending: isAdding } = useAddToCart();

  const total = unitPrice * quantity;
  const isBusy = isCartLoading || isCreatingCart || isAdding;
  console.log(isAuth);

  async function handleAddToCart() {
    if (!isAuth) {
      navigate('/auth', { state: { pendingCartItem: { productId, quantity } } });
      return;
    }

    // server returns an array of the user's carts
    let cartId = cartData?.cart?.[0]?.id;

    if (!cartId) {
      const created = await createCart();
      cartId = created.cart.id;
    }

    addToCart({ cartId, productId, quantity });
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
          disabled={isBusy}
          className="flex items-center gap-2 rounded-xl bg-[#3D5A45] px-5 py-3 font-bold text-white transition-colors hover:bg-[#2f4636] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D5A45] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <ShoppingCart size={20} />
          {isAdding ? 'Adding…' : 'Add to cart'}
        </button>
      </div>
    </>
  );
}
