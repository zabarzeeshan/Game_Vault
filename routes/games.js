import express from 'express';
import { body } from 'express-validator';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import { 
  getAllGames, 
  getGameById, 
  createGame,
  updateGame,
  deleteGame,
  addReview
} from '../controllers/gameController.js';
import { isAuthenticated, isAdmin } from '../middlewares/auth.js';

const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Set up multer storage for game images
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../public/uploads/games'));
  },
  filename: (req, file, cb) => {
    cb(null, `game-${Date.now()}${path.extname(file.originalname)}`);
  }
});

// File filter for images
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Only image files are allowed!'), false);
  }
};

const upload = multer({ 
  storage, 
  fileFilter,
  limits: { fileSize: 1024 * 1024 * 5 } // 5MB limit
});

// Get all games
router.get('/', getAllGames);

// Get game by ID
router.get('/:id', getGameById);

// Create new game (admin only)
router.post(
  '/',
  isAuthenticated,
  isAdmin,
  upload.single('image'),
  [
    body('title')
      .trim()
      .isLength({ min: 2 })
      .withMessage('Title must be at least 2 characters'),
    body('description')
      .trim()
      .isLength({ min: 10 })
      .withMessage('Description must be at least 10 characters'),
    body('genre')
      .trim()
      .notEmpty()
      .withMessage('Genre is required'),
    body('releaseDate')
      .isDate()
      .withMessage('Valid release date is required'),
    body('developer')
      .trim()
      .notEmpty()
      .withMessage('Developer is required'),
    body('publisher')
      .trim()
      .notEmpty()
      .withMessage('Publisher is required'),
    body('price')
      .isNumeric()
      .withMessage('Price must be a number'),
    body('platform')
      .notEmpty()
      .withMessage('At least one platform is required')
  ],
  createGame
);

// Update game (admin only)
router.put(
  '/:id',
  isAuthenticated,
  isAdmin,
  upload.single('image'),
  updateGame
);

// Delete game (admin only)
router.delete('/:id', isAuthenticated, isAdmin, deleteGame);

// Add review to a game
router.post(
  '/:id/reviews',
  isAuthenticated,
  [
    body('rating')
      .isInt({ min: 1, max: 5 })
      .withMessage('Rating must be between 1 and 5'),
    body('comment')
      .trim()
      .isLength({ min: 5 })
      .withMessage('Comment must be at least 5 characters')
  ],
  addReview
);

export default router;