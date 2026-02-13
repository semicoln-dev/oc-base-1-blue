import { User, Game, Transaction, Promo } from '../types';
import { GoogleGenAI } from "@google/genai";

// Initialize Gemini API
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const STYLE_SUFFIX = 'mobile game poster, cartoon style, vibrant vector art, high saturation, professional game ui, 4k, digital illustration';

// Image Generation Queue to prevent Rate Limiting
class ImageGenerator {
  private queue: (() => Promise<void>)[] = [];
  private processing = false;
  private cache = new Map<string, string>();
  private quotaExceeded = false; // Circuit breaker for rate limits

  constructor() {
    // In-memory cache only to save localStorage for the UI components
  }

  async generate(prompt: string): Promise<string> {
    const fullPrompt = `${prompt}, ${STYLE_SUFFIX}`;
    
    // Return cached image if available (in-memory)
    if (this.cache.has(fullPrompt)) {
      return this.cache.get(fullPrompt)!;
    }

    // Circuit breaker: If quota exceeded, return placeholder immediately
    if (this.quotaExceeded) {
      return this.getPlaceholder(prompt);
    }

    return new Promise((resolve) => {
      // Add request to queue
      this.queue.push(async () => {
        // Double check inside execution in case it flipped while queued
        if (this.quotaExceeded) {
            resolve(this.getPlaceholder(prompt));
            return;
        }

        // Re-check cache in case it was populated while queued
        if (this.cache.has(fullPrompt)) {
          resolve(this.cache.get(fullPrompt)!);
          return;
        }

        try {
          const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
              parts: [{ text: fullPrompt }]
            }
          });
          
          let imageUrl = '';
          // Extract base64 image data
          for (const part of response.candidates?.[0]?.content?.parts || []) {
             if (part.inlineData) {
               imageUrl = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
               break;
             }
          }
          
          if (!imageUrl) throw new Error("No image data found");

          this.cache.set(fullPrompt, imageUrl);
          resolve(imageUrl);
        } catch (error: any) {
          // Check for 429 Resource Exhausted or other quota errors
          const isQuotaError = 
            error.status === 429 || 
            error.code === 429 ||
            (error.message && (
              error.message.includes('429') || 
              error.message.toLowerCase().includes('quota') ||
              error.message.includes('RESOURCE_EXHAUSTED')
            )) ||
            (error.error && error.error.code === 429) ||
            (error.error && error.error.status === 'RESOURCE_EXHAUSTED');

          if (isQuotaError) {
             if (!this.quotaExceeded) {
               console.warn("Gemini Quota Exceeded. Switching to static placeholders for this session.");
               this.quotaExceeded = true;
             }
          } else {
             // Only log unexpected errors
             console.error("Gemini Gen Error:", error);
          }

          // Return a fallback placeholder
          resolve(this.getPlaceholder(prompt)); 
        }
      });
      
      this.processQueue();
    });
  }

  private getPlaceholder(prompt: string) {
    // Return the high quality placeholder for errors too
    return PLACEHOLDER_IMG;
  }

  private async processQueue() {
    if (this.processing || this.queue.length === 0) return;
    this.processing = true;

    const task = this.queue.shift();
    if (task) {
      await task();
      // Increase delay to 3 seconds to be safer against rate limits
      await new Promise(resolve => setTimeout(resolve, 3000));
    }

    this.processing = false;
    // Continue processing if there are more items
    if (this.queue.length > 0) {
      this.processQueue();
    }
  }
}

// Updated Placeholder Image (Dragon's Hoard / Casino Theme)
const PLACEHOLDER_IMG = 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop';
const imageGenerator = new ImageGenerator();

