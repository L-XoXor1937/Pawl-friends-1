
import React from 'react';
import { AppScreen } from '../types';

interface PetListScreenProps {
  onNavigate: (screen: AppScreen) => void;
}

const PetListScreen: React.FC<PetListScreenProps> = ({ onNavigate }) => {
  return (
    <div className="bg-electric-orange font-epilogue text-black antialiased overflow-x-hidden min-h-screen flex flex-col">
      <div className="fixed inset-0 pointer-events-none z-0 opacity-5" style={{ backgroundImage: "radial-gradient(#000 2px, transparent 2px)", backgroundSize: "20px 20px" }}></div>
      
      <div className="relative z-10 flex flex-col min-h-screen pb-28 max-w-md mx-auto bg-electric-orange border-x-[5px] border-black box-content shadow-[0_0_50px_rgba(0,0,0,0.5)]">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-electric-orange border-b-[5px] border-black px-4 py-3 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-white text-xs font-black tracking-widest uppercase mb-[-4px] drop-shadow-md">Find Your</span>
            <h1 className="text-white text-4xl font-black italic tracking-tighter drop-shadow-[4px_4px_0px_#000] -rotate-2">DOPAMINE</h1>
          </div>
          <button className="bg-white border-[3px] border-black rounded-lg p-2 shadow-hard active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all flex items-center justify-center">
            <span className="material-symbols-outlined text-black text-[28px]">tune</span>
          </button>
        </header>

        {/* Filters */}
        <div className="sticky top-[76px] z-40 py-4 overflow-x-auto no-scrollbar flex gap-3 px-4 bg-electric-orange/95 backdrop-blur-sm border-b-[3px] border-black/20">
          <button className="shrink-0 bg-white border-[3px] border-black px-4 py-2 rounded-lg shadow-hard rotate-[-2deg] active:scale-95 transition-transform">
            <span className="text-black font-extrabold text-sm uppercase">All Pets</span>
          </button>
          <button className="shrink-0 bg-neon-cyan border-[3px] border-black px-4 py-2 rounded-lg shadow-hard-sm rotate-[1deg] hover:rotate-[-1deg] transition-transform active:scale-95">
            <div className="flex items-center gap-1">
              <span className="material-symbols-outlined text-sm font-bold">pets</span>
              <span className="text-black font-bold text-sm uppercase">Dogs</span>
            </div>
          </button>
          <button className="shrink-0 bg-pop-pink border-[3px] border-black px-4 py-2 rounded-lg shadow-hard-sm rotate-[-1deg] hover:rotate-[1deg] transition-transform active:scale-95">
            <div className="flex items-center gap-1">
              <span className="material-symbols-outlined text-sm font-bold">cruelty_free</span>
              <span className="text-black font-bold text-sm uppercase">Cats</span>
            </div>
          </button>
          <button className="shrink-0 bg-neon-lime border-[3px] border-black px-4 py-2 rounded-lg shadow-hard-sm rotate-[2deg] hover:rotate-[-2deg] transition-transform active:scale-95">
            <div className="flex items-center gap-1">
              <span className="material-symbols-outlined text-sm font-bold">star</span>
              <span className="text-black font-bold text-sm uppercase">Stars</span>
            </div>
          </button>
        </div>

        {/* Feed */}
        <main className="flex flex-col gap-8 p-4">
          
          {/* Main Feature Card - Buster */}
          <div 
            onClick={() => onNavigate(AppScreen.DETAILS)}
            className="group relative bg-white border-[5px] border-black p-3 shadow-hard-lg rounded-[2rem_0.5rem_2rem_0.5rem] rotate-[-1deg] hover:rotate-0 transition-transform duration-300 cursor-pointer"
          >
            <div className="absolute -top-4 -right-2 bg-neon-yellow border-[3px] border-black px-3 py-1 shadow-hard-sm rotate-[5deg] z-20">
              <span className="font-black text-xs uppercase tracking-wider">New Arrival!</span>
            </div>
            <div className="relative rounded-[1.5rem_0.25rem_1.5rem_0.25rem] overflow-hidden border-[3px] border-black aspect-[4/3] bg-gray-200">
              <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuArEI63RNkhHU5x1nOPdu4D0Zj-zYh0rbVGFaZCO9Us97OCNANl7kkObAnHaUY9WKHqH5dg32DYRWmcFxuIOCn53mb2nWZg7ogwW6znWDax6_vUwwLR-mc4pVFDXzTc0VCL7fDQ5dIbFqoawd6boIUv0MkVJmo8-2v0i7IVQQ4E9BC0mWVk04jlIhNyPotMHP7JSUlddhQmvcdqsfu-p_Rwy82aoAkImiOSatP6C3xKjoF4H42OiEP99ekceoFAKHEqZQnXpdw69G2O" alt="Buster" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                <div className="bg-white/90 border-2 border-black p-1 px-2 rounded-md shadow-[2px_2px_0px_0px_#000] text-black flex gap-1 items-center">
                  <span className="material-symbols-outlined text-sm font-bold">location_on</span>
                  <span className="text-xs font-black uppercase">2 miles</span>
                </div>
              </div>
            </div>
            <div className="mt-4 flex justify-between items-end px-1">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h2 className="text-4xl font-black uppercase leading-none tracking-tight text-electric-purple drop-shadow-[1px_1px_0px_rgba(0,0,0,0.2)]">Buster</h2>
                  <span className="material-symbols-outlined text-black font-bold">male</span>
                </div>
                <div className="flex gap-2 text-xs font-bold uppercase">
                  <span className="bg-neon-lime border-2 border-black px-2 py-0.5 rounded shadow-[1px_1px_0px_0px_#000]">2 Yrs</span>
                  <span className="bg-neon-cyan border-2 border-black px-2 py-0.5 rounded shadow-[1px_1px_0px_0px_#000]">Golden Mix</span>
                </div>
              </div>
              <button className="bg-neon-lime text-black border-[3px] border-black p-3 rounded-full shadow-hard active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all hover:bg-green-400">
                <span className="material-symbols-outlined block font-bold text-[28px]">arrow_forward</span>
              </button>
            </div>
          </div>

          {/* Fun Fact Card */}
          <div 
            onClick={() => onNavigate(AppScreen.DETAILS)}
            className="bg-neon-cyan border-[5px] border-black p-4 shadow-hard rounded-sm rotate-[1deg] halftone-pattern relative overflow-hidden cursor-pointer hover:scale-[1.02] transition-transform"
          >
            <div className="absolute -right-10 -top-10 bg-white w-32 h-32 rounded-full opacity-40 blur-xl"></div>
            <div className="relative z-10 flex gap-4 items-center">
              <div className="shrink-0 bg-white border-[3px] border-black w-20 h-20 rounded-full flex items-center justify-center overflow-hidden shadow-hard-sm">
                <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzhrK6yh09f1TpclykWFgmycFa1HhleNINvBk5thmwnRJMWSkGFKg2N-AIyOdOWujh0YJut_og5xG1gZtXrLR9kKQxNlulCwffvd4ALGlGTi-sDTcbwGLBvaHYhOPChFemEIAHpJFGHHzyRJjT8s50KMYDt63Odx3H8A7SGtoRetMMY8nSlctqQR_jN5O0TvH1oZrUZ2kdEZ7aGzuZ1xe3CkRq-dKA92MLAXgEJS2qI7VaqKZM7EnMfh8OVdkQHOlGXYpdanidxJUg" alt="Cat Fact" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-black text-xl italic text-electric-purple bg-white inline-block px-2 border-[3px] border-black shadow-[2px_2px_0px_0px_#000] self-start transform -rotate-2">DID YOU KNOW?</h3>
                <p className="font-bold text-sm leading-tight text-black">Black cats are considered <span className="bg-pop-pink text-white px-1 border border-black inline-block rotate-1">GOOD LUCK</span> in Japan!</p>
              </div>
            </div>
          </div>

          {/* Grid Cards */}
          <div className="grid grid-cols-2 gap-4">
            <div 
              onClick={() => onNavigate(AppScreen.DETAILS)}
              className="bg-white border-[5px] border-black p-2 shadow-hard rounded-[0.5rem_1.5rem_0.5rem_1.5rem] flex flex-col gap-2 hover:rotate-1 transition-transform cursor-pointer"
            >
              <div className="relative border-[3px] border-black rounded-[0.25rem_1rem_0.25rem_1rem] overflow-hidden aspect-square bg-gray-100">
                <div className="absolute top-2 left-2 bg-pop-pink border-2 border-black px-2 py-0.5 z-10 text-[10px] font-black uppercase rotate-[-6deg] shadow-hard-sm text-white">Chill</div>
                <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFyMH82uKga79XC8DBd25RdPtS3dlmCWe5UQw3z_et-YgjiQlzp5vC06xw7LWZdhT8OPQ70eiMQpX_PLdNNM3af_iSvvMs6cOhWYTLPlJFm_8RaBQFiAC2_zBV7va5uLC1YkA3LRESuhyFcLYiBe3KXzr6xGISzKQwvcNek2kc6Dp4qTJwkGaFzIsljW2uTh1EVMPu6bxS2kP6Kp1CuzP1HAhht9WodYy1f6KAfUqcseviDYwB4eMUGp4DRLiwr35oNYDJ2yGkjt7B" alt="Luna" />
              </div>
              <div className="px-1 pb-1">
                <h3 className="text-xl font-black uppercase leading-none text-electric-purple">Luna</h3>
                <p className="text-xs font-bold text-gray-500 uppercase mt-1">Siamese • 4mo</p>
              </div>
              <button className="w-full bg-neon-yellow border-[3px] border-black py-1.5 font-black text-xs uppercase hover:bg-yellow-300 transition-colors shadow-[2px_2px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none">
                View
              </button>
            </div>
            
            <div 
              onClick={() => onNavigate(AppScreen.DETAILS)}
              className="bg-white border-[5px] border-black p-2 shadow-hard rounded-[1.5rem_0.5rem_1.5rem_0.5rem] flex flex-col gap-2 hover:-rotate-1 transition-transform mt-6 cursor-pointer"
            >
              <div className="relative border-[3px] border-black rounded-[1rem_0.25rem_1rem_0.25rem] overflow-hidden aspect-square bg-gray-100">
                <div className="absolute top-2 right-2 bg-neon-lime border-2 border-black px-2 py-0.5 z-10 text-[10px] font-black uppercase rotate-[6deg] shadow-hard-sm">Goofball</div>
                <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9MKHHStzKAHseHmGKFdvPew_xFizrhflwKMrwe-Wtm42-c9kPrgxqekqkAFLcg_5vFZHs8A6VEDAjYjeOq36M4hp2gJuGt-A7ZsRLnuxgYy7sr0OT-EjMU_RLym-yywFnqaUAs-jtlP47yZ4d63Mi8wd1zV083lIlAc-gdPhogV8DVxR0ONF-w51fH_LLmkSpSUcyVQFf7eWDilf-61Rzjz9EXxvtokbAa2p1kCTANlx5NxO4RQcGiZR6k1ODijc2mpmKpgiveHss" alt="Sparky" />
              </div>
              <div className="px-1 pb-1">
                <h3 className="text-xl font-black uppercase leading-none text-electric-purple">Sparky</h3>
                <p className="text-xs font-bold text-gray-500 uppercase mt-1">Pug • 3 Yrs</p>
              </div>
              <button className="w-full bg-neon-yellow border-[3px] border-black py-1.5 font-black text-xs uppercase hover:bg-yellow-300 transition-colors shadow-[2px_2px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none">
                View
              </button>
            </div>
          </div>
          
          {/* Bonded Pair Card */}
          <div 
            onClick={() => onNavigate(AppScreen.DETAILS)}
            className="relative bg-white border-[5px] border-black p-3 shadow-hard rounded-xl rotate-[1deg] hover:rotate-0 transition-transform duration-300 mt-2 cursor-pointer"
          >
            <div className="flex gap-3">
              <div className="w-1/3 border-[3px] border-black rounded bg-gray-200 overflow-hidden">
                <img className="w-full h-full object-cover aspect-[3/4]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuEl8F_P-eJQrKhnhSlXbCqYagTnIPf-ZuIOmWzWRVfD7wRYNuCdE55sFVAjjqIYA6ZaT-25FX5bCV-QGyjTw3gpX2ZxfVH6dHlNZz2FSufuSt3NSnHkYsGOqDjJ1po4RsvuABIhHYS8yo2_lJdEd8VVSCkhUo3ZpyttXrKarng8yeLeiXMdGz1JVV3u4NF30QUFiDKvqfrKcfR6XnNCWmh-7oK2Wv8l5IQLdMSekaDaaa3PG-S1mK5OfeSThUfxp0nUp4h-suaFlt" alt="Chip & Dale" />
              </div>
              <div className="w-2/3 flex flex-col justify-between">
                <div>
                  <div className="bg-neon-yellow border-2 border-black inline-block px-2 py-0.5 text-[10px] font-black uppercase mb-1 shadow-[2px_2px_0px_0px_#000] rotate-[-2deg]">Bonded Pair</div>
                  <h2 className="text-2xl font-black uppercase leading-none mt-2 text-electric-purple">Chip & Dale</h2>
                  <p className="text-xs font-bold mt-2 leading-snug">These brothers must be adopted together.</p>
                </div>
                <div className="flex justify-end mt-2">
                  <button className="bg-pop-pink text-white border-[3px] border-black px-4 py-2 rounded text-sm font-black shadow-[3px_3px_0px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none uppercase rotate-[-2deg] hover:rotate-0 transition-all">
                    Meet Them
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default PetListScreen;
