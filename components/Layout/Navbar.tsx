import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Coins, User as UserIcon, LogOut, Sparkles, ChevronDown,
  Home, Dices, Gamepad2, Video, Trophy, Headphones, Fish, Layers, Zap, Ticket, Swords, Crown, Smartphone
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/Button';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isAuthPage = ['/login', '/register'].includes(location.pathname);
  if (isAuthPage) return null;

  const handleScrollTop = () => {
    window.scrollTo(0, 0);
  };

  const navTabs = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Slot', path: '/lobby?category=slots', icon: Dices },
    { label: 'Egames', path: '/lobby?category=arcade', icon: Gamepad2 },
    { label: 'Live Casino', path: '/lobby?category=live', icon: Video },
    { label: 'Sports', path: '/lobby?category=sports', icon: Trophy },
    { label: 'Esports', path: '/lobby?category=esports', icon: Headphones },
    { label: 'Fishing', path: '/lobby?category=fishing', icon: Fish },
    { label: 'Card Game', path: '/lobby?category=table', icon: Layers },
    { label: 'Instant Win', path: '/lobby?category=instant', icon: Zap },
    { label: 'Lottery', path: '/lobby?category=lottery', icon: Ticket },
    { label: 'Cockfight', path: '/lobby?category=cockfight', icon: Swords },
    { label: 'VIP', path: '/vip', icon: Crown },
    { label: 'App', path: '/app', icon: Smartphone },
  ];

  return (
    <nav className="sticky top-0 z-40 w-full flex flex-col">
      {/* Top Row: Logo & Auth */}
      <div className="bg-[#0B0F14] border-b border-gray-800 relative z-50">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group" onClick={handleScrollTop}>
              <div className="bg-gradient-to-tr from-meka-blue to-blue-600 p-2 rounded-lg shadow-lg shadow-meka-blue/20">
                <Gamepad2 className="h-6 w-6 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-2xl font-bold tracking-tighter text-white">
                MEKA<span className="text-meka-blue">GAMES</span>
              </span>
            </Link>

            {/* Right Side: Auth / Wallet */}
            <div className="flex items-center gap-4">
              {user ? (
                <div className="flex items-center gap-4">
                  <div className="flex flex-col items-end hidden sm:flex">
                    <span className="text-[10px] text-gray-400 uppercase tracking-widest">Balance</span>
                    <div className="flex items-center gap-1 text-meka-yellow font-mono font-bold">
                      <Coins size={14} />
                      {user.walletBalance.toLocaleString()}
                    </div>
                  </div>
                  
                  <div className="relative group">
                    <Link to="/wallet">
                      <div className="w-9 h-9 rounded bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition-colors border border-gray-700 hover:border-meka-blue">
                        <UserIcon size={18} className="text-white" />
                      </div>
                    </Link>
                    {/* Dropdown */}
                    <div className="absolute right-0 top-full mt-2 w-48 bg-meka-card border border-gray-700 rounded shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                      <Link to="/wallet" className="block px-4 py-2 hover:bg-gray-800 text-sm text-white">Wallet</Link>
                      <button onClick={logout} className="w-full text-left px-4 py-2 hover:bg-gray-800 text-sm text-red-400 flex items-center gap-2">
                        <LogOut size={14} /> Logout
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <Link to="/login" className="text-gray-300 hover:text-white font-bold text-xs uppercase tracking-wider hidden sm:block">Login</Link>
                  <Link to="/register">
                    <Button variant="primary" size="sm" className="px-6">Join</Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: Navigation Tabs - Hidden on Mobile */}
      <div className="bg-[#131820] border-b border-gray-800 relative z-40 shadow-lg hidden md:block">
        <div className="w-full px-2 sm:px-4">
          <div className="flex items-center justify-between h-14">
            
            {/* Scrollable Tabs */}
            <div className="flex-1 flex items-center gap-2 overflow-x-auto no-scrollbar pr-4 mask-gradient-r">
              {navTabs.map((tab) => {
                const isHome = tab.path === '/';
                const currentPath = location.pathname + location.search;
                const isActive = isHome 
                  ? location.pathname === '/' 
                  : currentPath.includes(tab.path);
                  
                return (
                  <Link 
                    key={tab.label} 
                    to={tab.path}
                    onClick={() => {
                      if (tab.path === '/') handleScrollTop();
                    }}
                    className={`whitespace-nowrap px-3 py-4 text-sm font-bold uppercase tracking-wider transition-colors relative flex items-center h-full gap-2 shrink-0
                      ${isActive ? 'text-meka-blue' : 'text-gray-400 hover:text-white'}
                    `}
                  >
                    <tab.icon size={16} />
                    {tab.label}
                    {isActive && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-meka-blue shadow-[0_0_10px_#38BDF8]"></div>}
                  </Link>
                )
              })}
            </div>

            {/* Right Action Buttons */}
            <div className="hidden md:flex items-center gap-2 pl-4 border-l border-gray-700 bg-[#131820] shrink-0 h-full">
               <Link to="/promotions" className="flex items-center gap-2 px-4 py-1.5 bg-gradient-to-r from-sky-600 to-blue-500 rounded-sm text-[10px] font-bold text-white uppercase tracking-wider hover:opacity-90 transition-opacity shadow-lg">
                 <Sparkles size={12} /> Promotion
               </Link>
               <button className="flex items-center gap-1 px-3 py-1.5 text-gray-400 hover:text-white text-[10px] font-bold uppercase transition-colors">
                 More <ChevronDown size={12} />
               </button>
            </div>

          </div>
        </div>
      </div>
    </nav>
  );
};