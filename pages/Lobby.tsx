import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Game } from '../types';
import { api } from '../services/mockApi';
import { GameCard } from '../components/ui/GameCard';
import { Search } from 'lucide-react';

export const Lobby: React.FC = () => {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || 'all';

  const [games, setGames] = useState<Game[]>([]);
  const [filteredGames, setFilteredGames] = useState<Game[]>([]);
  const [search, setSearch] = useState('');

  // Map external navbar categories to internal mock data categories
  const getInternalCategory = (cat: string) => {
    switch (cat) {
      case 'slots': return 'slots';
      case 'table': return 'table'; // Matches "Card Game"
      case 'arcade': return 'arcade'; // Matches "Egames"
      default: return cat;
    }
  };

  useEffect(() => {
    api.games.list().then(data => {
      setGames(data);
    });
  }, []);

  useEffect(() => {
    let result = games;
    const internalCat = getInternalCategory(categoryParam);
    
    if (categoryParam !== 'all') {
        // Strict filtering based on mapped category
        result = result.filter(g => g.category === internalCat);
    }

    if (search) {
      result = result.filter(g => g.title.toLowerCase().includes(search.toLowerCase()));
    }
    setFilteredGames(result);
  }, [categoryParam, search, games]);

  const getDisplayTitle = (cat: string) => {
    if (cat === 'all') return 'All Games';
    if (cat === 'table') return 'Card Games';
    if (cat === 'arcade') return 'Egames';
    return cat.charAt(0).toUpperCase() + cat.slice(1).replace('-', ' ');
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <h1 className="text-3xl font-bold text-white">
            {getDisplayTitle(categoryParam)}
          </h1>
          
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input 
              type="text" 
              placeholder="Search games..." 
              className="w-full bg-[#131820] border border-gray-700 rounded pl-10 pr-4 py-2 text-white focus:border-meka-blue focus:outline-none"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Grid */}
        {filteredGames.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
            {filteredGames.map(game => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 bg-[#131820]/30 border border-dashed border-gray-800 rounded-lg">
            <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mb-4 text-gray-600">
               <Search size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-400 mb-2">No Games Found</h3>
            <p className="text-gray-500 max-w-md text-center">
              We couldn't find any games in the <span className="text-meka-blue font-bold">{getDisplayTitle(categoryParam)}</span> category.
              <br/>Try checking "Slot" or "Card Game" for available demos.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};