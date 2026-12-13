import User from '../data/models/User.js';
import ApiError from '../utils/ApiError.js';
import catchAsync from '../utils/catchAsync.js';
import { validationResult } from 'express-validator';
import bcrypt from 'bcrypt';
import 'dotenv/config';
import { signToken } from '../utils/signToken.js';
import { ROLES } from '../utils/roles.js';

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
};

function sendAuthResponse(res, user, status) {
  const token = signToken(user);
  res.cookie('token', token, { ...cookieOptions, maxAge: 24 * 60 * 60 * 1000 });

  const { password, ...safeUser } = user;

  res.status(status).json({
    message: `Welcome: ${user.firstName}`,
    user: safeUser,
  });
}

function assertValid(req) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const messages = errors.formatWith((err) => err.msg).array();
    throw new ApiError(messages, 400);
  }
}

export const signup = catchAsync(async (req, res) => {
  assertValid(req);
  const { firstName, lastName, email, password } = req.body;

  const existing = await User.query().findOne({ email });
  if (existing) throw new ApiError('Email is already in use', 409);

  const hashedPassword = await bcrypt.hash(password, Number(process.env.SALT));

  const user = await User.query().insert({
    firstName,
    lastName,
    email,
    password: hashedPassword,
    role: ROLES.USER,
  });

  sendAuthResponse(res, user, 201);
});

export const login = catchAsync(async (req, res) => {
  assertValid(req);
  const { email, password } = req.body;

  const user = await User.query().findOne({ email });
  const valid = user && (await bcrypt.compare(password, user.password));
  if (!valid) throw new ApiError('Invalid email or password', 401);

  sendAuthResponse(res, user, 200);
});

export const logout = catchAsync(async (req, res) => {
  res.clearCookie('token', cookieOptions);
  res.status(200).json({ message: 'Logged out' });
});

export const me = catchAsync(async (req, res) => {
  const { password, ...safeUser } = req.user;
  res.status(200).json({ user: safeUser });
});
