
import React from 'react';
import { AppScreen } from '../types';

interface BottomNavProps {
  activeScreen: AppScreen;
  onNavigate: (screen: AppScreen) => void;
  hasUnread?: boolean;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeScreen, onNavigate, hasUnread }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-6 pt-2 pointer-events-none">
      <div className="bg-white/95 backdrop-blur-md border-[3px] border-black rounded-full h-16 flex items-center justify-around px-2 shadow-hard max-w-md mx-auto pointer-events-auto">
        <button 
          onClick={() => onNavigate(AppScreen.HOME)}
          className={`flex flex-col items-center justify-center w-12 h-12 rounded-full transition-all ${activeScreen === AppScreen.HOME ? 'text-black bg-neon-yellow border-2 border-black shadow-hard-sm' : 'text-black/40 hover:text-pop-pink hover:bg-pop-pink/10'}`}
        >
          <span className="material-symbols-outlined">home</span>
        </button>
        <button 
          onClick={() => onNavigate(AppScreen.SEARCH)}
          className={`flex flex-col items-center justify-center w-12 h-12 rounded-full transition-all ${activeScreen === AppScreen.SEARCH ? 'text-black bg-electric-orange text-white border-2 border-black shadow-hard-sm' : 'text-black/40 hover:text-electric-orange hover:bg-electric-orange/10'}`}
        >
          <span className="material-symbols-outlined">search</span>
        </button>
        <button 
          onClick={() => onNavigate(AppScreen.PROFILE)}
          className={`relative flex flex-col items-center justify-center w-14 h-14 -mt-8 rounded-full border-[3px] border-black transform transition-transform hover:-translate-y-2 ${activeScreen === AppScreen.PROFILE || activeScreen === AppScreen.FAVORITES ? 'bg-pop-pink text-white shadow-hard' : 'bg-neon-yellow text-black shadow-hard'}`}
        >
          <span className="material-symbols-outlined text-3xl">person</span>
        </button>
        <button 
          onClick={() => onNavigate(AppScreen.MESSAGES)}
          className={`relative flex flex-col items-center justify-center w-12 h-12 rounded-full transition-all ${activeScreen === AppScreen.MESSAGES ? 'text-black bg-electric-purple text-white border-2 border-black shadow-hard-sm' : 'text-black/40 hover:text-electric-purple hover:bg-electric-purple/10'}`}
        >
          {hasUnread && activeScreen !== AppScreen.MESSAGES && (
            <div className="absolute top-2 right-2 w-3 h-3 bg-red-500 rounded-full border-2 border-white animate-pulse"></div>
          )}
          <span className="material-symbols-outlined">chat_bubble</span>
        </button>
        <button className="flex flex-col items-center justify-center w-12 h-12 rounded-full text-black/40 hover:text-neon-lime hover:bg-neon-lime/10 transition-all">
          <span className="material-symbols-outlined">grid_view</span>
        </button>
      </div>
    </nav>
  );
};

export default BottomNav;
