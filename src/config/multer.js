const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');

// Ensure upload directories exist
const ensureDir = (dirPath) => {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
};

const XRAY_UPLOAD_DIR = path.join(process.cwd(), 'src', 'uploads', 'xrays');
const AVATAR_UPLOAD_DIR = path.join(process.cwd(), 'src', 'uploads', 'avatars');

ensureDir(XRAY_UPLOAD_DIR);
ensureDir(AVATAR_UPLOAD_DIR);

// File filter for images (jpg/png only)
const imageFileFilter = (req, file, cb) => {
  const allowedMimeTypes = ['image/jpeg', 'image/png'];
  if (allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Only JPG and PNG image files are allowed'), false);
  }
};

// X-ray upload storage
const xrayStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, XRAY_UPLOAD_DIR);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const randomPart = uuidv4().split('-')[0];
    cb(null, `xray-${Date.now()}-${randomPart}${ext}`);
  },
});

// Avatar upload storage
const avatarStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, AVATAR_UPLOAD_DIR);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const randomPart = uuidv4().split('-')[0];
    cb(null, `avatar-${Date.now()}-${randomPart}${ext}`);
  },
});

// X-ray upload config: max 10MB, jpg/png only
const xrayUpload = multer({
  storage: xrayStorage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB
  },
  fileFilter: imageFileFilter,
});

// Avatar upload config: max 2MB, jpg/png only
const avatarUpload = multer({
  storage: avatarStorage,
  limits: {
    fileSize: 2 * 1024 * 1024, // 2MB
  },
  fileFilter: imageFileFilter,
});

module.exports = {
  xrayUpload,
  avatarUpload,
};
