import React from 'react';
import { Gamepad2 } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-gray-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
             <div className="flex items-center gap-2 mb-4">
              <div className="bg-gradient-to-tr from-meka-blue to-blue-600 p-1.5 rounded-lg shadow-lg shadow-meka-blue/20">
                <Gamepad2 className="h-5 w-5 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-xl font-bold tracking-tighter text-white">
                MEKA<span className="text-gray-500">GAMES</span>
              </span>
            </div>
            <p className="text-gray-500 max-w-sm mb-6">
              The ultimate social casino experience. Play for fun with virtual currency. 
              No real money gambling, deposits, or withdrawals.
            </p>
            <div className="flex items-center gap-4">
              <span className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-gray-400">18+</span>
              <span className="text-xs text-gray-600">Strictly for entertainment purposes only.</span>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Platform</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><a href="#" className="hover:text-meka-blue">Games</a></li>
              <li><a href="#" className="hover:text-meka-blue">Promotions</a></li>
              <li><a href="#" className="hover:text-meka-blue">VIP Club</a></li>
              <li><a href="#" className="hover:text-meka-blue">Refer a Friend</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Support</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><a href="#" className="hover:text-meka-blue">Help Center</a></li>
              <li><a href="#" className="hover:text-meka-blue">Responsible Gaming</a></li>
              <li><a href="#" className="hover:text-meka-blue">Terms of Service</a></li>
              <li><a href="#" className="hover:text-meka-blue">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-900 pt-8 text-center text-xs text-gray-700">
          <p>&copy; {new Date().getFullYear()} MekaGames Social Casino. All rights reserved.</p>
          <p className="mt-2">MekaGames does not offer "real money gambling" or an opportunity to win real money or prizes.</p>
        </div>
      </div>
    </footer>
  );
};