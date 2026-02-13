import React, { useState, useEffect } from 'react';
import { Sparkles, Gift, Zap, Dices, Trophy, Crown, Users, Tag, ArrowRight, Clock, X, Check, Copy } from 'lucide-react';
import { Button } from '../components/ui/Button';

const CATEGORIES = [
  { id: 'all', label: 'All Promotion', icon: Sparkles },
  { id: 'new-member', label: 'New Member', icon: UserPlusIcon },
  { id: 'special', label: 'Special', icon: Zap },
  { id: 'slots', label: 'Slots', icon: Dices },
  { id: 'casino', label: 'Casino', icon: Tag }, 
  { id: 'sports', label: 'Sports', icon: Trophy },
  { id: 'vip', label: 'VIP', icon: Crown },
  { id: 'referral', label: 'Referral', icon: Users },
];

function UserPlusIcon(props: any) { return <Gift {...props} />; }

// Using theme colors for placeholders: 0B0F14 (Bg), 22d3ee (Blue), facc15 (Yellow), a855f7 (Purple)
const PROMO_DATA = [
  {
    id: 1,
    title: "100% Welcome Bonus",
    category: "new-member",
    image: "https://github.com/Mcdollar139/image/blob/blue-theme/Gemini_Generated_Image_fzoc03fzoc03fzoc.png?raw=true",
    description: "Double your first deposit up to 10,000 Coins! Start your journey with a massive boost.",
    timeLeft: "Permanent",
    code: "WELCOME100",
    terms: [
      "Offer valid for new players only.",
      "Minimum deposit required: 500 Coins.",
      "Wagering requirement: 20x (Bonus + Deposit).",
      "Bonus expires 7 days after activation.",
      "Maximum bet with bonus funds: 50 Coins."
    ]
  },
  {
    id: 2,
    title: "Weekend Slot Fever",
    category: "slots",
    image: "https://github.com/Mcdollar139/image/blob/blue-theme/Gemini_Generated_Image_ps25usps25usps25.png?raw=true",
    description: "Get 50 Free Spins on 'Meka Zeus' every Saturday and Sunday when you login.",
    timeLeft: "2 Days Left",
    code: "WKND50",
    terms: [
      "Available on Saturdays and Sundays (00:00 - 23:59 UTC).",
      "Free spins valued at 10 Coins each.",
      "Winnings from free spins must be wagered 10x.",
      "Valid only for 'Meka Zeus' slot game.",
      "One claim per player per day."
    ]
  },
  {
    id: 3,
    title: "VIP Level Up Reward",
    category: "vip",
    image: "https://github.com/Mcdollar139/image/blob/blue-theme/Gemini_Generated_Image_2jzu552jzu552jzu.png?raw=true",
    description: "Reach the next VIP tier and receive an exclusive mystery box containing up to 1M Coins.",
    timeLeft: "Permanent",
    code: "AUTO-APPLY",
    terms: [
      "Automatically credited upon reaching a new VIP tier.",
      "Reward value depends on the tier reached.",
      "Mystery box prizes range from 10k to 1M Coins.",
      "No wagering requirements on cash rewards.",
      "General VIP terms apply."
    ]
  },
  {
    id: 4,
    title: "Refer a Friend",
    category: "referral",
    image: "https://github.com/Mcdollar139/image/blob/blue-theme/Gemini_Generated_Image_bh8p93bh8p93bh8p.png?raw=true",
    description: "Invite a friend. When they reach Level 10, you both get 5,000 Coins instantly.",
    timeLeft: "Permanent",
    code: "LINK-REQ",
    terms: [
      "Referred friend must register using your unique link.",
      "Bonus credited when friend reaches Level 10.",
      "No limit on number of referrals.",
      "Both accounts must be verified.",
      "Fraudulent referrals will result in account suspension."
    ]
  },
  {
    id: 5,
    title: "Live Casino Cashback",
    category: "casino",
    image: "https://github.com/Mcdollar139/image/blob/blue-theme/Gemini_Generated_Image_9qm6p09qm6p09qm6.png?raw=true",
    description: "Bad luck at the tables? Get 10% cashback on your net losses every Monday.",
    timeLeft: "Weekly",
    code: "CASHBACK10",
    terms: [
      "Calculated on net losses in Live Casino games only.",
      "Period: Monday 00:00 to Sunday 23:59 UTC.",
      "Minimum cashback: 100 Coins. Maximum: 50,000 Coins.",
      "Credited every Monday by 12:00 UTC.",
      "1x wagering requirement on cashback amount."
    ]
  },
  {
    id: 6,
    title: "Midnight Madness",
    category: "special",
    image: "https://github.com/Mcdollar139/image/blob/blue-theme/Gemini_Generated_Image_n2zi0mn2zi0mn2zi.png?raw=true",
    description: "2x XP on all games between 12:00 AM and 3:00 AM UTC. Level up faster!",
    timeLeft: "Daily",
    code: "AUTO-APPLY",
    terms: [
      "Valid daily from 00:00 to 03:00 UTC.",
      "Applies to all Slot and Arcade games.",
      "XP boost is automatic, no code required.",
      "Does not apply to Live Casino or Sports.",
      "Standard max bet limits apply."
    ]
  },
  {
    id: 7,
    title: "Sports Parlay Boost",
    category: "sports",
    image: "https://github.com/Mcdollar139/image/blob/blue-theme/unnamed%20(7).jpg?raw=true",
    description: "Boost your winnings by up to 50% on 5+ leg parlays in our virtual sports arena.",
    timeLeft: "Season Long",
    code: "BOOST50",
    terms: [
      "Minimum 5 legs per parlay.",
      "Minimum odds per leg: 1.40.",
      "Boost percentage: 5 legs (10%), 6 legs (20%), 10+ legs (50%).",
      "Max extra winnings: 100,000 Coins.",
      "Virtual Sports only."
    ]
  },
  {
    id: 8,
    title: "New Game Launch",
    category: "slots",
    image: "https://github.com/Mcdollar139/image/blob/blue-theme/Gemini_Generated_Image_g2hy9jg2hy9jg2hy.png?raw=true",
    description: "Try the new 'Cyber Samurai' slot and get 20 coins for every 100 spins.",
    timeLeft: "Expires in 3d",
    code: "SAMURAI",
    terms: [
      "Valid on 'Cyber Samurai' game only.",
      "Minimum bet per spin: 5 Coins.",
      "Reward credited instantly every 100 spins.",
      "Max reward per day: 2,000 Coins.",
      "Promotion ends on [Date]."
    ]
  },
  {
    id: 9,
    title: "High Roller Deposit",
    category: "vip",
    image: "https://placehold.co/600x800/0B0F14/eab308?text=HIGH+ROLLER&font=montserrat",
    description: "Deposit 50,000+ Coins in a single transaction and get a personal account manager.",
    timeLeft: "Monthly",
    code: "VIP-HOST",
    terms: [
      "Single deposit of 50,000 Coins or more required.",
      "Personal Account Manager assigned for 7 days.",
      "Includes priority withdrawal processing.",
      "Exclusive access to high-stakes tables.",
      "Contact support to claim after deposit."
    ]
  }
];

