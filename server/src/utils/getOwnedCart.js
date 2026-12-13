import Cart from '../data/models/Cart.js';
import ApiError from './ApiError.js';

export async function getOwnedCart(cartId, userId) {
  const cart = await Cart.query().findById(cartId);
  if (!cart) throw new ApiError('Cart not found', 404);

  if (String(cart.userId) !== String(userId))
    throw new ApiError('You do not have permission to access this cart', 403);

  return cart;
}