// Initial Mock Data with Provided URLs
const MOCK_GAMES: Game[] = [
  { 
    id: '1', 
    title: "Dragon's Hoard", 
    slug: 'dragons-hoard', 
    category: 'slots', 
    provider: 'MekaSoft', 
    thumbnailUrl: 'https://meka.metahost.asia/provider/cq9/en/152.png',
    isHot: true 
  },
  { 
    id: '2', 
    title: "Pirate's Booty", 
    slug: 'pirates-booty', 
    category: 'table', 
    provider: 'SevenSeas', 
    thumbnailUrl: 'https://meka.metahost.asia/provider/cq9/en/Go01.png',
    isNew: true 
  },
  { 
    id: '3', 
    title: 'Quantum Roulette', 
    slug: 'quantum-roulette', 
    category: 'table', 
    provider: 'Evolution', 
    thumbnailUrl: 'https://meka.metahost.asia/provider/cq9/en/199.png',
  },
  { 
    id: '4', 
    title: 'Meka Zeus', 
    slug: 'meka-zeus', 
    category: 'slots', 
    provider: 'Pragmatic', 
    thumbnailUrl: 'https://meka.metahost.asia/provider/cq9/en/66.png',
    isHot: true 
  },
  { 
    id: '5', 
    title: 'Holo Blackjack', 
    slug: 'holo-blackjack', 
    category: 'table', 
    provider: 'MekaSoft', 
    thumbnailUrl: 'https://meka.metahost.asia/provider/cq9/en/20.png',
  },
  { 
    id: '6', 
    title: 'Space Miner', 
    slug: 'space-miner', 
    category: 'arcade', 
    provider: 'Relax', 
    thumbnailUrl: 'https://meka.metahost.asia/provider/cq9/en/210.png',
  },
  { 
    id: '7', 
    title: 'Retro Rush', 
    slug: 'retro-rush', 
    category: 'slots', 
    provider: 'PlayTech', 
    thumbnailUrl: 'https://meka.metahost.asia/provider/cq9/en/64.png',
  },
  { 
    id: '8', 
    title: 'Synth City', 
    slug: 'synth-city', 
    category: 'slots', 
    provider: 'MekaSoft', 
    thumbnailUrl: 'https://meka.metahost.asia/provider/cq9/en/212.png',
    isNew: true 
  },
  { 
    id: '9', 
    title: 'Golden Empire', 
    slug: 'golden-empire', 
    category: 'slots', 
    provider: 'JILI', 
    thumbnailUrl: 'https://meka.metahost.asia/provider/cq9/en/142.png',
    isHot: true 
  },
  { 
    id: '10', 
    title: 'Fortune Gems', 
    slug: 'fortune-gems', 
    category: 'slots', 
    provider: 'JILI', 
    thumbnailUrl: 'https://meka.metahost.asia/provider/cq9/en/187.png',
  },
  { 
    id: '11', 
    title: 'Money Coming', 
    slug: 'money-coming', 
    category: 'slots', 
    provider: 'JILI', 
    thumbnailUrl: 'https://meka.metahost.asia/provider/cq9/en/AS18.png',
    isHot: true 
  },
  { 
    id: '12', 
    title: 'Super Ace', 
    slug: 'super-ace', 
    category: 'table', 
    provider: 'JILI', 
    thumbnailUrl: 'https://meka.metahost.asia/provider/cq9/en/171.png',
  },
  { 
    id: '13', 
    title: 'Boxing King', 
    slug: 'boxing-king', 
    category: 'arcade', 
    provider: 'JILI', 
    thumbnailUrl: 'https://meka.metahost.asia/provider/cq9/en/213.png',
  },
  { 
    id: '14', 
    title: 'Crazy 777', 
    slug: 'crazy-777', 
    category: 'slots', 
    provider: 'JILI', 
    thumbnailUrl: 'https://meka.metahost.asia/provider/cq9/en/AS20.png',
  },
  { 
    id: '15', 
    title: 'Mega Ace', 
    slug: 'mega-ace', 
    category: 'table', 
    provider: 'PG Soft', 
    thumbnailUrl: 'https://meka.metahost.asia/provider/cq9/en/46.png',
    isNew: true 
  },
  { 
    id: '16', 
    title: 'Charge Buffalo', 
    slug: 'charge-buffalo', 
    category: 'slots', 
    provider: 'JILI', 
    thumbnailUrl: 'https://meka.metahost.asia/provider/cq9/en/AS09.png',
  },
  { 
    id: '17', 
    title: 'Ali Baba', 
    slug: 'ali-baba', 
    category: 'slots', 
    provider: 'JILI', 
    thumbnailUrl: 'https://meka.metahost.asia/provider/cq9/en/127.png',
  },
  { 
    id: '18', 
    title: 'Feng Shen', 
    slug: 'feng-shen', 
    category: 'slots', 
    provider: 'JILI', 
    thumbnailUrl: 'https://meka.metahost.asia/provider/cq9/en/200.png',
  },
  { 
    id: '19', 
    title: 'Roma X', 
    slug: 'roma-x', 
    category: 'slots', 
    provider: 'JILI', 
    thumbnailUrl: 'https://meka.metahost.asia/provider/cq9/en/12.png',
  },
  { 
    id: '20', 
    title: 'Party Star', 
    slug: 'party-star', 
    category: 'arcade', 
    provider: 'JILI', 
    thumbnailUrl: 'https://meka.metahost.asia/provider/cq9/en/21.png',
  },
];

