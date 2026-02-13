import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sparkles, History, Home, MessageCircle, Settings } from 'lucide-react';

interface BottomNavProps {
  onChatClick: () => void;
  onSettingsClick: () => void;
  isChatOpen: boolean;
}

export const BottomNav: React.FC<BottomNavProps> = ({ onChatClick, onSettingsClick, isChatOpen }) => {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="fixed bottom-0 left-0 w-full bg-[#0B0F14] border-t border-gray-800 z-50 md:hidden pb-safe">
      <div className="flex items-center justify-around h-16">
        <Link to="/promotions" className={`flex flex-col items-center gap-1 ${isActive('/promotions') ? 'text-meka-blue' : 'text-gray-500'}`}>
          <Sparkles size={20} />
          <span className="text-[10px] font-medium">Promos</span>
        </Link>
        
        <Link to="/history" className={`flex flex-col items-center gap-1 ${isActive('/history') ? 'text-meka-blue' : 'text-gray-500'}`}>
          <History size={20} />
          <span className="text-[10px] font-medium">History</span>
        </Link>

        <Link to="/" className="flex flex-col items-center gap-1 -mt-8 relative z-10">
          <div className={`w-14 h-14 rounded-full flex items-center justify-center border-4 border-[#0B0F14] shadow-lg ${isActive('/') ? 'bg-meka-blue text-black' : 'bg-gray-800 text-gray-400'}`}>
            <Home size={24} />
          </div>
          <span className="text-[10px] font-medium text-gray-400">Home</span>
        </Link>

        <button onClick={onChatClick} className={`flex flex-col items-center gap-1 ${isChatOpen ? 'text-meka-blue' : 'text-gray-500'}`}>
          <MessageCircle size={20} />
          <span className="text-[10px] font-medium">Support</span>
        </button>

        <button onClick={onSettingsClick} className="flex flex-col items-center gap-1 text-gray-500">
          <Settings size={20} />
          <span className="text-[10px] font-medium">Settings</span>
        </button>
      </div>
    </div>
  );
};