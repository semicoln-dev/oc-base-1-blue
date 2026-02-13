import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { GameCard } from '../components/ui/GameCard';
import { Game } from '../types';
import { api } from '../services/mockApi';
import { ChevronRight, ChevronLeft, ShieldCheck, Zap, Coins, Megaphone, UserPlus, CreditCard, Trophy, Gift, Clock, Award, Lock, Check, Crown, ArrowUpRight, ArrowDownLeft, Wallet, Dices, Ticket, Video, Star } from 'lucide-react';

const INITIAL_REWARDS = [
  { day: 1, amount: 100, status: 'claimed', label: '100 Coins' },
  { day: 2, amount: 200, status: 'claimed', label: '200 Coins' },
  { day: 3, amount: 500, status: 'available', label: '500 Coins' },
  { day: 4, amount: 800, status: 'locked', label: '800 Coins' },
  { day: 5, amount: 1000, status: 'locked', label: '1K Coins' },
  { day: 6, amount: 2000, status: 'locked', label: '2K Coins' },
  { day: 7, amount: 5000, status: 'locked', label: 'Mystery Box', isBig: true },
];

const PROVIDER_FILTERS = [
  { id: 'slot', label: 'Slot', icon: Dices },
  { id: 'event', label: 'Event', icon: Ticket },
  { id: 'fast', label: 'Fast', icon: Zap },
  { id: 'live', label: 'Live', icon: Video },
  { id: 'sport', label: 'Sport', icon: Trophy },
];

const PROVIDER_IMAGES = [
  "https://github.com/Mcdollar139/image/blob/blue-theme/A1.png?raw=true",
  "https://github.com/Mcdollar139/image/blob/blue-theme/A2.png?raw=true",
  "https://github.com/Mcdollar139/image/blob/blue-theme/A3.png?raw=true",
  "https://github.com/Mcdollar139/image/blob/blue-theme/A4.png?raw=true"
];

const ALL_PROVIDERS = [
  { id: 'pp', name: 'Pragmatic', type: ['slot', 'live', 'event'], color: '#ff6b00', image: PROVIDER_IMAGES[0] },
  { id: 'spade', name: 'Spade', type: ['slot'], color: '#ef4444', image: PROVIDER_IMAGES[1] },
  { id: 'joker', name: 'Joker', type: ['slot'], color: '#8b5cf6', image: PROVIDER_IMAGES[2] },
  { id: 'cq9', name: 'CQ9', type: ['slot', 'fast'], color: '#f97316', image: PROVIDER_IMAGES[3] },
  { id: 'astar', name: 'Astar', type: ['slot'], color: '#10b981', image: PROVIDER_IMAGES[0] },
  { id: 'dream', name: 'Dreamtech', type: ['slot'], color: '#06b6d4', image: PROVIDER_IMAGES[1] },
  { id: 'png', name: 'PlaynGO', type: ['slot'], color: '#84cc16', image: PROVIDER_IMAGES[2] },
  { id: 'pg', name: 'PG Soft', type: ['slot', 'event'], color: '#2563eb', image: PROVIDER_IMAGES[3] },
  { id: 'top', name: 'TopTrend', type: ['slot'], color: '#6366f1', image: PROVIDER_IMAGES[0] },
  { id: 'jili', name: 'JILI', type: ['slot', 'fast', 'event'], color: '#eab308', image: PROVIDER_IMAGES[1] },
  { id: 'next', name: 'Next', type: ['slot'], color: '#ec4899', image: PROVIDER_IMAGES[2] },
  { id: 'fc', name: 'FC', type: ['slot', 'fast'], color: '#ef4444', image: PROVIDER_IMAGES[3] },
  { id: 'aviatrix', name: 'Aviatrix', type: ['fast'], color: '#f43f5e', image: PROVIDER_IMAGES[0] },
  { id: 'tada', name: 'Tada', type: ['slot'], color: '#d97706', image: PROVIDER_IMAGES[1] },
  { id: 'bt', name: 'BT', type: ['slot'], color: '#3b82f6', image: PROVIDER_IMAGES[2] },
  { id: 'monkey', name: 'Monkey', type: ['slot'], color: '#a855f7', image: PROVIDER_IMAGES[3] },
  { id: 'clot', name: 'Clotplay', type: ['slot'], color: '#0ea5e9', image: PROVIDER_IMAGES[0] },
  { id: 'uu', name: 'UU Slot', type: ['slot'], color: '#14b8a6', image: PROVIDER_IMAGES[1] },
  { id: 'vpower', name: 'Vpower', type: ['slot'], color: '#22c55e', image: PROVIDER_IMAGES[2] },
  { id: 'acewin', name: 'Acewin', type: ['slot'], color: '#f59e0b', image: PROVIDER_IMAGES[3] },
  { id: '5g', name: '5G Gaming', type: ['slot'], color: '#64748b', image: PROVIDER_IMAGES[0] },
  { id: 'love', name: 'IloveU', type: ['slot'], color: '#f472b6', image: PROVIDER_IMAGES[1] },
  { id: 'ygg', name: 'Yggdrasil', type: ['slot'], color: '#d97706', image: PROVIDER_IMAGES[2] },
  { id: 'rsg', name: 'RSG Slot', type: ['slot'], color: '#8b5cf6', image: PROVIDER_IMAGES[3] },
  { id: 'bigpot', name: 'Big Pot Slot', type: ['slot'], color: '#10b981', image: PROVIDER_IMAGES[0] },
];

