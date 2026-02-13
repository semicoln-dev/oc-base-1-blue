import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Game } from '../types';
import { api } from '../services/mockApi';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { ArrowLeft, Maximize2, RotateCcw } from 'lucide-react';

export const Play: React.FC = () => {
  const { gameId } = useParams<{ gameId: string }>();
  const [game, setGame] = useState<Game | undefined>();
  const { user, updateBalance } = useAuth();
  const [betAmount, setBetAmount] = useState(10);
  const [isPlaying, setIsPlaying] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (gameId) {
      api.games.get(gameId).then(setGame);
    }
  }, [gameId]);

  const handleSpin = async () => {
    if (!user) return;
    if (user.walletBalance < betAmount) {
      setMessage('Insufficient coins!');
      return;
    }
    
    setIsPlaying(true);
    setMessage('');

    try {
      // 1. Deduct Bet
      await api.wallet.processTransaction('bet', betAmount, gameId);
      updateBalance(user.walletBalance - betAmount);

      // Simulate Game logic
      setTimeout(async () => {
        const isWin = Math.random() > 0.6; // 40% win chance
        if (isWin) {
          const winMultiplier = Math.floor(Math.random() * 5) + 2;
          const winAmount = betAmount * winMultiplier;
          await api.wallet.processTransaction('win', winAmount, gameId);
          updateBalance(user.walletBalance - betAmount + winAmount);
          setMessage(`BIG WIN! +${winAmount} Coins`);
        } else {
          setMessage('No luck this time.');
        }
        setIsPlaying(false);
      }, 1500);

    } catch (err: any) {
      setMessage(err.message);
      setIsPlaying(false);
    }
  };

  if (!game) return <div className="p-20 text-center">Loading game...</div>;

  return (
    <div className="bg-black min-h-screen flex flex-col">
      {/* Top Bar */}
      <div className="h-16 border-b border-gray-800 flex items-center justify-between px-6 bg-[#131820]">
        <Link to="/lobby" className="flex items-center gap-2 text-gray-400 hover:text-white">
          <ArrowLeft size={20} /> Back to Lobby
        </Link>
        <span className="font-bold text-white">{game.title} <span className="text-gray-500 text-sm font-normal">by {game.provider}</span></span>
        <div className="flex items-center gap-2">
           <span className="text-xs text-gray-500 hidden sm:inline">DEMO MODE</span>
        </div>
      </div>

      {/* Game Area Container */}
      <div className="flex-1 flex flex-col lg:flex-row h-[calc(100vh-64px)]">
        
        {/* Main Game Stage */}
        <div className="flex-1 bg-black relative flex items-center justify-center p-4">
          <div className="w-full max-w-5xl aspect-video bg-gray-900 rounded-lg border border-gray-800 relative overflow-hidden shadow-2xl flex flex-col items-center justify-center">
            
            {/* Simple Visual Simulation for "Game" */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-meka-blue/40 via-black to-black"></div>
            
            <div className="z-10 text-center">
              <h2 className="text-4xl font-black text-white mb-8 tracking-widest">{game.title.toUpperCase()}</h2>
              
              <div className="flex gap-4 mb-8">
                 {[1,2,3].map(i => (
                    <div key={i} className="w-24 h-32 bg-[#1a202c] border-2 border-meka-blue rounded-lg flex items-center justify-center text-5xl font-mono text-meka-yellow shadow-[0_0_15px_rgba(56,189,248,0.3)]">
                      {isPlaying ? <span className="animate-spin opacity-50">?</span> : <span>7</span>}
                    </div>
                 ))}
              </div>

              {message && (
                <div className={`text-2xl font-bold mb-4 ${message.includes('WIN') ? 'text-meka-yellow animate-bounce' : 'text-gray-400'}`}>
                  {message}
                </div>
              )}

              {user ? (
                <div className="flex flex-col items-center gap-4">
                  <div className="flex items-center gap-4 bg-black/50 p-2 rounded-full border border-gray-700">
                     <button onClick={() => setBetAmount(Math.max(10, betAmount - 10))} className="w-8 h-8 rounded-full bg-gray-700 hover:bg-gray-600">-</button>
                     <span className="font-mono text-white w-20 text-center">{betAmount} Coins</span>
                     <button onClick={() => setBetAmount(betAmount + 10)} className="w-8 h-8 rounded-full bg-gray-700 hover:bg-gray-600">+</button>
                  </div>
                  
                  <Button 
                    variant="primary" 
                    size="lg" 
                    onClick={handleSpin} 
                    disabled={isPlaying}
                    className="w-48 h-16 text-xl shadow-[0_0_30px_rgba(56,189,248,0.4)]"
                  >
                    {isPlaying ? 'SPINNING...' : 'SPIN'}
                  </Button>
                </div>
              ) : (
                <div className="bg-black/80 p-6 rounded text-center">
                   <p className="mb-4">Login to play this game</p>
                   <Link to="/login"><Button>Login</Button></Link>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};