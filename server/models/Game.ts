import mongoose from 'mongoose';

const GameSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  category: { type: String, required: true }, // slots, table, etc.
  thumbnailUrl: { type: String },
  demoUrl: { type: String }, // URL to iframe source
  enabled: { type: Boolean, default: true },
  provider: { type: String },
  createdAt: { type: Date, default: Date.now }
});

export const Game = mongoose.model('Game', GameSchema);