export const Landing: React.FC = () => {
  const { user } = useAuth();
  const [featuredGames, setFeaturedGames] = useState<Game[]>([]);
  const [rewards, setRewards] = useState(INITIAL_REWARDS);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  // Provider Filter State
  const [selectedProviderCat, setSelectedProviderCat] = useState('slot');

  useEffect(() => {
    window.scrollTo(0, 0);
    // Get more games for the slider
    api.games.list().then(games => setFeaturedGames(games));
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { current } = scrollContainerRef;
      const scrollAmount = direction === 'left' ? -300 : 300;
      current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const handleClaim = (index: number) => {
    const newRewards = [...rewards];
    newRewards[index].status = 'claimed';
    setRewards(newRewards);
    // In a real app, this would also call the API to update wallet
  };

  const availableRewardIndex = rewards.findIndex(r => r.status === 'available');
  const isCheckInAvailable = availableRewardIndex !== -1;

  // Mock VIP Progress Logic
  const currentLevel = user?.vipLevel || 1;
  const nextLevelXP = 5000 * currentLevel; 
  const currentXP = Math.floor(nextLevelXP * 0.65); // Static 65% progress for demo
  const xpPercentage = (currentXP / nextLevelXP) * 100;

  // Filter Providers
  const filteredProviders = ALL_PROVIDERS.filter(p => p.type.includes(selectedProviderCat));

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[420px] md:h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F14] via-sky-900/10 to-[#0B0F14] z-10"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1596838132731-3301c3fd4317?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-30"></div>
        
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto flex flex-col justify-center h-full pt-8 md:pt-0">
          <div className="mb-4 md:mb-6">
            <span className="inline-block py-1 px-3 rounded-full bg-meka-blue/10 border border-meka-blue/30 text-meka-blue text-xs md:text-sm font-bold tracking-wider animate-pulse-slow">
              SOCIAL CASINO DEMO
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl lg:text-7xl font-black text-white mb-4 md:mb-6 tracking-tight leading-tight">
            PLAY THE RUSH. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-meka-blue to-meka-yellow">ZERO REAL MONEY.</span>
          </h1>
          <p className="text-sm md:text-xl text-gray-400 mb-8 max-w-2xl mx-auto px-4">
            Experience the thrill of premium casino games with virtual coins. 
            <span className="block mt-1 md:mt-2 text-white font-semibold">100% Free to Play.</span>
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 px-6 md:px-0">
            {user ? (
               <Link to="/lobby" className="w-full sm:w-auto">
                 <Button variant="primary" size="lg" className="w-full sm:min-w-[200px] py-3 text-sm md:text-base">Play Now</Button>
               </Link>
            ) : (
               <>
                <Link to="/register" className="w-full sm:w-auto">
                  <Button variant="primary" size="lg" className="w-full sm:min-w-[200px] py-3 text-sm md:text-base">Create Account</Button>
                </Link>
                <Link to="/lobby" className="w-full sm:w-auto">
                  <Button variant="outline" size="lg" className="w-full sm:min-w-[200px] py-3 text-sm md:text-base">Browse Games</Button>
                </Link>
               </>
            )}
          </div>
        </div>
      </section>

      {/* Scrolling Banner */}
      <div className="bg-meka-blue text-black border-y-4 border-sky-800 relative z-30 overflow-hidden py-2 md:py-3">
        <div className="animate-marquee whitespace-nowrap flex items-center gap-8 md:gap-12 font-black text-sm md:text-lg uppercase tracking-widest">
          <span><Megaphone className="inline mb-1 mr-2" size={16} fill="currentColor" /> Welcome Bonus 100% | Sign in 7 days Free Bonus</span>
          <span>•</span>
          <span>Welcome Bonus 100% | Sign in 7 days Free Bonus</span>
          <span>•</span>
          <span>Welcome Bonus 100% | Sign in 7 days Free Bonus</span>
          <span>•</span>
          <span>Welcome Bonus 100% | Sign in 7 days Free Bonus</span>
        </div>
      </div>

      {/* User Profile & VIP Dashboard (Visible if Logged In) */}
      {user && (
        <section className="py-6 md:py-8 bg-[#0B0F14] border-b border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            
            {/* Profile Session */}
            <div className="bg-[#131820] rounded-2xl p-6 border border-gray-800 shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-meka-blue/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none group-hover:bg-meka-blue/10 transition-colors duration-500"></div>
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="text-gray-400 text-xs md:text-sm font-medium uppercase tracking-wider mb-1">Welcome back</h2>
                    <div className="text-xl md:text-2xl font-bold text-white flex items-center gap-2">
                       {user.username}
                       <span className="px-2 py-0.5 rounded text-[10px] bg-green-900/50 text-green-400 border border-green-800">Verified</span>
                    </div>
                  </div>
                  <div className="text-right hidden sm:block">
                     <div className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Account ID</div>
                     <div className="font-mono text-gray-400 text-sm">#{user.id.toUpperCase().slice(0, 8)}</div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6">
                  {/* Balance Info */}
                  <div className="bg-black/40 rounded-xl p-4 border border-gray-700/50 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] text-gray-500 uppercase tracking-wider mb-1 flex items-center gap-1">
                        <Wallet size={12} /> Wallet Balance
                      </div>
                      <div className="text-2xl md:text-3xl font-mono font-bold text-white flex items-center gap-2">
                        <Coins className="text-meka-yellow" size={24} />
                        {user.walletBalance.toLocaleString()}
                      </div>
                    </div>
                  </div>
                  
                  {/* Quick Actions */}
                  <div className="flex gap-3 items-center">
                    <Button variant="primary" fullWidth className="h-full min-h-[60px] text-base shadow-[0_0_15px_rgba(56,189,248,0.2)] hover:shadow-[0_0_20px_rgba(56,189,248,0.4)]">
                      <ArrowUpRight className="mr-2" size={20} /> Deposit
                    </Button>
                    <Button variant="outline" fullWidth className="h-full min-h-[60px] text-base bg-transparent border-gray-600 text-gray-300 hover:border-white hover:text-white">
                      <ArrowDownLeft className="mr-2" size={20} /> Withdraw
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* VIP Card Area */}
            <div className="bg-gradient-to-r from-gray-900 to-[#1a1f2e] rounded-2xl p-1 border border-gray-800 shadow-lg relative">
              <div className="bg-[#0B0F14] rounded-xl p-5 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                  <Crown size={120} />
                </div>
                
                <div className="flex items-center gap-4 mb-4 relative z-10">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center shadow-lg text-black ring-4 ring-black/50">
                    <Crown size={24} fill="currentColor" />
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Current Status</div>
                    <div className="text-xl font-black text-white italic tracking-wide">VIP LEVEL {currentLevel}</div>
                  </div>
                  <div className="ml-auto">
                     <Link to="/vip" className="text-xs text-meka-blue hover:text-white font-bold uppercase tracking-wider flex items-center gap-1">
                        View Benefits <ChevronRight size={14} />
                     </Link>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="relative z-10">
                  <div className="flex justify-between text-xs font-bold text-gray-400 mb-2">
                    <span>XP Progress</span>
                    <span className="font-mono">{currentXP.toLocaleString()} / {nextLevelXP.toLocaleString()} XP</span>
                  </div>
                  <div className="h-4 w-full bg-gray-800 rounded-full overflow-hidden border border-gray-700">
                    <div 
                      className="h-full bg-gradient-to-r from-meka-blue to-purple-500 shadow-[0_0_15px_rgba(56,189,248,0.5)] relative transition-all duration-1000 ease-out"
                      style={{ width: `${xpPercentage}%` }}
                    >
                      <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(255,255,255,0.2)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.2)_50%,rgba(255,255,255,0.2)_75%,transparent_75%,transparent)] bg-[length:1rem_1rem] animate-[marquee_1s_linear_infinite]"></div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                     <p className="text-[10px] text-gray-500">
                        Rank up to unlock <span className="text-white">Mystery Box</span>
                     </p>
                     <p className="text-[10px] text-meka-blue font-bold">
                        {(nextLevelXP - currentXP).toLocaleString()} XP to Level {currentLevel + 1}
                     </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>
      )}

      {/* 7-Day Check-in Section */}
      <section className="py-6 md:py-12 bg-gradient-to-b from-[#0e1218] to-[#0B0F14] border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-2 md:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center md:items-end justify-between mb-4 md:mb-10 gap-1 text-center md:text-left">
            <div>
              <h2 className="text-xl md:text-3xl font-black text-white uppercase tracking-tight mb-1">
                7-Day <span className="text-meka-yellow">Check-in</span>
              </h2>
              <p className="text-gray-400 text-xs md:text-sm">Login daily to unlock rewards.</p>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1 md:gap-3">
            {rewards.map((reward, index) => {
              const isAvailable = reward.status === 'available';
              const isClaimed = reward.status === 'claimed';
              const isLocked = reward.status === 'locked';
              const isBig = reward.isBig;

              return (
                <div
                  key={reward.day}
                  onClick={() => isAvailable && handleClaim(index)}
                  className={`
                    relative rounded-lg md:rounded-xl p-1 md:p-3 flex flex-col items-center justify-between text-center 
                    min-h-[85px] md:min-h-[140px] 
                    border md:border-2 transition-all duration-300 group
                    ${isBig ? 'bg-gradient-to-br from-yellow-900/20 to-black' : 'bg-[#131820]'}
                    ${isAvailable 
                      ? 'border-meka-yellow cursor-pointer hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(250,204,21,0.3)] bg-gradient-to-b from-yellow-900/10 to-[#131820]' 
                      : 'border-gray-800'}
                    ${isClaimed ? 'opacity-50 cursor-default border-gray-700' : ''}
                    ${isLocked ? 'opacity-60 cursor-not-allowed' : ''}
                  `}
                >
                  {/* Status Badge */}
                  <div className="w-full flex justify-center mb-1 md:mb-2">
                    <span className={`
                      text-[7px] md:text-[10px] font-bold uppercase tracking-wider px-1.5 md:px-2 py-0.5 rounded-full whitespace-nowrap
                      ${isAvailable ? 'bg-meka-yellow text-black animate-pulse' : 'bg-gray-800 text-gray-500'}
                      ${isClaimed ? 'bg-green-900 text-green-400' : ''}
                    `}>
                      {isClaimed ? <span className="md:hidden">✓</span> : <span className="md:hidden">D{reward.day}</span>}
                      <span className="hidden md:inline">{isClaimed ? 'Claimed' : `Day ${reward.day}`}</span>
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="flex-1 flex items-center justify-center relative">
                    {isBig ? (
                      <Gift className={`w-5 h-5 md:w-10 md:h-10 ${isAvailable ? 'text-meka-yellow' : 'text-gray-500'}`} />
                    ) : (
                      <Coins className={`w-5 h-5 md:w-8 md:h-8 ${isAvailable ? 'text-meka-yellow' : 'text-gray-500'} ${isClaimed ? 'text-green-500' : ''}`} />
                    )}
                    
                    {/* Overlays */}
                    {isClaimed && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full backdrop-blur-[1px]">
                        <Check className="text-green-500 w-4 h-4 md:w-8 md:h-8" strokeWidth={3} />
                      </div>
                    )}
                    {isLocked && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Lock className="text-gray-600 w-3 h-3 md:w-6 md:h-6" />
                      </div>
                    )}
                  </div>

                  {/* Amount */}
                  <div className={`text-[8px] md:text-xs font-bold uppercase mt-1 md:mt-2 ${isAvailable ? 'text-white' : 'text-gray-500'} leading-none`}>
                    <span className="md:hidden">{reward.amount >= 1000 ? (reward.amount/1000) + 'K' : reward.amount}</span>
                    <span className="hidden md:inline">{reward.label}</span>
                  </div>

                  {/* Action Hint */}
                  {isAvailable && (
                    <div className="absolute inset-0 bg-meka-yellow/5 animate-pulse rounded-xl pointer-events-none"></div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Check In Button */}
          <div className="mt-6 md:mt-8 flex justify-center px-4">
             <Button 
               variant="secondary" 
               size="lg" 
               className={`w-full md:max-w-md py-3 md:py-4 text-base md:text-lg font-black tracking-widest shadow-[0_0_20px_rgba(250,204,21,0.3)] hover:shadow-[0_0_30px_rgba(250,204,21,0.5)] transition-all ${isCheckInAvailable ? 'animate-pulse' : 'opacity-50 grayscale'}`}
               disabled={!isCheckInAvailable}
               onClick={() => isCheckInAvailable && handleClaim(availableRewardIndex)}
             >
               {isCheckInAvailable ? 'CHECK IN NOW' : 'CHECKED IN TODAY'}
             </Button>
          </div>
        </div>
      </section>

      {/* Top Games Slider */}
      <section className="py-12 bg-[#0e1218]">
        <div className="w-full px-4">
          <div className="flex justify-between items-center mb-8 px-2">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-2">
                <span className="w-1 h-8 bg-meka-blue rounded-full"></span>
                Top Games
              </h2>
              <p className="text-gray-500 text-sm ml-3">Most played games this week</p>
            </div>
            
            <div className="flex gap-2">
              <button 
                onClick={() => scroll('left')}
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-meka-blue hover:text-black transition-colors"
              >
                <ChevronLeft size={20} />
              </button>
              <button 
                onClick={() => scroll('right')}
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-meka-blue hover:text-black transition-colors"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
          
          <div 
            ref={scrollContainerRef}
            className="flex gap-4 md:gap-6 overflow-x-auto no-scrollbar pb-8 snap-x snap-mandatory"
            style={{ scrollBehavior: 'smooth', WebkitOverflowScrolling: 'touch' }}
          >
            {featuredGames.map(game => (
              <div key={game.id} className="min-w-[150px] sm:min-w-[180px] md:min-w-[220px] snap-center sm:snap-start first:pl-2 last:pr-2">
                <GameCard game={game} />
              </div>
            ))}
          </div>
          
          <div className="text-center mt-4">
             <Link to="/lobby" className="inline-flex items-center gap-2 text-meka-blue hover:text-white font-bold text-sm tracking-wider border-b border-transparent hover:border-white transition-all pb-1">
                BROWSE ALL GAMES <ChevronRight size={16} />
             </Link>
          </div>
        </div>
      </section>

      {/* Mobile Providers Section */}
      <section className="py-8 bg-[#0B0F14] md:hidden px-4">
        <div className="mb-6">
           <h2 className="text-xl font-bold text-white mb-4">Game Providers</h2>
           
           {/* Filters */}
           <div className="grid grid-cols-5 gap-2 w-full">
              {PROVIDER_FILTERS.map((filter) => (
                <button 
                  key={filter.id}
                  onClick={() => setSelectedProviderCat(filter.id)}
                  className="flex flex-col items-center gap-2 group w-full"
                >
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border-2 transition-all duration-300 ${selectedProviderCat === filter.id ? 'bg-meka-blue border-meka-blue text-black shadow-[0_0_20px_rgba(56,189,248,0.6)] scale-105' : 'bg-[#131820] border-gray-700 text-gray-400 group-hover:border-gray-500'}`}>
                    <filter.icon size={24} />
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider truncate w-full text-center ${selectedProviderCat === filter.id ? 'text-meka-blue' : 'text-gray-500'}`}>{filter.label}</span>
                </button>
              ))}
           </div>
        </div>

        {/* Provider Grid */}
        <div className="grid grid-cols-3 gap-4">
          {filteredProviders.length > 0 ? (
             filteredProviders.map((provider) => (
                <div key={provider.id} className="aspect-[3/4] bg-[#131820] rounded-xl border-4 border-meka-blue shadow-[0_0_15px_rgba(56,189,248,0.3)] flex flex-col items-center justify-end p-0 transition-all relative overflow-hidden group hover:shadow-[0_0_25px_rgba(56,189,248,0.6)]">
                  {/* Provider Image */}
                  <img 
                    src={provider.image} 
                    alt={provider.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 animate-breathe"
                    loading="lazy"
                  />
                  {/* Overlay Gradient for Text Readability - Reduced */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>

                  <span className="text-[10px] font-black text-center leading-tight text-white z-10 uppercase tracking-wider drop-shadow-md w-full truncate pb-2 px-1 relative animate-pulse">{provider.name}</span>
                </div>
             ))
          ) : (
            <div className="col-span-3 py-12 text-center text-gray-500 text-sm border-2 border-dashed border-gray-800 rounded-xl">
               No providers found for this category.
            </div>
          )}
        </div>
      </section>

      {/* Desktop Providers Section */}
      <section className="hidden md:block py-16 bg-[#0B0F14] border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
             <div>
                <h2 className="text-3xl font-black text-white mb-2 flex items-center gap-3">
                  <div className="w-1.5 h-8 bg-meka-blue shadow-[0_0_10px_#38BDF8]"></div>
                  GAME PROVIDERS
                </h2>
                <p className="text-gray-500 text-sm ml-5 font-medium tracking-wide">Explore premium games from world-class studios</p>
             </div>
             
             {/* Desktop Filter Bar */}
             <div className="flex bg-[#131820] p-1.5 rounded-xl border border-gray-800 shadow-lg">
                {PROVIDER_FILTERS.map((filter) => (
                   <button
                     key={filter.id}
                     onClick={() => setSelectedProviderCat(filter.id)}
                     className={`
                       flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-bold uppercase tracking-wider transition-all duration-300
                       ${selectedProviderCat === filter.id 
                         ? 'bg-meka-blue text-black shadow-[0_0_20px_rgba(56,189,248,0.4)]' 
                         : 'text-gray-400 hover:text-white hover:bg-white/5'
                       }
                     `}
                   >
                     <filter.icon size={18} className={selectedProviderCat === filter.id ? 'animate-pulse' : ''} />
                     {filter.label}
                   </button>
                ))}
             </div>
          </div>

          {/* Desktop Provider Grid */}
          <div className="grid grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
             {filteredProviders.length > 0 ? (
                filteredProviders.map((provider) => (
                  <div key={provider.id} className="group relative aspect-[3/4] bg-[#131820] rounded-2xl border-4 border-meka-blue hover:shadow-[0_0_30px_rgba(56,189,248,0.5)] overflow-hidden transition-all duration-500 hover:-translate-y-2 cursor-pointer">
                     
                     {/* Provider Image */}
                     <img 
                        src={provider.image} 
                        alt={provider.name}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 animate-breathe"
                        loading="lazy"
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>

                     {/* Content */}
                     <div className="absolute inset-0 flex flex-col items-center justify-end p-6 z-10">
                        <span className="text-sm font-black text-white text-center uppercase tracking-widest group-hover:text-meka-blue transition-all duration-300 w-full truncate px-1 relative z-20 group-hover:-translate-y-8 animate-pulse">{provider.name}</span>
                        
                        <div className="absolute bottom-6 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 z-10">
                           <span className="text-[10px] font-bold px-3 py-1 bg-meka-blue/10 text-meka-blue rounded-full border border-meka-blue/30 uppercase tracking-wider">
                              View Games
                           </span>
                        </div>
                     </div>
                  </div>
                ))
             ) : (
                <div className="col-span-full py-32 text-center border-2 border-dashed border-gray-800 rounded-2xl bg-[#131820]/30">
                  <div className="w-20 h-20 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                     <Dices size={32} className="text-gray-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-300 mb-2">No Providers Found</h3>
                  <p className="text-gray-500">Try selecting a different category.</p>
                </div>
             )}
          </div>
        </div>
      </section>

      {/* NEW HERO SECTION: Deposit Lucky Draw */}
      <section className="relative py-20 overflow-hidden bg-black border-y border-gray-800">
        {/* Background */}
        <div className="absolute inset-0 bg-[#0B0F14]">
           <div className="absolute inset-0 bg-[url('https://github.com/Mcdollar139/image/blob/blue-theme/Gemini_Generated_Image_qhyh11qhyh11qhyh.png?raw=true')] bg-cover bg-center opacity-30 mix-blend-overlay"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-12">
           <div className="text-center md:text-left">
              <div className="inline-block py-1 px-4 mb-4 rounded-full bg-yellow-500/20 border border-yellow-500/40 text-yellow-400 text-xs font-bold uppercase tracking-widest animate-pulse">
                 Limited Time Event
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-white mb-4 uppercase tracking-tighter leading-none">
                 Deposit <span className="text-meka-yellow drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]">Lucky Draw</span>
              </h2>
              <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-xl leading-relaxed">
                 Stand a chance to win up to <span className="text-white font-bold bg-white/10 px-2 rounded">1,000,000 Coins</span> every week! 
                 Every deposit earns you a golden ticket.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                 <Button variant="secondary" size="lg" className="shadow-[0_0_20px_rgba(250,204,21,0.4)] hover:shadow-[0_0_40px_rgba(250,204,21,0.6)] animate-pulse border-2 border-yellow-400/50">
                    <Star className="mr-2" size={20} fill="currentColor" /> My Lucky Number
                 </Button>
                 <Button variant="outline" size="lg" className="bg-black/30 border-white text-white hover:bg-white hover:text-black">
                    More Info
                 </Button>
              </div>
           </div>
           
           {/* Visual Element Right Side */}
           <div className="relative mt-8 md:mt-0">
               {/* Decorative Glows */}
               <div className="w-64 h-64 bg-meka-yellow/20 rounded-full blur-[80px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse-slow"></div>
               <div className="relative z-10 transform hover:scale-105 transition-transform duration-500">
                  <Ticket size={240} className="text-meka-yellow rotate-12 drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)]" strokeWidth={1} />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-black font-black text-4xl rotate-12 tracking-widest opacity-80">
                     GOLD
                  </div>
               </div>
               {/* Floating Elements */}
               <Star size={40} className="text-white absolute -top-10 -left-10 animate-bounce delay-100" fill="currentColor" />
               <Star size={30} className="text-meka-blue absolute bottom-0 -right-5 animate-bounce delay-300" fill="currentColor" />
           </div>
        </div>
      </section>

      {/* How to Register Section */}
      <section className="relative py-24 overflow-hidden border-t border-gray-900">
        {/* Background with overlay */}
        <div className="absolute inset-0 bg-[#0B0F14]">
           <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1634152962476-4b8a00e1915c?q=80&w=2068&auto=format&fit=crop')] bg-cover bg-center opacity-10"></div>
           <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14] via-sky-900/10 to-[#0B0F14]"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight uppercase">
              How to <span className="text-transparent bg-clip-text bg-gradient-to-r from-meka-blue to-meka-yellow">Get Started</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-meka-blue to-meka-yellow mx-auto rounded-full"></div>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">Follow these simple steps to join the elite community and start your journey.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {/* Step 1 */}
            <div className="group relative">
               <div className="absolute -inset-1 bg-gradient-to-r from-meka-blue to-sky-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
               <div className="relative bg-[#131820] p-8 rounded-2xl border border-gray-800 h-full flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300">
                  <div className="w-16 h-16 rounded-full bg-sky-500/10 flex items-center justify-center mb-6 group-hover:bg-sky-500/20 transition-colors relative">
                     <span className="absolute -top-2 -left-2 w-6 h-6 bg-meka-blue rounded-full text-black text-xs font-bold flex items-center justify-center border-2 border-[#131820]">1</span>
                     <UserPlus className="text-meka-blue" size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">Create Account</h3>
                  <p className="text-gray-400 text-sm">Register in seconds. No credit card required for demo play.</p>
               </div>
            </div>

            {/* Step 2 */}
            <div className="group relative">
               <div className="absolute -inset-1 bg-gradient-to-r from-sky-600 to-blue-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
               <div className="relative bg-[#131820] p-8 rounded-2xl border border-gray-800 h-full flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300">
                  <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center mb-6 group-hover:bg-blue-500/20 transition-colors relative">
                     <span className="absolute -top-2 -left-2 w-6 h-6 bg-blue-600 rounded-full text-black text-xs font-bold flex items-center justify-center border-2 border-[#131820]">2</span>
                     <CreditCard className="text-blue-500" size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">Make a Deposit</h3>
                  <p className="text-gray-400 text-sm">Top up your virtual wallet with exclusive coin packages.</p>
               </div>
            </div>

            {/* Step 3 */}
            <div className="group relative">
               <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-yellow-500 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
               <div className="relative bg-[#131820] p-8 rounded-2xl border border-gray-800 h-full flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300">
                  <div className="w-16 h-16 rounded-full bg-yellow-500/10 flex items-center justify-center mb-6 group-hover:bg-yellow-500/20 transition-colors relative">
                     <span className="absolute -top-2 -left-2 w-6 h-6 bg-yellow-500 rounded-full text-black text-xs font-bold flex items-center justify-center border-2 border-[#131820]">3</span>
                     <Trophy className="text-yellow-400" size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">Start Winning</h3>
                  <p className="text-gray-400 text-sm">Play top-tier slots and table games to win big.</p>
               </div>
            </div>

            {/* Step 4 */}
            <div className="group relative">
               <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 to-meka-blue rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
               <div className="relative bg-[#131820] p-8 rounded-2xl border border-gray-800 h-full flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300">
                  <div className="w-16 h-16 rounded-full bg-meka-blue/10 flex items-center justify-center mb-6 group-hover:bg-meka-blue/20 transition-colors relative">
                     <span className="absolute -top-2 -left-2 w-6 h-6 bg-meka-blue rounded-full text-black text-xs font-bold flex items-center justify-center border-2 border-[#131820]">4</span>
                     <Gift className="text-meka-blue" size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">Get Reward</h3>
                  <p className="text-gray-400 text-sm">Collect daily bonuses, loyalty points and exclusive gifts.</p>
               </div>
            </div>
          </div>

          <div className="flex justify-center">
            <Link to="/register">
               <Button variant="primary" size="lg" className="px-12 py-5 text-lg shadow-[0_0_20px_rgba(56,189,248,0.5)] hover:shadow-[0_0_40px_rgba(56,189,248,0.7)] transition-all transform hover:scale-105">
                 REGISTER NOW
               </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-[#0e1218] relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-meka-blue/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-meka-yellow/5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            
            {/* Text & Stats Side */}
            <div className="flex-1 text-left">
              <h2 className="text-4xl md:text-5xl font-black text-white mb-6 uppercase tracking-tight leading-none">
                Why Choose <br/><span className="text-meka-blue">MEKA GAMES</span>?
              </h2>
              <p className="text-gray-400 text-lg mb-10 leading-relaxed max-w-lg">
                 We are setting the new standard for social casino gaming. 
                 Enjoy lightning fast transactions, certified fairness, and award-winning support in a secure environment.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                 {/* Stat 1 */}
                 <div className="bg-[#131820] p-6 rounded-xl border border-gray-800 flex items-center gap-4 hover:border-meka-yellow/50 transition-colors">
                    <div className="w-12 h-12 rounded-full bg-meka-yellow/10 flex items-center justify-center text-meka-yellow shrink-0">
                      <Zap size={24} />
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-1">Avg. Deposit Time</div>
                      <div className="text-2xl font-black text-white">30 Seconds</div>
                    </div>
                 </div>

                 {/* Stat 2 */}
                 <div className="bg-[#131820] p-6 rounded-xl border border-gray-800 flex items-center gap-4 hover:border-meka-blue/50 transition-colors">
                    <div className="w-12 h-12 rounded-full bg-meka-blue/10 flex items-center justify-center text-meka-blue shrink-0">
                      <Clock size={24} />
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-1">Avg. Withdraw Time</div>
                      <div className="text-2xl font-black text-white">3 Minutes</div>
                    </div>
                 </div>
              </div>
              
              <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 font-medium">
                 <div className="flex items-center gap-2">
                    <ShieldCheck className="text-meka-blue" size={18} /> 
                    <span>SSL Encrypted</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <ShieldCheck className="text-meka-blue" size={18} /> 
                    <span>RNG Certified</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <ShieldCheck className="text-meka-blue" size={18} /> 
                    <span>24/7 Support</span>
                 </div>
              </div>
            </div>

            {/* Certificate Mockup Side */}
            <div className="flex-1 w-full flex justify-center lg:justify-end">
               {/* The Certificate Card */}
               <div className="relative w-full max-w-md bg-white text-black p-2 rounded-lg shadow-[0_0_60px_rgba(56,189,248,0.15)] transform rotate-2 hover:rotate-0 transition-transform duration-500">
                  <div className="border-4 border-double border-sky-600 rounded p-6 h-full flex flex-col items-center bg-gray-50 relative overflow-hidden">
                     {/* Watermark */}
                     <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
                        <Award size={200} />
                     </div>
                     
                     {/* Corners */}
                     <div className="absolute top-2 left-2 w-8 h-8 border-t-2 border-l-2 border-sky-600"></div>
                     <div className="absolute bottom-2 right-2 w-8 h-8 border-b-2 border-r-2 border-sky-600"></div>
                     <div className="absolute top-2 right-2 w-8 h-8 border-t-2 border-r-2 border-sky-600"></div>
                     <div className="absolute bottom-2 left-2 w-8 h-8 border-b-2 border-l-2 border-sky-600"></div>

                     {/* Content */}
                     <div className="w-20 h-20 mb-6 bg-meka-blue rounded-full flex items-center justify-center text-black shadow-lg relative z-10">
                        <Award size={40} />
                     </div>
                     
                     <h3 className="font-serif text-3xl font-bold text-gray-900 mb-2 tracking-wide uppercase">Certificate</h3>
                     <h4 className="font-serif text-xl text-sky-700 mb-4">OF TRUST & EXCELLENCE</h4>
                     
                     <div className="w-16 h-1 bg-meka-blue mx-auto mb-6"></div>
                     
                     <p className="text-gray-600 font-serif italic mb-8 text-center text-lg leading-relaxed relative z-10">
                       This proudly certifies that <br/>
                       <span className="font-bold text-2xl text-black not-italic block my-2 font-sans">MEKA GAMES Casino</span>
                       has demonstrated outstanding performance in <br/>
                       <span className="font-bold text-sky-700">Fair Play, Security & User Trust</span>
                     </p>
                     
                     <div className="mt-auto w-full flex justify-between items-end border-t border-sky-200 pt-4">
                        <div className="text-xs text-gray-500 text-left font-serif">
                          Reg No: 88291-KS<br/>
                          Issued: 2024
                        </div>
                        <div className="flex flex-col items-center">
                           <div className="font-serif text-2xl text-sky-900 italic" style={{fontFamily: 'cursive'}}>Approved</div>
                           <div className="text-[10px] uppercase tracking-widest text-gray-500 mt-1">Gaming Authority</div>
                        </div>
                     </div>
                  </div>
                  
                  {/* Ribbon Badge */}
                  <div className="absolute -top-2 -right-2">
                     <div className="bg-yellow-500 text-black text-xs font-bold py-1 px-3 shadow-lg transform rotate-12 rounded">
                        OFFICIAL AWARD
                     </div>
                  </div>
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 border-y border-gray-800 bg-black/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="p-6 rounded-lg bg-[#131820] border border-gray-800 hover:border-meka-blue/50 transition-colors">
              <div className="w-16 h-16 rounded-full bg-meka-blue/10 flex items-center justify-center mx-auto mb-6">
                <ShieldCheck className="text-meka-blue" size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Safe & Secure</h3>
              <p className="text-gray-500">No deposits required. Enjoy all the fun without any financial risk.</p>
            </div>
            <div className="p-6 rounded-lg bg-[#131820] border border-gray-800 hover:border-meka-yellow/50 transition-colors">
              <div className="w-16 h-16 rounded-full bg-meka-yellow/10 flex items-center justify-center mx-auto mb-6">
                <Coins className="text-meka-yellow" size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Daily Bonuses</h3>
              <p className="text-gray-500">Log in every day to claim free virtual coins and keep the reels spinning.</p>
            </div>
            <div className="p-6 rounded-lg bg-[#131820] border border-gray-800 hover:border-sky-600/50 transition-colors">
              <div className="w-16 h-16 rounded-full bg-sky-600/10 flex items-center justify-center mx-auto mb-6">
                <Zap className="text-sky-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Instant Play</h3>
              <p className="text-gray-500">No downloads. Play directly in your browser on desktop or mobile.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};