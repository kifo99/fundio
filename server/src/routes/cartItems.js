import express from 'express';
import { addToCart, getCartItem, removeFromCart } from '../controllers/cartItems.js';
import { protect } from '../middleware/protect.js';

const route = express.Router();

route.use(protect);

route.get('/:productId/item', getCartItem);
route.post('/:cartId/:productId/item', addToCart);
route.delete('/items/:itemId', removeFromCart);

export default route;