const MOCK_PROMOS: Promo[] = [
  {
    id: '1',
    title: "100% Welcome Bonus",
    description: "Double your first deposit up to 10,000 Coins! Start your journey with a massive boost.",
    imageUrl: "https://placehold.co/600x300/22d3ee/000000?text=WELCOME+BONUS+100%25&font=montserrat",
    code: "WELCOME100"
  },
  {
    id: '2',
    title: "Weekend Slot Fever",
    description: "Get 50 Free Spins on 'Meka Zeus' every Saturday and Sunday when you login.",
    imageUrl: "https://placehold.co/600x300/facc15/000000?text=SLOT+FEVER&font=montserrat",
    code: "WKND50"
  },
  {
    id: '3',
    title: "VIP Level Up Reward",
    description: "Reach the next VIP tier and receive an exclusive mystery box containing up to 1M Coins.",
    imageUrl: "https://placehold.co/600x300/7c3aed/ffffff?text=VIP+LEVEL+UP&font=montserrat",
    code: "AUTO-APPLY"
  }
];

// Local Storage Helper
const STORAGE_KEY_USER = 'meka_user';
const STORAGE_KEY_TXS = 'meka_txs';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  auth: {
    login: async (email: string): Promise<User> => {
      await delay(800);
      const stored = localStorage.getItem(STORAGE_KEY_USER);
      if (stored) {
        return JSON.parse(stored);
      }
      const newUser: User = {
        id: 'user_123',
        email,
        username: email.split('@')[0],
        role: 'user',
        walletBalance: 1000,
        vipLevel: 1,
        createdAt: new Date().toISOString(),
        // No lastDailyBonusClaim initially
      };
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(newUser));
      return newUser;
    },
    logout: async () => {
      await delay(200);
      localStorage.removeItem(STORAGE_KEY_USER);
    },
    me: async (): Promise<User | null> => {
      await delay(300);
      const stored = localStorage.getItem(STORAGE_KEY_USER);
      return stored ? JSON.parse(stored) : null;
    }
  },
  games: {
    list: async (): Promise<Game[]> => {
      await delay(500);
      return MOCK_GAMES;
    },
    get: async (id: string): Promise<Game | undefined> => {
      await delay(300);
      return MOCK_GAMES.find(g => g.id === id);
    },
    // Expose image generation
    generatePoster: (prompt: string) => imageGenerator.generate(prompt)
  },
  wallet: {
    getBalance: async (): Promise<number> => {
      const user = JSON.parse(localStorage.getItem(STORAGE_KEY_USER) || '{}');
      return user.walletBalance || 0;
    },
    getTransactions: async (): Promise<Transaction[]> => {
      const stored = localStorage.getItem(STORAGE_KEY_TXS);
      return stored ? JSON.parse(stored) : [];
    },
    processTransaction: async (type: Transaction['type'], amount: number, gameId?: string): Promise<User> => {
      await delay(400);
      const userStr = localStorage.getItem(STORAGE_KEY_USER);
      if (!userStr) throw new Error('Not logged in');
      
      const user: User = JSON.parse(userStr);
      
      let newBalance = user.walletBalance;
      if (type === 'bet') newBalance -= amount;
      if (type === 'win' || type === 'bonus' || type === 'deposit_mock') newBalance += amount;

      if (newBalance < 0) throw new Error('Insufficient funds');

      user.walletBalance = newBalance;
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));

      const txs: Transaction[] = JSON.parse(localStorage.getItem(STORAGE_KEY_TXS) || '[]');
      const newTx: Transaction = {
        id: Math.random().toString(36).substr(2, 9),
        type,
        amount,
        gameId,
        timestamp: new Date().toISOString(),
        description: `${type.toUpperCase()} - ${gameId ? 'Game Play' : 'System'}`
      };
      txs.unshift(newTx);
      localStorage.setItem(STORAGE_KEY_TXS, JSON.stringify(txs));

      return user;
    },
    claimDailyBonus: async (): Promise<User> => {
      await delay(500);
      const userStr = localStorage.getItem(STORAGE_KEY_USER);
      if (!userStr) throw new Error('Not logged in');
      
      const user: User = JSON.parse(userStr);

      // Check if already claimed today
      if (user.lastDailyBonusClaim) {
        const lastClaim = new Date(user.lastDailyBonusClaim);
        const today = new Date();
        if (lastClaim.toDateString() === today.toDateString()) {
           throw new Error('Daily bonus already claimed for today.');
        }
      }

      // Add Bonus by processing transaction
      user.walletBalance += 500;
      user.lastDailyBonusClaim = new Date().toISOString();
      
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));

      // Record Transaction
      const txs: Transaction[] = JSON.parse(localStorage.getItem(STORAGE_KEY_TXS) || '[]');
      const newTx: Transaction = {
        id: Math.random().toString(36).substr(2, 9),
        type: 'bonus',
        amount: 500,
        timestamp: new Date().toISOString(),
        description: 'DAILY LOGIN BONUS'
      };
      txs.unshift(newTx);
      localStorage.setItem(STORAGE_KEY_TXS, JSON.stringify(txs));

      return user;
    }
  },
  promos: {
    list: async () => MOCK_PROMOS
  }
};