export const Promotions: React.FC = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedPromo, setSelectedPromo] = useState<typeof PROMO_DATA[0] | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredPromos = activeTab === 'all' 
    ? PROMO_DATA 
    : PROMO_DATA.filter(promo => promo.category === activeTab);

  return (
    <div className="min-h-screen bg-[#0B0F14] pb-20">
      
      {/* Page Header */}
      <div className="relative py-8 md:py-16 bg-[#0B0F14] border-b border-gray-800 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-sky-900/20 to-blue-900/20"></div>
        <div className="absolute top-0 right-0 p-12 opacity-10">
          <Sparkles size={200} className="text-white" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-6xl font-black text-white uppercase tracking-tighter mb-2 md:mb-4">
            Exclusive <span className="text-transparent bg-clip-text bg-gradient-to-r from-meka-blue to-blue-500">Promotions</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-lg">
            Boost your gameplay with our daily bonuses, cashback offers, and exclusive VIP rewards.
          </p>
        </div>
      </div>

      {/* Sub-Navigation Bar - Desktop Only */}
      <div className="hidden md:block sticky top-16 z-30 bg-[#0B0F14]/95 backdrop-blur-md border-b border-gray-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-4">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`
                  flex items-center gap-2 px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-300 border
                  ${activeTab === cat.id 
                    ? 'bg-meka-blue text-black border-meka-blue shadow-[0_0_15px_rgba(56,189,248,0.4)]' 
                    : 'bg-[#131820] text-gray-400 border-gray-700 hover:border-gray-500 hover:text-white'
                  }
                `}
              >
                <cat.icon size={16} />
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Promotions Grid - Desktop Only */}
      <div className="hidden md:block max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          
          {filteredPromos.length > 0 ? (
            filteredPromos.map((promo) => {
              const isBlueType = promo.timeLeft === 'Permanent' || promo.category === 'new-member';
              return (
                <div 
                  key={promo.id} 
                  onClick={() => setSelectedPromo(promo)}
                  className="group relative h-[450px] rounded-2xl overflow-hidden cursor-pointer border border-gray-800 hover:border-meka-blue transition-all duration-500 hover:shadow-[0_0_50px_rgba(56,189,248,0.25)] hover:-translate-y-2"
                >
                  {/* Full Box Image with Zoom/Rotate Effect */}
                  <div className="absolute inset-0">
                    <img 
                      src={promo.image} 
                      alt={promo.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
                    />
                    {/* Dark Gradient Overlay for Text Readability */}
                    <div className={`absolute inset-0 bg-gradient-to-t ${isBlueType ? 'from-sky-950/95 via-sky-900/60' : 'from-black via-black/60'} to-transparent opacity-90 transition-opacity`}></div>
                    
                    {/* Hover Glow Effect */}
                    <div className="absolute inset-0 bg-gradient-to-t from-meka-blue/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                  
                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 z-10">
                     <span className={`px-3 py-1 backdrop-blur-md border border-white/10 rounded text-[10px] font-bold text-white uppercase tracking-widest shadow-lg ${isBlueType ? 'bg-sky-600/60' : 'bg-black/60'}`}>
                        {CATEGORIES.find(c => c.id === promo.category)?.label}
                     </span>
                  </div>
                  <div className="absolute top-4 right-4 z-10">
                     <span className="px-3 py-1 bg-meka-yellow text-black rounded text-[10px] font-bold uppercase tracking-widest shadow-lg flex items-center gap-1">
                        <Clock size={10} /> {promo.timeLeft}
                     </span>
                  </div>

                  {/* Bottom Content with Slide Up Animation */}
                  <div className="absolute bottom-0 left-0 w-full p-6 z-10 transform translate-y-6 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                    <h3 className="text-2xl font-black text-white mb-2 leading-tight uppercase group-hover:text-meka-blue transition-colors duration-300">
                      {promo.title}
                    </h3>
                    <p className="text-gray-300 text-sm mb-4 line-clamp-2 opacity-80 group-hover:opacity-100 transition-opacity">
                      {promo.description}
                    </p>
                    
                    <div className="flex items-center justify-between border-t border-white/20 pt-4 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                      <span className="text-meka-blue font-bold text-xs uppercase tracking-wider">Tap for details</span>
                      <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white group-hover:bg-meka-blue group-hover:text-black transition-all duration-300">
                        <ArrowRight size={16} className="transform group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-span-1 md:col-span-2 lg:col-span-3 py-20 text-center border-2 border-dashed border-gray-800 rounded-2xl">
              <div className="w-20 h-20 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
                <Tag size={40} className="text-gray-600" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">No Promotions Found</h3>
              <p className="text-gray-500">There are currently no active promotions in the <span className="text-meka-blue font-bold">{CATEGORIES.find(c => c.id === activeTab)?.label}</span> category.</p>
              <button 
                onClick={() => setActiveTab('all')}
                className="mt-6 text-sm font-bold text-meka-blue hover:underline"
              >
                View All Promotions
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Layout - Dense Grid Stacks */}
      <div className="md:hidden py-4 space-y-6">
        {CATEGORIES.filter(c => c.id !== 'all').map((cat) => {
          const catPromos = PROMO_DATA.filter(p => p.category === cat.id);
          if (catPromos.length === 0) return null;

          return (
            <div key={cat.id} className="flex flex-col gap-2">
              <div className="mx-2 px-4 py-3 bg-gradient-to-r from-meka-blue/10 to-transparent border-l-4 border-meka-blue rounded-r-lg flex items-center gap-3 shadow-md">
                <div className="bg-black/40 p-1.5 rounded-full">
                   <cat.icon size={18} className="text-meka-blue" />
                </div>
                <h3 className="text-sm font-black text-white uppercase tracking-widest">{cat.label}</h3>
              </div>
              
              {/* Compact Grid Layout for Mobile */}
              <div className="grid grid-cols-3 gap-2 px-3">
                {catPromos.map((promo) => (
                  <div 
                    key={promo.id} 
                    onClick={() => setSelectedPromo(promo)}
                    className="relative rounded-lg overflow-hidden border border-gray-800 active:scale-95 transition-all duration-300 aspect-[3/4] bg-gray-900 shadow-md group hover:border-meka-blue/50"
                  >
                    <img 
                      src={promo.image} 
                      alt={promo.title} 
                      className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
                    
                    {/* Time Left Badge */}
                    {promo.timeLeft !== 'Permanent' && (
                        <div className="absolute top-1 right-1">
                           <span className="text-[6px] font-bold text-meka-yellow bg-black/60 px-1 rounded backdrop-blur-sm shadow-sm flex items-center gap-0.5">
                              <Clock size={6} /> {promo.timeLeft}
                           </span>
                        </div>
                    )}

                    {/* Content */}
                    <div className="absolute bottom-0 left-0 w-full p-1.5">
                      <h3 className="text-[9px] font-bold text-white leading-tight uppercase line-clamp-2 drop-shadow-md">
                        {promo.title}
                      </h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Promotion Details Modal */}
      {selectedPromo && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-200">
          <div 
            className="relative w-full max-w-2xl bg-[#131820] border border-gray-700 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header Image */}
            <div className="relative h-48 sm:h-64 shrink-0">
               <img src={selectedPromo.image} className="w-full h-full object-cover" alt="header" />
               <div className="absolute inset-0 bg-gradient-to-t from-[#131820] to-transparent"></div>
               
               <button 
                  onClick={() => setSelectedPromo(null)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 backdrop-blur flex items-center justify-center text-white transition-colors z-20"
               >
                  <X size={20} />
               </button>

               <div className="absolute bottom-6 left-6 right-6">
                  <span className="px-3 py-1 bg-meka-blue text-black font-bold text-[10px] rounded uppercase tracking-wider mb-2 inline-block">
                    {CATEGORIES.find(c => c.id === selectedPromo.category)?.label}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-white uppercase">{selectedPromo.title}</h2>
               </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8 overflow-y-auto">
               <div className="flex flex-col gap-8">
                  
                  {/* Main Description & Code */}
                  <div className="bg-black/30 p-4 rounded-xl border border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                     <p className="text-gray-300 font-medium text-sm sm:text-base flex-1">
                       {selectedPromo.description}
                     </p>
                     <div className="bg-black border border-meka-blue/30 rounded-lg p-3 text-center min-w-[140px]">
                        <div className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Promo Code</div>
                        <div className="text-meka-blue font-mono font-bold text-lg tracking-widest flex items-center justify-center gap-2 cursor-pointer hover:opacity-80 active:scale-95 transition-all">
                           {selectedPromo.code} <Copy size={14} />
                        </div>
                     </div>
                  </div>

                  {/* Terms & Conditions */}
                  <div>
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                       <Zap size={18} className="text-meka-yellow" /> Terms & Conditions
                    </h3>
                    <ul className="space-y-3">
                       {selectedPromo.terms.map((term, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-gray-400 text-sm">
                             <Check size={16} className="text-green-500 mt-0.5 shrink-0" />
                             <span className="leading-relaxed">{term}</span>
                          </li>
                       ))}
                    </ul>
                  </div>

                  <Button className="w-full mt-2" size="lg" onClick={() => setSelectedPromo(null)}>
                     Got it
                  </Button>
               </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};