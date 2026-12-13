import { useDispatch } from 'react-redux';
import { setCredentials } from '../store/authSlice.js';
import { useLocation, useNavigate } from 'react-router';
import { useAddToCart } from '../queries/cart.queries.js';

export function useAuthSuccess() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const addToCart = useAddToCart();

  return async (data) => {
    dispatch(setCredentials(data));

    const pendingCartItem = location.state?.pendingCartItem;
    if (!pendingCartItem) {
      navigate('/');
      return;
    }

    try {
      await addToCart.mutateAsync(pendingCartItem);
    } catch {
      navigate(`/product/${pendingCartItem.productId}`, { replace: true });
      return;
    }

    navigate(`/product/${pendingCartItem.productId}`, { replace: true });
  };
}
