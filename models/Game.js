import mongoose from 'mongoose';

const GameSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Game title is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Game description is required']
  },
  genre: {
    type: String,
    required: [true, 'Genre is required']
  },
  image: {
    type: String,
    required: [true, 'Game image is required']
  },
  releaseDate: {
    type: Date,
    required: [true, 'Release date is required']
  },
  developer: {
    type: String,
    required: [true, 'Developer is required']
  },
  publisher: {
    type: String,
    required: [true, 'Publisher is required']
  },
  price: {
    type: Number,
    required: [true, 'Price is required']
  },
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0
  },
  platform: {
    type: [String],
    required: [true, 'Platform is required']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Game = mongoose.model('Game', GameSchema);

export default Game;