import React, { useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Crown, Trophy, Coins, Star, Shield, Award, Gem, Medal, Swords } from 'lucide-react';

// Mock Data
const JACKPOT_WINNERS = [
  { id: 1, user: 'CryptoKing99', amount: 5000000, game: 'Meka Zeus' },
  { id: 2, user: 'SlotMasterX', amount: 2450000, game: 'Neon Nights' },
  { id: 3, user: 'LuckyLady88', amount: 1200000, game: 'Cyber Fortune' },
  { id: 4, user: 'HighRoller_1', amount: 980000, game: 'Golden Empire' },
  { id: 5, user: 'PixelPunter', amount: 500000, game: 'Space Miner' },
];

const BONUS_LEADERS = [
  { id: 1, user: 'VIP_Legend', amount: 150000, type: 'Weekly Cashback' },
  { id: 2, user: 'DailyGrinder', amount: 75000, type: 'Level Up Bonus' },
  { id: 3, user: 'BonusHunter', amount: 50000, type: 'Deposit Match' },
  { id: 4, user: 'NewbieWinner', amount: 25000, type: 'Welcome Gift' },
  { id: 5, user: 'LoyalPlayer', amount: 10000, type: 'Daily Login' },
];

const VIP_LEVELS = [
  { level: 1, name: 'Bronze', req: '0 XP', icon: Shield, color: 'text-orange-700', bg: 'bg-orange-900/20', border: 'border-orange-700/50', benefit: 'Daily Login Rewards' },
  { level: 2, name: 'Silver', req: '5,000 XP', icon: Shield, color: 'text-gray-300', bg: 'bg-gray-400/20', border: 'border-gray-400/50', benefit: '5% Weekly Rakeback' },
  { level: 3, name: 'Gold', req: '25,000 XP', icon: Shield, color: 'text-yellow-400', bg: 'bg-yellow-500/20', border: 'border-yellow-500/50', benefit: 'Increased Deposit Limits' },
  { level: 4, name: 'Platinum', req: '100,000 XP', icon: Medal, color: 'text-cyan-200', bg: 'bg-cyan-900/20', border: 'border-cyan-400/50', benefit: 'Priority Live Support' },
  { level: 5, name: 'Diamond', req: '500,000 XP', icon: Gem, color: 'text-blue-400', bg: 'bg-blue-500/20', border: 'border-blue-400/50', benefit: 'Exclusive VIP Tournaments' },
  { level: 6, name: 'Ruby', req: '2M XP', icon: Gem, color: 'text-red-500', bg: 'bg-red-500/20', border: 'border-red-500/50', benefit: 'Personal Account Manager' },
  { level: 7, name: 'Sapphire', req: '5M XP', icon: Gem, color: 'text-indigo-400', bg: 'bg-indigo-500/20', border: 'border-indigo-500/50', benefit: 'Luxury Birthday Gifts' },
  { level: 8, name: 'Emerald', req: '10M XP', icon: Gem, color: 'text-emerald-400', bg: 'bg-emerald-500/20', border: 'border-emerald-500/50', benefit: 'Instant Withdrawals' },
  { level: 9, name: 'Royal', req: '50M XP', icon: Crown, color: 'text-purple-400', bg: 'bg-purple-500/20', border: 'border-purple-500/50', benefit: 'Real World Events Invite' },
  { level: 10, name: 'God Mode', req: '100M XP', icon: Crown, color: 'text-meka-blue', bg: 'bg-meka-blue/10', border: 'border-meka-blue', benefit: 'Custom Game Limits' },
];

