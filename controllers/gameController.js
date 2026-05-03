import Game from '../models/Game.js';
import Review from '../models/Review.js';
import { validationResult } from 'express-validator';

// Get all games
export const getAllGames = async (req, res) => {
  try {
    const games = await Game.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, games });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Get game by ID
export const getGameById = async (req, res) => {
  try {
    const game = await Game.findById(req.params.id);
    
    if (!game) {
      return res.status(404).json({ error: 'Game not found' });
    }
    
    // Get game reviews
    const reviews = await Review.find({ game: req.params.id })
      .populate('user', 'username profileImage')
      .sort({ createdAt: -1 });
    
    res.status(200).json({ 
      success: true, 
      game,
      reviews
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Create new game
export const createGame = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  
  try {
    // Ensure user is admin
    if (req.session.user.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized' });
    }
    
    const {
      title,
      description,
      genre,
      releaseDate,
      developer,
      publisher,
      price,
      platform
    } = req.body;
    
    // Handle image upload
    if (!req.file) {
      return res.status(400).json({ error: 'Game image is required' });
    }
    
    const game = new Game({
      title,
      description,
      genre,
      image: req.file.filename,
      releaseDate,
      developer,
      publisher,
      price,
      platform: Array.isArray(platform) ? platform : [platform]
    });
    
    await game.save();
    
    res.status(201).json({ success: true, game });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Update game
export const updateGame = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  
  try {
    // Ensure user is admin
    if (req.session.user.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized' });
    }
    
    let game = await Game.findById(req.params.id);
    
    if (!game) {
      return res.status(404).json({ error: 'Game not found' });
    }
    
    const {
      title,
      description,
      genre,
      releaseDate,
      developer,
      publisher,
      price,
      platform
    } = req.body;
    
    // Update fields
    if (title) game.title = title;
    if (description) game.description = description;
    if (genre) game.genre = genre;
    if (releaseDate) game.releaseDate = releaseDate;
    if (developer) game.developer = developer;
    if (publisher) game.publisher = publisher;
    if (price) game.price = price;
    if (platform) game.platform = Array.isArray(platform) ? platform : [platform];
    
    // Update image if provided
    if (req.file) {
      game.image = req.file.filename;
    }
    
    await game.save();
    
    res.status(200).json({ success: true, game });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Delete game
export const deleteGame = async (req, res) => {
  try {
    // Ensure user is admin
    if (req.session.user.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized' });
    }
    
    const game = await Game.findById(req.params.id);
    
    if (!game) {
      return res.status(404).json({ error: 'Game not found' });
    }
    
    // Delete game and associated reviews
    await Review.deleteMany({ game: req.params.id });
    await game.remove();
    
    res.status(200).json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Add game review
export const addReview = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  
  try {
    // Check if user is authenticated
    if (!req.session.user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }
    
    const { rating, comment } = req.body;
    const gameId = req.params.id;
    
    // Check if game exists
    const game = await Game.findById(gameId);
    if (!game) {
      return res.status(404).json({ error: 'Game not found' });
    }
    
    // Check if user already reviewed this game
    const existingReview = await Review.findOne({
      game: gameId,
      user: req.session.user.id
    });
    
    if (existingReview) {
      return res.status(400).json({ error: 'You have already reviewed this game' });
    }
    
    // Create new review
    const review = new Review({
      game: gameId,
      user: req.session.user.id,
      rating,
      comment
    });
    
    await review.save();
    
    // Update game rating
    const reviews = await Review.find({ game: gameId });
    const avgRating = reviews.reduce((acc, item) => acc + item.rating, 0) / reviews.length;
    
    game.rating = avgRating;
    await game.save();
    
    // Populate user info in the response
    const populatedReview = await Review.findById(review._id)
      .populate('user', 'username profileImage');
    
    res.status(201).json({ success: true, review: populatedReview });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};