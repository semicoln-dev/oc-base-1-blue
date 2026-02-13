import React, { useState, useEffect } from 'react';
import { Game } from '../../types';
import { Play, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { api } from '../../services/mockApi';

export const GameCard: React.FC<{ game: Game }> = ({ game }) => {
  // Helper to get from cache
  const getCachedImage = () => {
    if (!game.imagePrompt) return null;
    return localStorage.getItem(game.imagePrompt);
  };

  const [imgSrc, setImgSrc] = useState<string>(getCachedImage() || game.thumbnailUrl);
  const [loading, setLoading] = useState(false);
  // If we found it in cache, consider it generated
  const [generated, setGenerated] = useState(!!getCachedImage());

  useEffect(() => {
    // If we have a prompt but haven't generated the image yet (and it wasn't in cache)
    if (game.imagePrompt && !generated) {
      
      // Double check cache
      const cached = localStorage.getItem(game.imagePrompt);
      if (cached) {
        setImgSrc(cached);
        setGenerated(true);
        return;
      }

      setLoading(true);
      api.games.generatePoster(game.imagePrompt)
        .then((url) => {
          setImgSrc(url);
          setGenerated(true);
          try {
             // Cache the result using the prompt as the key
             localStorage.setItem(game.imagePrompt!, url);
          } catch (e) {
             console.warn("LocalStorage quota exceeded or error", e);
          }
        })
        .catch((err) => {
          console.error("Failed to generate poster for", game.title, err);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [game.imagePrompt, generated, game.title]);

  return (
    <Link to={`/play/${game.id}`} className="group relative block bg-[#131820] rounded-xl overflow-hidden border-2 border-meka-blue hover:shadow-[0_0_25px_rgba(56,189,248,0.4)] transition-all duration-300 hover:-translate-y-1">
      <div className="relative aspect-square overflow-hidden bg-gray-900">
        
        {/* Image / Loader */}
        <img 
          src={imgSrc} 
          alt={game.title} 
          className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100 ${loading ? 'blur-sm scale-105' : ''}`}
        />

        {/* AI Generation Loader Overlay */}
        {loading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-[2px] z-10">
            <Loader2 className="animate-spin text-meka-blue mb-2" size={32} />
            <span className="text-[10px] font-bold text-meka-blue uppercase tracking-widest animate-pulse">Generating</span>
          </div>
        )}
        
        {/* Play Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px] z-20">
          <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 scale-90 group-hover:scale-100">
             <div className="w-14 h-14 rounded-full bg-meka-blue flex items-center justify-center text-black shadow-[0_0_20px_rgba(56,189,248,0.6)]">
               <Play size={28} fill="currentColor" />
             </div>
          </div>
        </div>

        {/* Badges */}
        <div className="absolute top-2 left-2 flex gap-1 z-20">
          {game.isHot && <span className="px-1.5 py-0.5 text-[10px] font-bold bg-red-600 text-white rounded shadow-lg uppercase tracking-wider">Hot</span>}
          {game.isNew && <span className="px-1.5 py-0.5 text-[10px] font-bold bg-meka-yellow text-black rounded shadow-lg uppercase tracking-wider">New</span>}
        </div>
      </div>
      
      <div className="p-3 border-t border-meka-blue/20 bg-[#1a1f2e] text-center">
        <h3 className="font-bold text-white text-sm group-hover:text-meka-blue transition-colors truncate">{game.title}</h3>
        <p className="text-[10px] text-gray-500 uppercase tracking-wider mt-0.5 group-hover:text-gray-400 transition-colors">{game.provider}</p>
      </div>
    </Link>
  );
};