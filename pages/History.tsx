import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/mockApi';
import { Transaction } from '../types';
import { ArrowLeft, Gamepad2, Wallet as WalletIcon, Trophy, Gift, History as HistoryIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

export const HistoryPage: React.FC = () => {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filter, setFilter] = useState<'all' | 'bet' | 'win' | 'bonus' | 'deposit_mock'>('all');

  useEffect(() => {
    if (user) {
      api.wallet.getTransactions().then(setTransactions);
    }
  }, [user]);

  const filteredTxs = transactions.filter(tx => {
    if (filter === 'all') return true;
    return tx.type === filter;
  });

  const getIcon = (type: string) => {
    switch (type) {
        case 'bet': return <Gamepad2 size={16} className="text-red-400" />;
        case 'win': return <Trophy size={16} className="text-meka-yellow" />;
        case 'bonus': return <Gift size={16} className="text-green-400" />;
        case 'deposit_mock': return <WalletIcon size={16} className="text-blue-400" />;
        default: return <HistoryIcon size={16} className="text-gray-400" />;
    }
  };

  const getLabel = (type: string) => {
      switch (type) {
          case 'deposit_mock': return 'Deposit';
          default: return type;
      }
  }

  if (!user) return (
      <div className="min-h-screen bg-[#0B0F14] flex flex-col items-center justify-center p-8 text-center">
          <HistoryIcon size={48} className="text-gray-700 mb-4" />
          <p className="text-gray-500 mb-4">Please login to view your history.</p>
          <Link to="/login" className="px-6 py-2 bg-meka-blue text-black font-bold rounded">Log In</Link>
      </div>
  );

  return (
    <div className="min-h-screen bg-[#0B0F14] pb-20">
       <div className="sticky top-0 z-30 bg-[#0B0F14]/95 backdrop-blur border-b border-gray-800 px-4 py-4 flex items-center gap-4">
          <Link to="/" className="p-2 -ml-2 text-gray-400 hover:text-white"><ArrowLeft size={20} /></Link>
          <h1 className="text-xl font-bold text-white">Activity History</h1>
       </div>

       {/* Filter Tabs - Squeezed into frame */}
       <div className="sticky top-[60px] z-20 bg-[#0B0F14] px-2 py-3 border-b border-gray-800/50 shadow-md">
          <div className="grid grid-cols-5 gap-1">
             {[
                 { id: 'all', label: 'All' },
                 { id: 'bet', label: 'Bets' },
                 { id: 'win', label: 'Wins' },
                 { id: 'bonus', label: 'Bonus' },
                 { id: 'deposit_mock', label: 'Deposits' }
             ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setFilter(tab.id as any)}
                  className={`w-full py-2 rounded text-[10px] sm:text-xs font-bold uppercase tracking-wide border transition-all flex items-center justify-center ${
                      filter === tab.id 
                      ? 'bg-meka-blue text-black border-meka-blue shadow-[0_0_10px_rgba(56,189,248,0.3)]' 
                      : 'bg-[#131820] text-gray-500 border-gray-800 hover:border-gray-600'
                  }`}
                >
                  {tab.label}
                </button>
             ))}
          </div>
       </div>

       {/* List */}
       <div className="divide-y divide-gray-800">
          {filteredTxs.length === 0 ? (
              <div className="py-20 text-center text-gray-500 flex flex-col items-center">
                 <HistoryIcon size={48} className="mb-4 opacity-20" />
                 <p>No activity found</p>
              </div>
          ) : (
              filteredTxs.map(tx => (
                  <div key={tx.id} className="px-4 py-4 flex items-center justify-between hover:bg-[#131820] transition-colors">
                      <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center bg-[#131820] border border-gray-800 shrink-0`}>
                             {getIcon(tx.type)}
                          </div>
                          <div className="min-w-0">
                              <div className="text-sm font-bold text-white capitalize truncate pr-2">{getLabel(tx.type)}</div>
                              <div className="text-[10px] text-gray-500">{new Date(tx.timestamp).toLocaleString()}</div>
                              <div className="text-[10px] text-gray-600 mt-0.5 truncate">{tx.description}</div>
                          </div>
                      </div>
                      <div className={`font-mono font-bold whitespace-nowrap ${tx.type === 'bet' ? 'text-gray-400' : 'text-meka-blue'}`}>
                          {tx.type === 'bet' ? '-' : '+'}{tx.amount.toLocaleString()}
                      </div>
                  </div>
              ))
          )}
       </div>
    </div>
  );
};