
import React, { useState } from 'react';
import { AppScreen } from '../types';
import BottomNav from './BottomNav';

interface SearchScreenProps {
  onNavigate: (screen: AppScreen) => void;
}

const SearchScreen: React.FC<SearchScreenProps> = ({ onNavigate }) => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="bg-neon-yellow font-epilogue antialiased overflow-x-hidden min-h-screen flex flex-col text-black">
       {/* Background pattern */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-20" style={{ backgroundImage: "linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000), linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000)", backgroundSize: "20px 20px", backgroundPosition: "0 0, 10px 10px" }}></div>

      <div className="relative z-10 flex flex-col w-full max-w-md mx-auto min-h-screen pb-28">
        <header className="p-6 pb-2">
            <h1 className="text-6xl font-black italic tracking-tighter stroke-text text-white drop-shadow-[4px_4px_0px_#000] -rotate-2 mb-6">
                SEARCH
            </h1>
            <div className="relative">
                <input 
                    type="text" 
                    placeholder="Search for a friend..." 
                    className="w-full h-16 bg-white border-[4px] border-black rounded-xl px-12 text-xl font-bold placeholder:text-black/30 shadow-hard focus:outline-none focus:translate-x-[4px] focus:translate-y-[4px] focus:shadow-none transition-all"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-3xl text-black">search</span>
            </div>
        </header>

        <main className="flex-1 p-6 flex flex-col gap-8">
            {/* Categories */}
            <section>
                <h2 className="font-black text-2xl uppercase mb-4 flex items-center gap-2">
                    <span className="bg-black text-white px-2 py-0.5 transform -rotate-1 text-sm">Browse</span>
                    Categories
                </h2>
                <div className="flex flex-wrap gap-3">
                    {['Dogs', 'Cats', 'Bunnies', 'Birds', 'Scales'].map((cat, i) => (
                        <button key={cat} className={`border-[3px] border-black px-4 py-2 rounded-lg font-black uppercase shadow-hard-sm hover:translate-y-1 hover:shadow-none transition-all bg-white text-black`}>
                            {cat}
                        </button>
                    ))}
                </div>
            </section>

             {/* Recent Searches */}
             <section className="bg-white border-[4px] border-black p-5 rounded-xl shadow-hard rotate-1">
                <h2 className="font-black text-xl uppercase mb-4 border-b-2 border-black pb-2 text-black">Recent Searches</h2>
                <ul className="space-y-3">
                    {['Golden Retriever', 'Siamese Kitten', 'Senior Dogs', 'Pug'].map(term => (
                        <li key={term} className="flex justify-between items-center font-bold text-lg group cursor-pointer hover:text-electric-purple transition-colors text-black">
                            <span>{term}</span>
                            <span className="material-symbols-outlined text-black/30 group-hover:text-black">arrow_outward</span>
                        </li>
                    ))}
                </ul>
            </section>

            {/* Trending */}
             <section>
                <h2 className="font-black text-2xl uppercase mb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined text-electric-orange">local_fire_department</span>
                    Trending
                </h2>
                <div className="grid grid-cols-2 gap-4">
                     <div className="bg-neon-cyan border-[3px] border-black p-3 rounded-lg shadow-hard flex items-center gap-2 cursor-pointer hover:scale-105 transition-transform text-black">
                        <span className="text-2xl">🦮</span>
                        <span className="font-black">Service</span>
                     </div>
                     <div className="bg-pop-pink border-[3px] border-black p-3 rounded-lg shadow-hard flex items-center gap-2 cursor-pointer hover:scale-105 transition-transform text-black">
                        <span className="text-2xl">🏡</span>
                        <span className="font-black">Small Apt</span>
                     </div>
                </div>
            </section>
        </main>
      </div>

      <BottomNav activeScreen={AppScreen.SEARCH} onNavigate={onNavigate} />
    </div>
  );
};
export default SearchScreen;
