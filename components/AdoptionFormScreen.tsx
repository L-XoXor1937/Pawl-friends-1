import React, { useState } from 'react';
import { AppScreen } from '../types';

interface AdoptionFormScreenProps {
  onNavigate: (screen: AppScreen) => void;
  onSubmit: () => void;
}

const AdoptionFormScreen: React.FC<AdoptionFormScreenProps> = ({ onNavigate, onSubmit }) => {
    const [sliderValue, setSliderValue] = useState(50);

  return (
    <div className="font-spline antialiased selection:bg-black selection:text-white bg-neon-lime dark:bg-black min-h-screen text-black dark:text-white transition-colors duration-300">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto bg-neon-lime dark:bg-black">
        {/* Header */}
        <header className="sticky top-0 z-20 px-6 pt-6 pb-2 bg-neon-lime dark:bg-black">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => onNavigate(AppScreen.DETAILS)}
              className="group flex items-center justify-center w-14 h-14 bg-white dark:bg-black rounded-2xl shadow-hard border-4 border-black active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all"
            >
              <span className="material-symbols-outlined text-black dark:text-white text-[32px] font-black">arrow_back</span>
            </button>
            <div className="bg-white dark:bg-black px-6 py-3 rounded-full border-4 border-black shadow-hard transform -rotate-1">
              <h1 className="text-black dark:text-white text-xl font-black tracking-tighter uppercase">Adoption App</h1>
            </div>
            <div className="w-14 h-14"></div> 
          </div>
        </header>

        <main className="flex-1 flex flex-col px-6 pt-6 pb-36 gap-8 w-full">
          {/* Section 1 */}
          <section className="flex flex-col gap-5">
            <h2 className="text-black dark:text-white text-4xl font-black tracking-tighter px-1 drop-shadow-sm italic">
              THE BASICS
            </h2>
            <div className="flex flex-col gap-6">
              <div className="relative group">
                <label className="font-extrabold tracking-wide transform -rotate-1 inline-block uppercase text-black dark:text-white mb-2 text-xl">
                  What do we call you?
                </label>
                <div className="relative transition-transform duration-200">
                  <input className="w-full bg-white dark:bg-gray-900 text-black dark:text-white text-xl font-bold placeholder:text-black/30 dark:placeholder:text-white/30 h-16 px-6 rounded-xl border-4 border-black focus:border-electric-purple focus:ring-0 shadow-hard focus:shadow-none focus:translate-x-[4px] focus:translate-y-[4px] outline-none transition-all" placeholder="e.g. Sarah Smith" type="text" />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-black/40 dark:text-white/40">
                    <span className="material-symbols-outlined text-[32px]">edit_note</span>
                  </div>
                </div>
              </div>
              <div className="relative group">
                <label className="font-extrabold tracking-wide transform -rotate-1 inline-block uppercase text-black dark:text-white mb-2 text-xl">
                  Where can we reach you?
                </label>
                <div className="relative transition-transform duration-200">
                  <input className="w-full bg-white dark:bg-gray-900 text-black dark:text-white text-xl font-bold placeholder:text-black/30 dark:placeholder:text-white/30 h-16 px-6 rounded-xl border-4 border-black focus:border-electric-purple focus:ring-0 shadow-hard focus:shadow-none focus:translate-x-[4px] focus:translate-y-[4px] outline-none transition-all" placeholder="Phone or Email" type="email" />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-black/40 dark:text-white/40">
                    <span className="material-symbols-outlined text-[32px]">alternate_email</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 2 */}
          <section className="flex flex-col gap-5">
            <h2 className="text-black dark:text-white text-4xl font-black tracking-tighter px-1 drop-shadow-sm italic">
              YOUR HOME
            </h2>
            <div className="relative">
              <label className="font-extrabold tracking-wide transform -rotate-1 inline-block uppercase text-black dark:text-white mb-3 text-xl">
                Where will I live?
              </label>
              <div className="grid grid-cols-3 gap-4">
                <label className="cursor-pointer group relative">
                  <input defaultChecked className="peer sr-only" name="home_type" type="radio" />
                  <div className="flex flex-col items-center gap-3 bg-white dark:bg-gray-900 p-2 pt-4 pb-4 rounded-2xl border-4 border-black peer-checked:bg-white peer-checked:border-electric-purple shadow-hard peer-checked:shadow-none peer-checked:translate-x-[4px] peer-checked:translate-y-[4px] transition-all h-full relative overflow-visible">
                    <div className="w-16 h-16 bg-center bg-contain bg-no-repeat transition-transform group-hover:scale-110 duration-300 z-10 filter contrast-125 saturate-150 drop-shadow-md" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD0Lum_RJmbzw8yfdpSFxaXNtTiwSz7v6l2CMDk1t_Uuw78Ylv563RYS2wAunKZHVSWtM5lmXtlyyZQN3ekUWQRGNEnnqdKdXQ4SdWn7YpKUlC_HEgKBZ8uMneh10IompGJIUytrAhZfaKtflRnGXq1sO9GN8P99cg3YnLFRGVUpKHLF6tS64fIvccyj85cu7e3HiApN7aGVx0mc5efjt3ik31Q2Lg_kYcAqLcAl0DxH8_YfzTyhPGUmR63lwvHxF2snkKpwDz3Ptu6')" }}></div>
                    <span className="text-black dark:text-white font-black text-sm text-center leading-tight uppercase tracking-wide">House</span>
                    <div className="absolute -top-3 -right-3 w-8 h-8 bg-electric-purple border-2 border-black rounded-full text-white flex items-center justify-center scale-0 peer-checked:scale-100 transition-transform duration-200 z-20 shadow-[2px_2px_0px_black]">
                      <span className="material-symbols-outlined text-[20px] font-bold">check</span>
                    </div>
                  </div>
                </label>
                <label className="cursor-pointer group relative">
                  <input className="peer sr-only" name="home_type" type="radio" />
                  <div className="flex flex-col items-center gap-3 bg-white dark:bg-gray-900 p-2 pt-4 pb-4 rounded-2xl border-4 border-black peer-checked:bg-white peer-checked:border-electric-purple shadow-hard peer-checked:shadow-none peer-checked:translate-x-[4px] peer-checked:translate-y-[4px] transition-all h-full relative overflow-visible">
                    <div className="w-16 h-16 bg-center bg-contain bg-no-repeat transition-transform group-hover:scale-110 duration-300 z-10 filter contrast-125 saturate-150 drop-shadow-md" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAkGvjZ2rbx-k7RYx_ckWcT4qEg8F9Yfo7Mm_3M7wBbxmzEB7TqT5kf478eP-hbpeKIaemV-g9mmtnLrp1cFg3nFdEpULEE44C12fXJ7-dPgfs5nWjmbFCj2gZo6YK9_o_ctfUE9AOeoPvKtqIoY0myj0IcKxgsVNChMUm1gyyqouoJvklatWscatHuDI7ZCuHn1_GaR7niA4QkLxAiT632-MHQtOkkkbQCcSv7WXJDczmIOLujm6SA8evhMkBSjS-hugf6AhaINJ8G')" }}></div>
                    <span className="text-black dark:text-white font-black text-sm text-center leading-tight uppercase tracking-wide">Apt.</span>
                    <div className="absolute -top-3 -right-3 w-8 h-8 bg-electric-purple border-2 border-black rounded-full text-white flex items-center justify-center scale-0 peer-checked:scale-100 transition-transform duration-200 z-20 shadow-[2px_2px_0px_black]">
                      <span className="material-symbols-outlined text-[20px] font-bold">check</span>
                    </div>
                  </div>
                </label>
                <label className="cursor-pointer group relative">
                  <input className="peer sr-only" name="home_type" type="radio" />
                  <div className="flex flex-col items-center gap-3 bg-white dark:bg-gray-900 p-2 pt-4 pb-4 rounded-2xl border-4 border-black peer-checked:bg-white peer-checked:border-electric-purple shadow-hard peer-checked:shadow-none peer-checked:translate-x-[4px] peer-checked:translate-y-[4px] transition-all h-full relative overflow-visible">
                    <div className="w-16 h-16 bg-center bg-contain bg-no-repeat transition-transform group-hover:scale-110 duration-300 z-10 filter contrast-125 saturate-150 drop-shadow-md" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDebe_SoMr1tlETNekL2c_X_JE-1zbzHUT3_I61-BXsjnkGCw09egNxVl4mPfvBAvxZj3mAEyIDtdLtSVrXpvpfdHuXdieISgn6UwNqFhpZqFReFG1YYX5DxSrCCZKkWHRUvuA3cBxczeEd3Nl-0xJGJJM03VWnTosHG3cbgB2AmZ49qre8YEffb76iny2WdcesH59cP-yImeZAT4S0GSPRgJ8MT1SMrDuiGvuUaRoSWPoLY1JliqrE3TnxMup_tYV222hPZliPAJE0')" }}></div>
                    <span className="text-black dark:text-white font-black text-sm text-center leading-tight uppercase tracking-wide">Farm</span>
                    <div className="absolute -top-3 -right-3 w-8 h-8 bg-electric-purple border-2 border-black rounded-full text-white flex items-center justify-center scale-0 peer-checked:scale-100 transition-transform duration-200 z-20 shadow-[2px_2px_0px_black]">
                      <span className="material-symbols-outlined text-[20px] font-bold">check</span>
                    </div>
                  </div>
                </label>
              </div>
            </div>
          </section>

          {/* Section 3 */}
          <section className="flex flex-col gap-6">
            <h2 className="text-black dark:text-white text-4xl font-black tracking-tighter px-1 drop-shadow-sm italic">
              LIFESTYLE
            </h2>
            <div className="flex items-center justify-between bg-white dark:bg-gray-900 p-5 rounded-2xl border-4 border-black shadow-hard">
              <div className="flex flex-col">
                <span className="text-black dark:text-white text-xl font-black uppercase">Other pets?</span>
                <span className="text-black/60 dark:text-white/60 text-sm font-bold">Do you have fur friends?</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input className="sr-only peer" type="checkbox" />
                <div className="w-16 h-9 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-[26px] peer-checked:after:border-black after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-black after:border-2 after:rounded-full after:h-7 after:w-7 after:transition-all after:shadow-sm peer-checked:bg-electric-purple border-4 border-black"></div>
              </label>
            </div>
            <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border-4 border-black shadow-hard flex flex-col gap-6">
              <div className="flex justify-between items-center">
                <label className="font-extrabold tracking-wide transform -rotate-1 inline-block uppercase text-black dark:text-white text-xl">
                  Activity Level
                </label>
                <span className="text-electric-purple font-black text-xs bg-purple-100 dark:bg-purple-900/40 px-3 py-1.5 rounded-lg border-2 border-black transform rotate-2">BALANCED</span>
              </div>
              <div className="w-full pt-2 pb-1 px-1">
                <input 
                    className="w-full h-3 bg-gray-100 rounded-lg appearance-none cursor-pointer dark:bg-gray-700" 
                    max="100" 
                    min="1" 
                    type="range" 
                    value={sliderValue}
                    onChange={(e) => setSliderValue(Number(e.target.value))}
                />
              </div>
              <div className="flex justify-between text-xs font-black text-black/50 dark:text-white/50 uppercase tracking-widest">
                <div className="flex flex-col items-center gap-1">
                  <span className="material-symbols-outlined text-3xl text-black">weekend</span>
                  <span className="text-center">Couch<br />Potato</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <span className="material-symbols-outlined text-3xl text-black">sprint</span>
                  <span className="text-center">Pro<br />Athlete</span>
                </div>
              </div>
            </div>
          </section>
        </main>

        <div className="fixed bottom-0 left-0 w-full px-6 pb-6 pt-16 bg-gradient-to-t from-neon-lime via-neon-lime to-transparent dark:from-black dark:via-black z-30 pointer-events-none flex justify-center">
          <div className="pointer-events-auto w-full max-w-md">
            <button 
              onClick={onSubmit}
              className="w-full relative group active:top-[4px] transition-all duration-100 ease-in-out"
            >
              <div className="absolute inset-0 bg-[#520085] rounded-2xl translate-y-[12px] group-active:translate-y-[4px] transition-all border-4 border-black"></div>
              <div className="relative bg-electric-purple hover:bg-[#B026FF] text-white h-20 rounded-2xl flex items-center justify-center gap-3 transition-colors border-4 border-black shadow-[inset_0_4px_4px_rgba(255,255,255,0.2)]">
                <span className="text-3xl font-black tracking-wide uppercase drop-shadow-md" style={{ WebkitTextStroke: '1px black' }}>Send Love</span>
                <span className="material-symbols-outlined animate-bounce text-4xl drop-shadow-md" style={{ WebkitTextStroke: '1px black' }}>favorite</span>
              </div>
            </button>
            <div className="text-center mt-8">
              <a onClick={() => onNavigate(AppScreen.HOME)} className="text-black dark:text-white font-black text-sm uppercase tracking-wider hover:underline decoration-4 underline-offset-4 decoration-electric-purple cursor-pointer">Cancel Application</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdoptionFormScreen;
