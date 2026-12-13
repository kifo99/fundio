import User from '../data/models/User.js';
import ApiError from '../utils/ApiError.js';
import catchAsync from '../utils/catchAsync.js';
import { ROLES } from '../utils/roles.js';
import { serializeUser } from '../utils/serializeUser.js';

export const getVendor = catchAsync(async (req, res) => {
  const user = await User.query().findById(req.params.id);
  if (!user) throw new ApiError('User not found', 404);

  res.status(200).json({
    message: `User: ${user.firstName} ${user.lastName}`,
    user: serializeUser(user, req.user),
  });
});

// Route must be: protect + restrictTo(ROLES.ADMIN)
export const verifyVendor = catchAsync(async (req, res) => {
  const { id } = req.params;
  const { isVerified } = req.body;

  if (typeof isVerified !== 'boolean') throw new ApiError('isVerified must be true or false', 400);

  const user = await User.query().findById(id);
  if (!user) throw new ApiError('User is not found', 404);

  if (user.role === ROLES.ADMIN) throw new ApiError('Admin accounts cannot be changed here', 403);

  const updates = isVerified
    ? { role: ROLES.VENDOR, emailVerified: true, vendorStatus: 'verified' }
    : { role: ROLES.USER, emailVerified: false, vendorStatus: 'rejected' };

  const updated = await user.$query().patchAndFetch(updates);

  res.status(200).json({
    message: isVerified ? 'Vendor verified' : 'Vendor verification denied.',
    user: serializeUser(updated, req.user),
  });
});
