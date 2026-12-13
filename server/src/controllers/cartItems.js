import { UniqueViolationError } from 'objection';
import CartItems from '../data/models/CartItems.js';
import Cart from '../data/models/Cart.js';
import Product from '../data/models/Product.js';
import ApiError from '../utils/ApiError.js';
import catchAsync from '../utils/catchAsync.js';
import { getOwnedCart } from '../utils/getOwnedCart.js';

// the logged-in user's cart item for a product (scoped to their own carts)
export const getCartItem = catchAsync(async (req, res) => {
  const { productId } = req.params;

  const item = await CartItems.query()
    .where('productId', productId)
    .whereIn('cartId', Cart.query().select('id').where('userId', req.user.id))
    .first();
  if (!item) throw new ApiError('Item was not found', 404);

  res.status(200).json({ message: 'Successfully fetched data', item });
});

export const addToCart = catchAsync(async (req, res) => {
  const { cartId, productId } = req.params;
  const { quantity } = req.body;

  if (!Number.isInteger(quantity) || quantity < 1)
    throw new ApiError('quantity must be a positive integer', 400);

  await getOwnedCart(cartId, req.user.id);

  const product = await Product.query().findById(productId);
  if (!product) throw new ApiError('Product was not found!', 404);

  const existing = await CartItems.query().findOne({ cartId, productId });
  if (existing) throw new ApiError('Product already exists in cart!', 409);

  try {
    const item = await CartItems.query().insert({
      cartId: Number(cartId),
      productId: Number(productId),
      quantity,
    });

    res.status(201).json({ message: 'Successfully added to cart', item });
  } catch (err) {
    // two simultaneous requests passed the check above (needs the unique index)
    if (err instanceof UniqueViolationError)
      throw new ApiError('Product already exists in cart!', 409);
    throw err;
  }
});

export const removeFromCart = catchAsync(async (req, res) => {
  const { itemId } = req.params;

  const item = await CartItems.query().findById(itemId).withGraphFetched('cart');
  if (!item) throw new ApiError('Item was not found!', 404);

  if (String(item.cart?.userId) !== String(req.user.id))
    throw new ApiError('User is not authorized to modify this cart!', 403);

  await CartItems.query().deleteById(itemId);

  res.status(200).json({ message: 'Item successfully removed from cart' });
});
