import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';
import { useQueryClient } from '@tanstack/react-query'; // 1. new import
import { setCredentials } from '../store/authSlice.js';
import { useAddToCart, useCreateCart } from '../queries/cart.queries.js';
import { api } from '../lib/api.js';

export function useAuthSuccess() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const queryClient = useQueryClient(); // 2. new hook call
  const addToCart = useAddToCart();
  const createCart = useCreateCart();

  async function getCartId() {
    const { cart } = (await api.get('/cart')).data;
    if (cart?.[0]?.id) return cart[0].id;

    const created = await createCart.mutateAsync();
    return created?.cart?.id;
  }

  return async (data) => {
    dispatch(setCredentials(data));
    queryClient.setQueryData(['me'], data); // 3. new line

    const pendingCartItem = location.state?.pendingCartItem;
    if (!pendingCartItem) {
      navigate('/');
      return;
    }

    const productPath = `/product/${pendingCartItem.productId}`;

    try {
      const cartId = await getCartId();
      if (!cartId) throw new Error('Could not find your cart');

      await addToCart.mutateAsync({ ...pendingCartItem, cartId });
    } catch {
      // errors are already shown as toasts by the mutation's onError
    }

    navigate(productPath, { replace: true });
  };
}