export const VIP: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { current } = scrollContainerRef;
      const scrollAmount = direction === 'left' ? -320 : 320;
      current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen pb-20 bg-[#0B0F14]">
      {/* Hero Banner */}
      <div className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-sky-900/20 to-[#0B0F14]"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10"></div>
        
        <div className="relative z-10 text-center px-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 mb-6">
            <Crown size={16} />
            <span className="text-sm font-bold tracking-widest uppercase">VIP Exclusive Club</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-4 flex items-center justify-center gap-2 md:gap-6">
            <Swords className="hidden md:block text-sky-500/50" size={56} />
            <span>
              LEGENDS <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-600">LEADERBOARD</span>
            </span>
            <Swords className="hidden md:block text-sky-500/50 transform scale-x-[-1]" size={56} />
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">Join the elite. Climb the ranks. Claim your throne.</p>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Left: Jackpot Winners */}
            <div className="bg-[#131820]/80 backdrop-blur-md rounded-2xl border border-sky-500/20 overflow-hidden shadow-[0_0_50px_rgba(234,179,8,0.1)]">
              <div className="p-6 bg-gradient-to-r from-sky-900/40 to-transparent border-b border-sky-500/20 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-sky-500/20 flex items-center justify-center text-sky-500 border border-sky-500/50">
                    <Trophy size={24} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-white uppercase italic">Jackpot Winners</h2>
                    <p className="text-xs text-sky-500 uppercase tracking-widest">Real-time Winners</p>
                  </div>
                </div>
                <div className="animate-pulse w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_#22c55e]"></div>
              </div>
              
              <div className="p-4">
                {JACKPOT_WINNERS.map((winner, index) => (
                  <div key={winner.id} className="flex items-center justify-between p-4 mb-2 rounded-xl bg-black/40 hover:bg-sky-500/10 transition-colors border border-transparent hover:border-sky-500/30 group">
                    <div className="flex items-center gap-4">
                      <span className={`text-lg font-black w-6 ${index < 3 ? 'text-sky-500' : 'text-gray-600'}`}>#{index + 1}</span>
                      <div>
                        <div className="font-bold text-white group-hover:text-sky-400 transition-colors">{winner.user}</div>
                        <div className="text-xs text-gray-500 uppercase">{winner.game}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sky-400 font-mono font-bold text-lg flex items-center gap-1 justify-end">
                         {winner.amount.toLocaleString()} <Coins size={14} />
                      </div>
                      <div className="text-[10px] text-gray-600 uppercase">Just Now</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Bonus Display */}
            <div className="bg-[#131820]/80 backdrop-blur-md rounded-2xl border border-blue-500/20 overflow-hidden shadow-[0_0_50px_rgba(59,130,246,0.1)]">
              <div className="p-6 bg-gradient-to-r from-blue-900/40 to-transparent border-b border-blue-500/20 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500 border border-blue-500/50">
                    <Star size={24} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-white uppercase italic">Top Bonus Earners</h2>
                    <p className="text-xs text-blue-500 uppercase tracking-widest">This Week</p>
                  </div>
                </div>
                <div className="animate-pulse w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_#22c55e]"></div>
              </div>
              
              <div className="p-4">
                {BONUS_LEADERS.map((winner, index) => (
                  <div key={winner.id} className="flex items-center justify-between p-4 mb-2 rounded-xl bg-black/40 hover:bg-blue-500/10 transition-colors border border-transparent hover:border-blue-500/30 group">
                    <div className="flex items-center gap-4">
                      <span className={`text-lg font-black w-6 ${index < 3 ? 'text-blue-500' : 'text-gray-600'}`}>#{index + 1}</span>
                      <div>
                        <div className="font-bold text-white group-hover:text-blue-400 transition-colors">{winner.user}</div>
                        <div className="text-xs text-gray-500 uppercase">{winner.type}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-blue-400 font-mono font-bold text-lg flex items-center gap-1 justify-end">
                         +{winner.amount.toLocaleString()}
                      </div>
                      <div className="text-[10px] text-gray-600 uppercase">Total Bonus</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* VIP Badge Slider Section */}
      <section className="py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-500/10 to-blue-500/10 border border-sky-500/20 flex items-center justify-center text-meka-blue shadow-[0_0_15px_rgba(56,189,248,0.15)]">
                 <Gem size={32} strokeWidth={1.5} />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-black text-white mb-1 leading-none uppercase italic tracking-tight">VIP TIERS</h2>
                <p className="text-gray-400 text-sm font-medium">Unlock exclusive rewards as you level up.</p>
              </div>
            </div>
            
            <div className="flex gap-2 mt-6 md:mt-0">
              <button 
                onClick={() => scroll('left')}
                className="w-12 h-12 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-meka-blue hover:text-black transition-colors"
              >
                <ChevronLeft size={24} />
              </button>
              <button 
                onClick={() => scroll('right')}
                className="w-12 h-12 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-meka-blue hover:text-black transition-colors"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>

          <div 
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto no-scrollbar pb-12 snap-x px-4 pt-10" // added top padding for tooltip space
            style={{ scrollBehavior: 'smooth' }}
          >
            {VIP_LEVELS.map((vip) => (
              <div 
                key={vip.level} 
                className={`
                  min-w-[280px] md:min-w-[320px] snap-center 
                  bg-[#131820] rounded-2xl p-8 border ${vip.border} 
                  flex flex-col items-center text-center relative group hover:-translate-y-2 transition-transform duration-300
                `}
              >
                <div className={`absolute inset-0 ${vip.bg} opacity-20 group-hover:opacity-40 transition-opacity rounded-2xl`}></div>
                
                {/* Badge Icon Wrapper with Tooltip */}
                <div className="relative group/icon flex flex-col items-center mb-6 z-10">
                  <div className={`
                    w-24 h-24 rounded-full ${vip.bg} border-2 ${vip.border} 
                    flex items-center justify-center relative cursor-help
                    group-hover:scale-110 transition-transform duration-500
                    shadow-[0_0_30px_rgba(0,0,0,0.5)]
                  `}>
                    <vip.icon className={vip.color} size={48} />
                    <div className="absolute -bottom-3 bg-black border border-gray-700 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      Level {vip.level}
                    </div>
                  </div>

                  {/* Tooltip */}
                  <div className="absolute bottom-full mb-3 w-48 opacity-0 group-hover/icon:opacity-100 transition-all duration-300 pointer-events-none transform translate-y-2 group-hover/icon:translate-y-0 z-50">
                    <div className="bg-[#0f1216] border border-gray-700 rounded-lg p-3 shadow-[0_0_20px_rgba(0,0,0,0.5)] text-center relative">
                      <div className={`font-bold text-sm mb-1 ${vip.color}`}>{vip.name} Status</div>
                      <div className="text-[11px] text-gray-400 uppercase tracking-wide leading-tight">{vip.benefit}</div>
                      
                      {/* Triangle Pointer */}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 w-3 h-3 bg-[#0f1216] border-r border-b border-gray-700 transform rotate-45"></div>
                    </div>
                  </div>
                </div>

                <h3 className={`text-2xl font-black uppercase mb-2 ${vip.color} relative z-10`}>{vip.name}</h3>
                
                <div className="w-full h-px bg-gray-800 my-4 relative z-10"></div>
                
                <div className="space-y-4 relative z-10 w-full">
                  <div>
                    <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Requirement</p>
                    <p className="text-white font-bold">{vip.req}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Rewards</p>
                    <ul className="text-sm text-gray-300 space-y-1">
                      <li>Daily Bonus x{1 + (vip.level * 0.1)}</li>
                      <li>{vip.level}% Rakeback</li>
                      {vip.level > 5 && <li className="text-meka-blue">Personal Host</li>}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 w-full relative z-10">
                   <button className={`w-full py-3 rounded font-bold text-sm uppercase tracking-wider border ${vip.border} text-white hover:bg-white/10 transition-colors`}>
                     View Details
                   </button>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};