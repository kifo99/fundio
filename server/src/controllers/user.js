import User from '../data/models/User.js';
import ApiError from '../utils/ApiError.js';
import catchAsync from '../utils/catchAsync.js';
import { ROLES } from '../utils/roles.js';
import { serializeUser } from '../utils/serializeUser.js';

export const getVendorById = catchAsync(async (req, res) => {
  const user = await User.query().findById(req.params.vendorId);
  if (!user || user.role !== ROLES.VENDOR) throw new ApiError('Vendor was not found!', 404);

  res.status(200).json({
    message: 'vendor has been found!',
    vendor: serializeUser(user, req.user),
  });
});

export const getUser = catchAsync(async (req, res) => {
  const user = await User.query().findById(req.params.id);
  if (!user) throw new ApiError('User not found!', 404);

  res.status(200).json({
    message: 'User has been found',
    user: serializeUser(user, req.user),
  });
});
