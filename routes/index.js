import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { checkAuth } from '../middlewares/auth.js';

const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Apply auth check middleware to all routes
router.use(checkAuth);

// Home page route
router.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// About page route
router.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/about.html'));
});

// Contact page route
router.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/contact.html'));
});

// Games page route
router.get('/games', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/games.html'));
});

// Game details page route
router.get('/games/:id', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/game-details.html'));
});

// Login page route
router.get('/login', (req, res) => {
  // Redirect to home if already logged in
  if (req.session.user) {
    return res.redirect('/');
  }
  res.sendFile(path.join(__dirname, '../public/login.html'));
});

// Register page route
router.get('/register', (req, res) => {
  // Redirect to home if already logged in
  if (req.session.user) {
    return res.redirect('/');
  }
  res.sendFile(path.join(__dirname, '../public/register.html'));
});

// Profile page route (protected)
router.get('/profile', (req, res) => {
  // Redirect to login if not authenticated
  if (!req.session.user) {
    return res.redirect('/login');
  }
  res.sendFile(path.join(__dirname, '../public/profile.html'));
});

// Admin dashboard route (protected)
router.get('/admin', (req, res) => {
  // Redirect to login if not authenticated or not admin
  if (!req.session.user || req.session.user.role !== 'admin') {
    return res.redirect('/login');
  }
  res.sendFile(path.join(__dirname, '../public/admin.html'));
});

export default router;