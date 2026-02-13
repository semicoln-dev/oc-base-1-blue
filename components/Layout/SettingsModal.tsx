import React from 'react';
import { X, LogOut, Shield, CreditCard } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

export const SettingsModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();
  
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
       <div className="w-full sm:max-w-md bg-[#131820] border-t sm:border border-gray-800 rounded-t-2xl sm:rounded-xl p-6 shadow-2xl animate-in slide-in-from-bottom duration-300">
          <div className="flex justify-between items-center mb-6">
             <h3 className="text-xl font-bold text-white">Settings</h3>
             <button onClick={onClose}><X className="text-gray-400" /></button>
          </div>
          
          {user ? (
            <div className="space-y-4">
               <div className="flex items-center gap-4 p-4 bg-black/40 rounded-lg">
                  <div className="w-12 h-12 rounded-full bg-meka-blue text-black flex items-center justify-center font-bold text-xl">
                    {user.username[0].toUpperCase()}
                  </div>
                  <div>
                    <div className="font-bold text-white">{user.username}</div>
                    <div className="text-xs text-gray-500">{user.email}</div>
                  </div>
               </div>
               
               <div className="space-y-2">
                  <Link to="/vip" onClick={onClose} className="flex items-center gap-3 p-3 hover:bg-white/5 rounded-lg text-gray-300 transition-colors">
                     <Shield size={20} className="text-meka-yellow" /> VIP Status
                  </Link>
                  <Link to="/wallet" onClick={onClose} className="flex items-center gap-3 p-3 hover:bg-white/5 rounded-lg text-gray-300 transition-colors">
                     <CreditCard size={20} className="text-meka-blue" /> Wallet History
                  </Link>
               </div>

               <div className="h-px bg-gray-800 my-4"></div>
               
               <button onClick={() => { logout(); onClose(); }} className="w-full flex items-center justify-center gap-2 p-3 bg-red-500/10 text-red-500 rounded-lg font-bold hover:bg-red-500/20 transition-colors">
                  <LogOut size={20} /> Log Out
               </button>
            </div>
          ) : (
             <div className="text-center py-8">
                <p className="text-gray-400 mb-4">Log in to access account settings</p>
                <Link to="/login" onClick={onClose} className="block w-full py-3 bg-meka-blue text-black font-bold rounded-lg mb-3">Log In</Link>
                <Link to="/register" onClick={onClose} className="block w-full py-3 bg-gray-800 text-white font-bold rounded-lg">Register</Link>
             </div>
          )}
       </div>
    </div>
  );
};