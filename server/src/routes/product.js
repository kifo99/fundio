import express from 'express';
import {
  addProduct,
  getProduct,
  deleteProduct,
  editProduct,
  getProductsByCategory,
  getVendorsProducts,
} from '../controllers/product.js';
import { protect } from '../middleware/protect.js';
import { restrictTo } from '../middleware/restrictTo.js';
import { ROLES } from '../utils/roles.js';

const route = express.Router();

route.get('/', getProductsByCategory);
route.get('/mine', protect, restrictTo(ROLES.VENDOR), getVendorsProducts); // before '/:productId'
route.get('/:productId', getProduct);

route.post('/', protect, restrictTo(ROLES.VENDOR), addProduct);
route.delete('/:productId', protect, deleteProduct);
route.patch('/:productId', protect, editProduct);

export default route;
