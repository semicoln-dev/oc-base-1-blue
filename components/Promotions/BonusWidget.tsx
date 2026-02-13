import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Gift } from 'lucide-react';

export const BonusWidget: React.FC = () => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate('/promotions')}
      className="hidden md:flex fixed bottom-6 left-4 md:left-6 z-40 items-center gap-3 pl-2 pr-6 py-2 bg-gradient-to-r from-meka-blue to-sky-600 rounded-full shadow-[0_0_20px_rgba(56,189,248,0.4)] hover:shadow-[0_0_30px_rgba(56,189,248,0.6)] transition-all duration-300 hover:scale-105 animate-bounce hover:animate-none group"
    >
      <div className="w-10 h-10 bg-black/10 rounded-full flex items-center justify-center">
        <Gift className="text-white group-hover:rotate-12 transition-transform" size={24} />
      </div>
      <div className="flex flex-col items-start">
        <span className="text-[10px] font-bold text-black/70 uppercase leading-tight">Limited Time</span>
        <span className="text-sm font-black text-black uppercase tracking-wider leading-tight">Claim Bonus</span>
      </div>
      <span className="absolute -top-1 -right-1 flex h-3 w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-3 w-3 bg-yellow-500"></span>
      </span>
    </button>
  );
};