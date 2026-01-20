import React from 'react';
import { AppScreen } from '../types';

interface WelcomeScreenProps {
  onNavigate: (screen: AppScreen) => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onNavigate }) => {
  return (
    <div className="bg-neon-yellow font-fredoka min-h-screen flex flex-col items-center justify-between overflow-hidden relative select-none">
      <div className="absolute inset-0 bg-dots opacity-30 pointer-events-none z-0"></div>
      
      {/* Abstract Shapes */}
      <div className="absolute top-10 -left-6 w-32 h-32 bg-neon-magenta rounded-full border-[5px] border-black z-0 shadow-hard animate-pulse" style={{ animationDuration: '3s' }}></div>
      <div className="absolute top-24 -right-12 w-40 h-40 bg-neon-cyan rotate-12 border-[5px] border-black z-0 shadow-hard transform skew-x-12"></div>
      <div className="absolute bottom-1/3 left-4 w-16 h-16 bg-white border-[5px] border-black rounded-full flex items-center justify-center z-0 shadow-hard">
        <div className="w-6 h-6 bg-neon-magenta rounded-full border-2 border-black"></div>
      </div>
      <div className="absolute bottom-24 right-6 w-12 h-12 bg-neon-cyan rotate-45 border-[4px] border-black z-0"></div>
      
      <svg className="absolute top-40 right-12 w-24 h-24 z-0 opacity-100" fill="none" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <path className="drop-shadow-[3px_3px_0px_rgba(0,0,0,1)]" d="M10 10 L 30 40 L 50 10 L 70 40 L 90 10" stroke="#FF00FF" strokeLinecap="round" strokeLinejoin="round" strokeWidth="8"></path>
        <path d="M10 50 L 30 80 L 50 50 L 70 80 L 90 50" stroke="#000000" strokeLinecap="round" strokeLinejoin="round" strokeWidth="8"></path>
      </svg>

      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-md px-6 z-10 relative mt-8">
        <div className="relative w-full aspect-square flex items-center justify-center mb-4">
          <div className="relative w-72 h-72">
            <div className="absolute -inset-3 bg-white rounded-[3rem] border-[6px] border-black shadow-hard rotate-2"></div>
            <div 
              className="w-full h-full relative rounded-[2.5rem] overflow-hidden border-[6px] border-black bg-white transform -rotate-2 hover:rotate-0 transition-transform duration-300 z-10"
              style={{ 
                backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC7e8dLdilN7TJsA3aYWl68tzgwzxB9lohLWvtvWKH-U_7d4E_2147fck4XH7YnEF201KG_qmA83r1Bp4O8pawrWxORafvomIaf8bePRk5k8OlAyfs_hfa0wSA4y2_I0h7ncliznTxsX1rEZS8WmCot7n427nRuD9Fa_TpLslQbQF9d2eXPF-3Qnu2pIkaEsBv5svGdG9nhpPsT9t_xZj5B_yct7tD5VI0oc1JJv-sK6Fp9PJoBgcJexuQeorY6VCbXfKVhFM0VZoEc')",
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-black/10 to-transparent pointer-events-none"></div>
            </div>
            <div className="absolute -top-6 -right-8 bg-neon-magenta text-white font-black text-xl px-5 py-2 rounded-full border-[4px] border-black rotate-12 shadow-hard-sm z-20 font-titan">
              WOOF!
            </div>
          </div>
        </div>

        <div className="text-center space-y-4 mb-4 z-20">
          <h1 className="font-titan text-6xl leading-[0.85] tracking-tight stroke-text transform -rotate-2">
            PAW-SOME<br /><span className="text-neon-cyan">FRIENDS</span>
          </h1>
          <div className="bg-white border-[3px] border-black p-3 rounded-xl shadow-hard max-w-[260px] mx-auto transform rotate-1">
            <p className="text-black font-bold text-lg leading-tight">
              Find your new best buddy in a snap!
            </p>
          </div>
        </div>
      </div>

      <div className="w-full max-w-md px-6 pb-10 z-20 relative">
        <button 
          onClick={() => onNavigate(AppScreen.HOME)}
          className="group relative w-full h-20 rounded-full transition-all duration-150 active:translate-y-2 active:shadow-none shadow-[0px_8px_0px_0px_#550080,0px_10px_0px_0px_#000000] border-[4px] border-black bg-gradient-to-b from-[#D566FF] to-[#AA00FF] overflow-hidden"
        >
          <div className="absolute top-1 left-4 right-4 h-1/2 bg-white/30 rounded-full blur-[2px]"></div>
          <div className="relative flex items-center justify-center gap-3 z-10 h-full">
            <span className="text-white text-3xl font-titan tracking-wide uppercase drop-shadow-[0_2px_0_rgba(0,0,0,0.3)]">
              LETS GO!
            </span>
            <span className="material-symbols-outlined text-4xl text-white drop-shadow-md">pets</span>
          </div>
          <div className="absolute bottom-0 left-0 w-full h-1/3 bg-black/10"></div>
        </button>
        <div className="mt-6 flex justify-center">
          <button className="text-black font-extrabold text-base border-b-4 border-black/20 hover:border-black transition-colors pb-0.5">
            Already have an account? Log in
          </button>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;
