import express from 'express';
import { getVendor, verifyVendor } from '../controllers/admin.js';
import { protect } from '../middleware/protect.js';
import { restrictTo } from '../middleware/restrictTo.js';
import { ROLES } from '../utils/roles.js';

const route = express.Router();

route.use(protect, restrictTo(ROLES.ADMIN));

route.get('/vendor/:id', getVendor);
route.patch('/verify/vendor/:id', verifyVendor);

export default route;
