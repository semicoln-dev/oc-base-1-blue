import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/mockApi';
import { Transaction } from '../types';
import { Coins, History, AlertTriangle, CalendarCheck, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const Wallet: React.FC = () => {
  const { user, updateUser } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [claiming, setClaiming] = useState(false);
  const [canClaim, setCanClaim] = useState(false);

  useEffect(() => {
    api.wallet.getTransactions().then(setTransactions);
  }, []);

  useEffect(() => {
    if (user) {
      if (!user.lastDailyBonusClaim) {
        setCanClaim(true);
      } else {
        const lastClaim = new Date(user.lastDailyBonusClaim);
        const today = new Date();
        setCanClaim(lastClaim.toDateString() !== today.toDateString());
      }
    }
  }, [user]);

  const handleClaimDaily = async () => {
    if (!user || !canClaim) return;
    setClaiming(true);
    try {
      const updatedUser = await api.wallet.claimDailyBonus();
      updateUser(updatedUser);
      // Refresh TX list
      api.wallet.getTransactions().then(setTransactions);
      setCanClaim(false);
    } catch (e) {
      console.error(e);
    } finally {
      setClaiming(false);
    }
  };

  if (!user) return <div className="p-20 text-center">Please log in.</div>;

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <h1 className="text-3xl font-bold text-white mb-8">My Wallet</h1>

        {/* Balance Card */}
        <div className="bg-gradient-to-r from-sky-800 to-blue-900 rounded-xl p-8 border border-sky-700 shadow-2xl mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-meka-blue/10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <p className="text-sky-200 text-sm uppercase tracking-wider mb-2">Current Balance</p>
              <div className="text-5xl font-mono font-bold text-white flex items-center gap-3">
                <Coins size={48} className="text-meka-yellow" />
                {user.walletBalance.toLocaleString()}
              </div>
            </div>
            
            {/* Daily Bonus Section */}
            <div className="flex flex-col items-end gap-2">
              {canClaim ? (
                <div className="flex flex-col items-center">
                  <div className="animate-bounce mb-2">
                     <span className="bg-meka-yellow text-black text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wide">
                        Available Now!
                     </span>
                  </div>
                  <Button 
                    onClick={handleClaimDaily} 
                    variant="secondary" 
                    disabled={claiming}
                    className="shadow-[0_0_20px_rgba(34,211,238,0.5)] hover:shadow-[0_0_30px_rgba(34,211,238,0.7)]"
                  >
                    {claiming ? 'Claiming...' : 'Claim Daily Bonus (+500)'}
                  </Button>
                </div>
              ) : (
                <div className="flex items-center gap-3 bg-white/5 px-4 py-3 rounded-lg border border-white/10 opacity-70">
                  <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                    <CheckCircle size={20} />
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-sky-200 uppercase font-bold">Daily Bonus</div>
                    <div className="text-sm font-bold text-white">Claimed for Today</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Responsible Gaming Notice */}
        <div className="bg-blue-900/10 border border-blue-800/50 rounded-lg p-4 mb-8 flex gap-4 items-start">
           <AlertTriangle className="text-blue-500 shrink-0 mt-1" size={20} />
           <div>
             <h3 className="font-bold text-blue-100 mb-1">Virtual Currency Only</h3>
             <p className="text-sm text-blue-200/70">
               Coins on Meka Games have no real monetary value. They cannot be withdrawn, exchanged for cash, or transferred to other players.
             </p>
           </div>
        </div>

        {/* Transactions */}
        <div className="bg-[#131820] rounded-xl border border-gray-800 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-800 flex items-center gap-2">
            <History size={20} className="text-meka-blue" />
            <h2 className="font-bold text-white">Transaction History</h2>
          </div>
          <div className="divide-y divide-gray-800">
            {transactions.length === 0 ? (
               <div className="p-8 text-center text-gray-500">No transactions yet. Start playing!</div>
            ) : (
               transactions.map(tx => (
                 <div key={tx.id} className="px-6 py-4 flex justify-between items-center hover:bg-white/5 transition-colors">
                   <div className="flex flex-col">
                     <div className="flex items-center gap-2">
                        <span className="text-white font-medium">{tx.description}</span>
                        {tx.type === 'bonus' && <CalendarCheck size={14} className="text-green-500" />}
                     </div>
                     <span className="text-xs text-gray-500">{new Date(tx.timestamp).toLocaleString()}</span>
                   </div>
                   <div className={`font-mono font-bold ${tx.type === 'bet' ? 'text-red-400' : 'text-green-400'}`}>
                     {tx.type === 'bet' ? '-' : '+'}{tx.amount}
                   </div>
                 </div>
               ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};