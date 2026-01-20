import React, { useState } from 'react';
import { AppScreen } from '../types';

interface PetDetailScreenProps {
  onNavigate: (screen: AppScreen) => void;
}

const PetDetailScreen: React.FC<PetDetailScreenProps> = ({ onNavigate }) => {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div className="font-spline antialiased overflow-x-hidden bg-white text-black min-h-screen">
      <div className="relative min-h-screen w-full flex flex-col bg-neon-yellow">
        {/* Background Elements */}
        <div className="absolute top-20 -left-10 text-neon-cyan opacity-100 text-9xl font-black select-none pointer-events-none rotate-12 z-0 drop-shadow-[4px_4px_0px_#000]" style={{ WebkitTextStroke: '3px black' }}>★</div>
        <div className="absolute top-60 -right-8 text-neon-lime opacity-100 text-9xl font-black select-none pointer-events-none -rotate-12 z-0 drop-shadow-[4px_4px_0px_#000]" style={{ WebkitTextStroke: '3px black' }}>♥</div>

        {/* Header */}
        <header className="relative z-20 flex items-center justify-between p-6">
          <button onClick={() => onNavigate(AppScreen.HOME)} className="group flex items-center justify-center w-12 h-12 bg-white border-4 border-black rounded-full shadow-hard active:translate-y-1 active:shadow-none transition-all">
            <span className="material-symbols-outlined text-black font-black">arrow_back</span>
          </button>
          <button className="group flex items-center justify-center w-12 h-12 bg-white border-4 border-black rounded-full shadow-hard active:translate-y-1 active:shadow-none transition-all">
            <span className="material-symbols-outlined text-black font-black">ios_share</span>
          </button>
        </header>

        <main className="relative z-10 flex flex-col px-4 pb-36 max-w-md mx-auto w-full">
          {/* Main Image */}
          <div className="relative mx-auto mt-2 mb-8 group perspective-1000">
            <div className="relative z-10 w-72 h-72 sm:w-80 sm:h-80 bg-white rounded-[2rem] p-4 border-[4px] border-black shadow-hard-xl rotate-[-3deg] transition-transform duration-300 hover:rotate-0 hover:scale-105">
              <div className="w-full h-full rounded-xl overflow-hidden bg-gray-200 shadow-inner">
                <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCx1teB_GPC1tK1FLB1DBLQR9JoCD3J4mni2ADKuB2wPADvC2yXK1DPU-2smYsx7Lp3Plf3fs5tQAj10XsA2q9FLbqDPq88TqI55VCfSpmggRGzTkWMg134X_2hls-uLR2Gk9uOhsxiJMcR1AeznQN5Hq7wykOrB3Yd68wKTlLPDx987rpojq22bKTDHR83cDKw_26JUFXTNoHCaHy4b3vtLVaapjpneRYSMQRdusJIzMiNnUqflNVmdG_3d14VfIU2JjyH_05Dx5XG')" }}></div>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 z-20 bg-neon-cyan text-black font-black text-sm px-6 py-3 border-4 border-black shadow-hard rounded-full rotate-6 animate-pulse uppercase tracking-wide">
              New Arrival!
            </div>
          </div>

          {/* Title */}
          <div className="text-center mb-8 relative">
            <h1 className="font-titan text-7xl leading-none tracking-normal text-white mb-4 transform -rotate-2 drop-shadow-[5px_5px_0_rgba(0,0,0,1)] stroke-text">
              BUSTER
            </h1>
            <p className="text-lg font-bold text-black bg-white inline-block px-6 py-2 rounded-full border-4 border-black shadow-hard transform rotate-1">
              Golden Retriever Mix
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-3 mb-8 px-2">
            <div className="bg-white border-4 border-black rounded-xl p-3 flex flex-col items-center justify-center shadow-hard transform -rotate-2 hover:rotate-0 transition-transform duration-200">
              <span className="text-xs font-black uppercase tracking-wider text-gray-500 mb-1">Age</span>
              <span className="text-2xl font-black text-pop-pink">4 Mos</span>
            </div>
            <div className="bg-white border-4 border-black rounded-xl p-3 flex flex-col items-center justify-center shadow-hard transform rotate-2 hover:rotate-0 transition-transform duration-200 z-10">
              <span className="text-xs font-black uppercase tracking-wider text-gray-500 mb-1">Sex</span>
              <span className="text-2xl font-black text-blue-600">Male</span>
            </div>
            <div className="bg-white border-4 border-black rounded-xl p-3 flex flex-col items-center justify-center shadow-hard transform -rotate-1 hover:rotate-0 transition-transform duration-200">
              <span className="text-xs font-black uppercase tracking-wider text-gray-500 mb-1">Weight</span>
              <span className="text-2xl font-black text-electric-orange">12 lbs</span>
            </div>
          </div>

          {/* Vibe Check */}
          <div className="mb-8">
            <h3 className="text-xl font-black text-black mb-4 px-2 flex items-center gap-2 drop-shadow-sm bg-white/80 w-fit rounded p-1 border-2 border-black">
              <span className="material-symbols-outlined text-pop-pink animate-pulse">bolt</span>
              VIBE CHECK
            </h3>
            <div className="flex gap-4 overflow-x-auto no-scrollbar px-2 py-4">
              <button 
                onClick={() => onNavigate(AppScreen.HOME)}
                className="flex-shrink-0 px-6 py-3 rounded-full border-4 border-black bg-gradient-to-b from-[#00FFFF] to-[#00CED1] shadow-[2px_4px_0px_rgba(0,0,0,1)] text-base font-black text-black flex items-center gap-2 transform transition hover:-translate-y-2 active:translate-y-0 active:shadow-none"
              >
                <span className="material-symbols-outlined text-[20px]">sports_baseball</span>
                Playful
                <div className="w-3 h-1.5 bg-white/60 rounded-full absolute top-2 left-5"></div>
              </button>
              <button 
                onClick={() => onNavigate(AppScreen.HOME)}
                className="flex-shrink-0 px-6 py-3 rounded-full border-4 border-black bg-gradient-to-b from-[#FFFF00] to-[#FFD700] shadow-[2px_4px_0px_rgba(0,0,0,1)] text-base font-black text-black flex items-center gap-2 transform transition hover:-translate-y-2 active:translate-y-0 active:shadow-none"
              >
                <span className="material-symbols-outlined text-[20px]">favorite</span>
                Cuddly
                <div className="w-3 h-1.5 bg-white/60 rounded-full absolute top-2 left-5"></div>
              </button>
              <button 
                onClick={() => onNavigate(AppScreen.HOME)}
                className="flex-shrink-0 px-6 py-3 rounded-full border-4 border-black bg-gradient-to-b from-[#FF5F1F] to-[#FF4500] shadow-[2px_4px_0px_rgba(0,0,0,1)] text-base font-black text-black flex items-center gap-2 transform transition hover:-translate-y-2 active:translate-y-0 active:shadow-none"
              >
                <span className="material-symbols-outlined text-[20px]">restaurant</span>
                Foodie
                <div className="w-3 h-1.5 bg-white/60 rounded-full absolute top-2 left-5"></div>
              </button>
            </div>
          </div>

          {/* Description Card */}
          <div className="relative mt-2">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-40 h-10 bg-neon-yellow rotate-1 shadow-md z-20 border-l-2 border-r-2 border-white/40 opacity-90"></div>
            <div className="bg-white rounded-2xl border-4 border-black p-6 shadow-hard-lg relative z-10">
              <h3 className="font-black text-2xl mb-3 text-black">About Buster</h3>
              <p className="text-black font-bold text-lg leading-snug">
                Buster is a bundle of joy who loves belly rubs and chasing tennis balls! He's currently learning to sit and stay.
              </p>
              <div className="mt-6 flex items-center justify-between pt-4 border-t-4 border-dashed border-gray-300">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden border-2 border-black">
                    <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKgysOBulpy4slkp5R6A0PxFrSrjEUr0FjPreFdvxNRXG9UXPlBavRNrnXf7JvFLIorIvcBBSiAPTzCy0oG_6Fvx6ObBWd6JJuuT8aaYRdogfx1s0-BcH5m6UnAN8JDpZXkyATUNGBqi_9bnYUg3ImUR3kYoPMWLdMkLST1R7NWtPey0-7G8KpSs4kYsRIe_kNeKTTNBXznnWdLn8sDWQsZqrA6NrrDlg36xTJmVqlXHk5Zdj5Ytkc8H82vDzxiLCnX9BX3cxzvRcY" alt="Sarah" />
                  </div>
                  <span className="text-sm font-black text-gray-600 uppercase">Posted by Sarah</span>
                </div>
                <span className="text-xs font-black bg-neon-lime text-black px-3 py-1.5 rounded-lg border-2 border-black shadow-sm transform -rotate-2">VACCINATED</span>
              </div>
            </div>
            <div className="absolute -bottom-8 -right-4 text-8xl text-black opacity-10 pointer-events-none rotate-12 z-0 font-epilogue">
              ✦
            </div>
          </div>
        </main>

        {/* Footer Actions */}
        <div className="fixed bottom-0 left-0 w-full p-4 z-50 pointer-events-none flex justify-center items-end h-40 bg-gradient-to-t from-white via-white/80 to-transparent">
          <div className="w-full max-w-md flex items-center gap-4 pointer-events-auto pb-6">
            <button 
              onClick={() => setIsLiked(!isLiked)}
              className="w-20 h-20 flex-shrink-0 bg-white rounded-2xl border-4 border-black shadow-hard flex items-center justify-center active:translate-y-1 active:shadow-none transition-all group"
            >
              <span className={`material-symbols-outlined text-4xl transition-colors duration-300 ${isLiked ? 'text-red-500 scale-110' : 'text-gray-300 group-hover:text-red-300'}`}>
                favorite
              </span>
            </button>
            <button 
              onClick={() => onNavigate(AppScreen.FORM)}
              className="flex-1 h-20 bg-pop-pink text-white text-2xl font-black tracking-wide rounded-2xl border-4 border-black shadow-[inset_0_4px_8px_rgba(255,255,255,0.7),inset_0_-4px_8px_rgba(0,0,0,0.2),0_6px_0_#990055] active:shadow-inner active:translate-y-[4px] transition-all flex items-center justify-center gap-3 overflow-hidden relative"
            >
              <div className="absolute top-0 w-full h-2/5 bg-gradient-to-b from-white/40 to-transparent"></div>
              <span>ADOPT ME!</span>
              <span className="material-symbols-outlined text-3xl animate-bounce font-black">pets</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PetDetailScreen;
