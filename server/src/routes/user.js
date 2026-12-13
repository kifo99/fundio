import express from 'express';
import { getUser, getVendorById } from '../controllers/user.js';
import { protect } from '../middleware/protect.js';

const route = express.Router();

route.get('/vendor/:vendorId', getVendorById); // public: guests see vendor cards
route.get('/:id', protect, getUser);

export default route;
