import CartItems from '../data/models/CartItems.js';
import Cart from '../data/models/Cart.js';
import ApiError from '../utils/ApiError.js';
import catchAsync from '../utils/catchAsync.js';

export const getCartItem = catchAsync(async (req, res, next) => {
  const productId = req.params.productId;
  if (!productId) throw new ApiError('Product id is not valid', 400);

  const item = await CartItems.query().select('*').where('productId', '=', productId);
  if (!item) throw new ApiError('Item was not found', 404);

  res.status(200).json({
    message: 'Successfully fetched data',
    item: item,
  });
});

export const createCartItem = catchAsync(async (req, res, next) => {
  const userId = req.user.userId;
  const { cartId, productId } = req.params;
  const quantity = req.body.quantity;

  if (!cartId || !productId) throw new ApiError('cartId and productId are required', 400);

  if (!Number.isInteger(quantity) || quantity < 1)
    throw new ApiError('quantity must be a positive integer', 400);

  const cart = await Cart.query().findById(cartId);

  if (!cart) throw new ApiError('Cart was not found!', 404);

  if (String(cart.userId) !== String(userId))
    throw new ApiError('User is not authorized to create this cart item!', 403);

  await CartItems.query().insert({ cartId, productId, quantity });

  res.status(200).json({ message: 'Cart item was created' });
});

export const addToCart = catchAsync(async (req, res) => {
  const userId = req.user.userId;
  const { cartId, productId } = req.params;
  const { quantity } = req.body;

  if (!Number.isInteger(quantity) || quantity < 1)
    throw new ApiError('quantity must be a positive integer', 400);

  const cart = await Cart.query().findById(cartId);
  if (!cart) throw new ApiError('Cart was not found!', 404);

  if (String(cart.userId) !== String(userId))
    throw new ApiError('User is not authorized to modify this cart!', 403);

  const product = await Product.query().findById(productId);
  if (!product) throw new ApiError('Product was not found!', 404);

  const existing = await CartItems.query().findOne({ cartId, productId });
  if (existing) throw new ApiError('Product already exists in cart!', 409);

  const item = await CartItems.query().insert({
    cartId: Number(cartId),
    productId: Number(productId),
    quantity,
  });

  res.status(201).json({ message: 'Successfully added to cart', item });
});

export const removeFromCart = catchAsync(async (req, res) => {
  const { itemId } = req.params;
  const userId = req.user.userId;

  const item = await CartItems.query().findById(itemId).withGraphFetched('cart');
  if (!item) throw new ApiError('Item was not found!', 404);

  if (String(item.cart.userId) !== String(userId))
    throw new ApiError('User is not authorized to modify this cart!', 403);

  await CartItems.query().deleteById(itemId);

  res.status(200).json({ message: 'Item successfully removed from cart' });
});
