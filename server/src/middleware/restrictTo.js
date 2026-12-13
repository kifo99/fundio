import ApiError from '../utils/ApiError.js';

export const restrictTo =
  (...roles) =>
  (req, res, next) => {
    if (!roles.includes(req.user?.role))
      return next(new ApiError('You do not have permission to do this', 403));
    next();
  };
