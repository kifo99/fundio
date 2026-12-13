import express from 'express';
import { addCart, deleteCart, getCart, getItems } from '../controllers/cart.js';
import { protect } from '../middleware/protect.js';

const route = express.Router();

route.use(protect);

route.get('/', getCart);
route.get('/:cartId/items', getItems);
route.post('/', addCart);
route.delete('/:cartId', deleteCart);

export default route;
