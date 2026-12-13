import express from 'express';
import multer from 'multer';
import path from 'path';
import ApiError from '../utils/ApiError.js';
import { protect } from '../middleware/protect.js';
import { uploadImg } from '../controllers/uploads.js';

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.resolve('public/uploads/image')),
  filename: (req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${file.fieldname}-${unique}${path.extname(file.originalname).toLowerCase()}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (['image/jpeg', 'image/png', 'image/webp'].includes(file.mimetype)) return cb(null, true);
    cb(new ApiError('Only JPEG, PNG or WebP images are allowed', 400));
  },
});

const route = express.Router();

// the form field must be named "profilePic"
route.post('/:id/image', protect, upload.single('profilePic'), uploadImg);

export default route;
