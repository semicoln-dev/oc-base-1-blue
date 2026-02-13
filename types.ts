export interface User {
  id: string;
  email: string;
  username: string;
  role: 'user' | 'admin';
  walletBalance: number;
  vipLevel: number;
  createdAt: string;
  lastDailyBonusClaim?: string;
}

export interface Game {
  id: string;
  title: string;
  slug: string;
  category: 'slots' | 'table' | 'live' | 'arcade';
  provider: string;
  thumbnailUrl: string;
  imagePrompt?: string;
  isHot?: boolean;
  isNew?: boolean;
}

export interface Transaction {
  id: string;
  type: 'bonus' | 'bet' | 'win' | 'deposit_mock';
  amount: number;
  gameId?: string;
  timestamp: string;
  description: string;
}

export interface Promo {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  code: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}