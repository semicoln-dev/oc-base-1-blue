import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  status: { type: String, enum: ['active', 'locked', 'self-excluded'], default: 'active' },
  selfExclusionUntil: { type: Date },
  createdAt: { type: Date, default: Date.now }
});

export const User = mongoose.model('User', UserSchema);