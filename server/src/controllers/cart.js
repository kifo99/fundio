import Cart from '../data/models/Cart.js';
import CartItems from '../data/models/CartItems.js';
import catchAsync from '../utils/catchAsync.js';
import { getOwnedCart } from '../utils/getOwnedCart.js';

// retrieves the user's carts (array, the client reads cart[0])
export const getCart = catchAsync(async (req, res) => {
  const cart = await Cart.query().where('userId', req.user.id);

  res.status(200).json({ message: 'User cart', cart });
});

export const getItems = catchAsync(async (req, res) => {
  const cart = await getOwnedCart(req.params.cartId, req.user.id);
  const items = await cart.$relatedQuery('items');

  res.status(200).json({ message: 'Successfully fetched items', items });
});

// creates the user's cart, or returns the existing one
export const addCart = catchAsync(async (req, res) => {
  const userId = Number(req.user.id);

  const existing = await Cart.query().findOne({ userId });
  if (existing) {
    return res.status(200).json({ message: 'Cart already exists', cart: existing });
  }

  const cart = await Cart.query().insert({ userId });

  res.status(201).json({ message: 'Cart created successfully', cart });
});

export const deleteCart = catchAsync(async (req, res) => {
  const { cartId } = req.params;
  await getOwnedCart(cartId, req.user.id);

  await Cart.transaction(async (trx) => {
    await CartItems.query(trx).delete().where('cartId', cartId);
    await Cart.query(trx).deleteById(cartId);
  });

  res.status(200).json({ message: 'Cart deleted.' });
});
