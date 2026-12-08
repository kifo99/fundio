import express from 'express';
import { getUser, getVendorById } from '../controllers/user.js';
import { authenticate } from '../middleware/authentication.js';
const route = express.Router();

route.get('/vendor/:vendorId', getVendorById);

route.get('/', authenticate, getUser);

export default route;
