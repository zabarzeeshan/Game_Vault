import Feedback from '../models/Feedback.js';
import { validationResult } from 'express-validator';

// Submit feedback
export const submitFeedback = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  
  try {
    const { name, email, subject, message } = req.body;
    
    const feedback = new Feedback({
      name,
      email,
      subject,
      message
    });
    
    await feedback.save();
    
    res.status(201).json({ 
      success: true, 
      message: 'Feedback submitted successfully' 
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Get all feedback (admin only)
export const getAllFeedback = async (req, res) => {
  try {
    // Ensure user is admin
    if (req.session.user.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized' });
    }
    
    const feedback = await Feedback.find().sort({ createdAt: -1 });
    
    res.status(200).json({ success: true, feedback });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Get feedback by ID (admin only)
export const getFeedbackById = async (req, res) => {
  try {
    // Ensure user is admin
    if (req.session.user.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized' });
    }
    
    const feedback = await Feedback.findById(req.params.id);
    
    if (!feedback) {
      return res.status(404).json({ error: 'Feedback not found' });
    }
    
    res.status(200).json({ success: true, feedback });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Delete feedback (admin only)
export const deleteFeedback = async (req, res) => {
  try {
    // Ensure user is admin
    if (req.session.user.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized' });
    }
    
    const feedback = await Feedback.findById(req.params.id);
    
    if (!feedback) {
      return res.status(404).json({ error: 'Feedback not found' });
    }
    
    await feedback.remove();
    
    res.status(200).json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};