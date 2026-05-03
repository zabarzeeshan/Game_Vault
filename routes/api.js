import express from 'express';
import { body } from 'express-validator';
import { 
  submitFeedback,
  getAllFeedback,
  getFeedbackById,
  deleteFeedback
} from '../controllers/feedbackController.js';
import { isAuthenticated, isAdmin } from '../middlewares/auth.js';

const router = express.Router();

// Submit feedback route
router.post(
  '/feedback',
  [
    body('name')
      .trim()
      .isLength({ min: 2 })
      .withMessage('Name must be at least 2 characters'),
    body('email')
      .isEmail()
      .withMessage('Please provide a valid email'),
    body('subject')
      .trim()
      .isLength({ min: 2 })
      .withMessage('Subject must be at least 2 characters'),
    body('message')
      .trim()
      .isLength({ min: 10 })
      .withMessage('Message must be at least 10 characters')
  ],
  submitFeedback
);

// Get all feedback (admin only)
router.get('/feedback', isAuthenticated, isAdmin, getAllFeedback);

// Get feedback by ID (admin only)
router.get('/feedback/:id', isAuthenticated, isAdmin, getFeedbackById);

// Delete feedback (admin only)
router.delete('/feedback/:id', isAuthenticated, isAdmin, deleteFeedback);

export default router;