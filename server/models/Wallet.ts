import mongoose from 'mongoose';

const WalletSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  balance: { type: Number, default: 0, min: 0 },
  updatedAt: { type: Date, default: Date.now }
});

export const Wallet = mongoose.model('Wallet', WalletSchema);