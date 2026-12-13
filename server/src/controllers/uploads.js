import User from '../data/models/User.js';
import ApiError from '../utils/ApiError.js';
import catchAsync from '../utils/catchAsync.js';

export const uploadImg = catchAsync(async (req, res) => {
  const profilePic = req.file;
  const userId = req.params.id;

  if (String(userId) !== String(req.user.id))
    throw new ApiError('You can only change your own profile picture', 403);

  if (!profilePic) throw new ApiError('Profile picture was not passed', 400);

  const user = await User.query().findById(userId);
  if (!user) throw new ApiError('User not found!', 404);

  // full file path (not just the folder), with forward slashes
  const filePath = profilePic.path.replace(/\\/g, '/');
  await user.$query().patch({ profilePic: filePath });

  res.status(200).json({
    message: 'Profile picture has been uploaded',
    profilePic: filePath,
  });
});
