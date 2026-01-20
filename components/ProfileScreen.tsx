
import React from 'react';
import { AppScreen } from '../types';
import BottomNav from './BottomNav';

interface ProfileScreenProps {
  onNavigate: (screen: AppScreen) => void;
  // In a real app we'd pass unread count here
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ onNavigate }) => {
  return (
    <div className="bg-neon-cyan font-spline antialiased overflow-x-hidden min-h-screen pb-28 text-black flex flex-col">
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-5%] left-[-10%] w-80 h-80 bg-neon-lime rounded-full blur-[60px] opacity-40 mix-blend-overlay"></div>
        <div className="absolute top-[40%] right-[-20%] w-96 h-96 bg-pop-pink rounded-full blur-[80px] opacity-30 mix-blend-overlay"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-72 h-72 bg-neon-yellow rounded-full blur-[60px] opacity-40 mix-blend-overlay"></div>
      </div>
      
      <div className="relative z-10 flex flex-col w-full max-w-md mx-auto">
        <header className="flex items-center p-6 justify-between">
          <h2 className="text-black text-4xl font-black leading-tight tracking-tight rotate-[-2deg] drop-shadow-sm filter">My Space</h2>
          <div className="flex items-center gap-3">
            <button className="flex items-center justify-center h-12 w-12 rounded-full bg-white border-2 border-black hover:bg-neon-yellow transition-all shadow-hard-sm group">
              <span className="material-symbols-outlined text-black group-hover:scale-110 transition-transform">edit</span>
            </button>
            <button className="flex items-center justify-center h-12 w-12 rounded-full bg-white border-2 border-black hover:bg-pop-pink transition-all shadow-hard-sm group">
              <span className="material-symbols-outlined text-black group-hover:scale-110 transition-transform">settings</span>
            </button>
          </div>
        </header>

        <section className="relative z-10 flex flex-col items-center px-4 pt-4 pb-8">
          <div className="absolute top-10 right-8 w-10 h-10 bg-electric-orange border-2 border-black rotate-12 rounded-sm shadow-hard animate-pulse"></div>
          <div className="absolute bottom-10 left-6 w-8 h-8 bg-neon-lime border-2 border-black -rotate-12 rounded-full shadow-hard"></div>
          <div className="relative group cursor-pointer">
            <div className="relative w-40 h-40">
              <div className="absolute inset-0 bg-pop-pink border-2 border-black rounded-[30%_70%_70%_30%_/_30%_30%_70%_70%] rotate-6 scale-105 opacity-100 shadow-hard"></div>
              <div className="absolute inset-0 bg-neon-yellow border-2 border-black rounded-[40%_60%_60%_40%_/_60%_30%_70%_40%] -rotate-3 scale-105 shadow-hard-sm"></div>
              <div className="relative w-full h-full overflow-hidden rounded-[35%_65%_60%_40%_/_50%_40%_60%_50%] border-[3px] border-black shadow-none bg-white z-10">
                <img alt="Jessica Day" className="w-full h-full object-cover grayscale-0 hover:grayscale transition-all duration-300" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsAuhLcAOW8QosUeBByFqTvYnuXUevxxR3I9DN5seqwMqjwbJgCfBFrkpjN3hawpRDW_ekHUtURPXx4iA8Ezb-H2zRTW85EjW0jBq-ypo-D4skkTWQoECkP1SSsiX-FylAbZ2CjO1hF2ZE-GuvEoJ8gkonAtZXDVukB30CiX0HIgRXST3l16Y1SsgPxqo1lySMo-vQOX7A7xI8ILj3JMVZ5rZjH86-WuoVTmsAe4No_Q1Uu9b5D17xTJxWRWm5lqt9GgPfDxmvVke6" />
              </div>
              <div className="absolute -bottom-2 -right-2 z-20 bg-neon-lime text-black p-2 rounded-full shadow-hard border-2 border-black rotate-6 hover:rotate-12 transition-transform">
                <span className="material-symbols-outlined text-[20px]">photo_camera</span>
              </div>
            </div>
          </div>
          <div className="mt-8 text-center space-y-2">
            <h1 className="text-black text-4xl font-black tracking-tight drop-shadow-sm filter">Jessica Day</h1>
            <div className="inline-block bg-black px-4 py-1.5 rounded-full transform rotate-1 shadow-hard-sm border border-white">
              <p className="text-neon-yellow text-sm font-black tracking-widest uppercase">★ Super Adopter ★</p>
            </div>
          </div>
        </section>

        <section className="relative z-10 px-4 mb-8">
          <h2 className="text-black text-2xl font-black tracking-tight mb-5 px-2 flex items-center gap-2">
            <span className="material-symbols-outlined text-pop-pink drop-shadow-sm">pets</span>
            My Journey
          </h2>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-6 px-2 snap-x snap-mandatory">
            <div className="flex-none snap-center w-32 flex flex-col items-center gap-3">
              <div className="w-28 h-28 bg-pop-pink rounded-3xl flex items-center justify-center transform transition-transform hover:scale-105 active:scale-95 duration-200 cursor-pointer relative group border-[3px] border-black shadow-hard-lg">
                <div className="absolute inset-2 rounded-2xl border-2 border-black/10"></div>
                <span className="material-symbols-outlined text-white text-5xl drop-shadow-lg group-hover:-rotate-12 transition-transform duration-300">description</span>
                <div className="absolute -top-3 -right-3 bg-neon-lime h-8 w-8 rounded-full border-[3px] border-black flex items-center justify-center shadow-sm">
                  <span className="material-symbols-outlined text-black text-lg font-bold">check</span>
                </div>
              </div>
              <p className="text-black font-black text-sm tracking-wide bg-white px-2 border border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">Application</p>
            </div>
            <div className="flex-none snap-center w-32 flex flex-col items-center gap-3">
              <div className="w-28 h-28 bg-electric-orange rounded-3xl flex items-center justify-center transform transition-transform hover:scale-105 active:scale-95 duration-200 cursor-pointer relative group border-[3px] border-black shadow-hard-lg">
                <div className="absolute inset-2 rounded-2xl border-2 border-black/10"></div>
                <span className="material-symbols-outlined text-white text-5xl drop-shadow-lg group-hover:rotate-12 transition-transform duration-300">home_work</span>
                <div className="absolute -top-3 -right-3 bg-neon-yellow h-8 w-8 rounded-full border-[3px] border-black flex items-center justify-center animate-bounce shadow-sm">
                  <span className="material-symbols-outlined text-black text-lg font-bold">priority_high</span>
                </div>
              </div>
              <p className="text-black font-black text-sm tracking-wide bg-white px-2 border border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">Home Visit</p>
            </div>
            <div className="flex-none snap-center w-32 flex flex-col items-center gap-3">
              <div className="w-28 h-28 bg-white rounded-3xl flex items-center justify-center border-[3px] border-black border-dashed group shadow-none hover:bg-neon-lime transition-colors">
                <span className="material-symbols-outlined text-black/30 group-hover:text-black text-5xl">celebration</span>
              </div>
              <p className="text-black/50 font-black text-sm tracking-wide">Adoption</p>
            </div>
          </div>
        </section>

        <section className="relative z-10 px-4 mb-8">
          <div className="flex justify-between items-end mb-5 px-2">
            <h2 className="text-black text-2xl font-black tracking-tight flex items-center gap-2">
              <span className="material-symbols-outlined text-electric-purple">favorite</span>
              Loved Pets
            </h2>
            <button 
              onClick={() => onNavigate(AppScreen.FAVORITES)}
              className="text-sm font-bold text-pop-pink border-b-2 border-pop-pink hover:text-black hover:border-black transition-colors"
            >
              See all
            </button>
          </div>
          <div className="grid grid-cols-2 gap-5">
            <div 
              onClick={() => onNavigate(AppScreen.DETAILS)}
              className="group relative aspect-[4/5] rounded-xl overflow-hidden cursor-pointer transform hover:-translate-y-1 transition-transform duration-300 shadow-hard"
            >
              <div className="absolute inset-0 border-[6px] border-neon-lime z-10 rounded-xl pointer-events-none"></div>
              <img alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD08D4gx7v-g8ju40ZjhxcKXQBhBnswB7XWtI6yUIbH-7HrZRYGd78fjr11-A3-vX_hBb_VN1QaQoH_7KahTaejRJt76qLLAprQSVeb-PNEP6EWYHtpz8pZvSQdix3CLBCkO3j8UCJ5V1yNLW5ENFRt7Uy4-A2UbkWvmovFBb9CY9039jsc9Hd36yTVh8yZAvK5V4ebthsoJwYhL6ht1HSy05UJgjGEnGdAsVd54y21rpqyhkafMJLlM1ielp9L-VOmXPLJlCDB6Nis" />
              <div className="absolute bottom-0 left-0 right-0 bg-pop-pink p-3 z-20 border-t-[3px] border-black">
                <p className="text-white font-black text-lg leading-tight drop-shadow-md">Barkley</p>
                <p className="text-white font-bold text-xs opacity-90">2 years • 5 miles</p>
              </div>
              <div className="absolute top-3 right-3 z-20 bg-white text-pop-pink rounded-full p-1.5 shadow-hard border-2 border-black">
                <span className="material-symbols-outlined text-[20px]">favorite</span>
              </div>
            </div>
            <div 
              onClick={() => onNavigate(AppScreen.DETAILS)}
              className="group relative aspect-[4/5] rounded-xl overflow-hidden cursor-pointer transform hover:-translate-y-1 transition-transform duration-300 mt-6 shadow-hard"
            >
              <div className="absolute inset-0 border-[6px] border-neon-yellow z-10 rounded-xl pointer-events-none"></div>
              <img alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-g-KOqhuMIzjeFW6-rWSWgqc0jWckdHM0gdZhVGU0EpBHX-f18yVA4xY02ZCCcbhSTVKm3IpGhxq-lziJH_ZO1iWbDQxGmh5lLkm6Ov2Z8F06rYtqo7ler0C2vYC9lqJO44GM6bV1EnjHeEaqQM58-zpAviHKzHqkZMHBab2VIb9jslNZajmRkucdCLJ8W7z2HxEEVfnkeWbjHoeTC33mWMuifHbeTA9WJXfG6G1yzuwBJVv2aX-8QNKr7Jq7uhypikBkNIwV79bZ" />
              <div className="absolute bottom-0 left-0 right-0 bg-electric-purple p-3 z-20 border-t-[3px] border-black">
                <p className="text-white font-black text-lg leading-tight drop-shadow-md">Luna</p>
                <p className="text-white font-bold text-xs opacity-90">8 months • 12 miles</p>
              </div>
              <div className="absolute top-3 right-3 z-20 bg-white text-electric-purple rounded-full p-1.5 shadow-hard border-2 border-black">
                <span className="material-symbols-outlined text-[20px]">favorite</span>
              </div>
            </div>
          </div>
        </section>

        <section className="relative z-10 px-6 mb-8">
          <h2 className="text-black font-black uppercase tracking-widest mb-4 border-b-2 border-black inline-block text-sm pb-1">Account</h2>
          <div className="space-y-4">
            <button className="w-full flex items-center gap-4 bg-white hover:bg-white p-4 rounded-xl border-2 border-black shadow-hard-sm transition-all group hover:translate-x-1 hover:shadow-none">
              <div className="w-10 h-10 flex items-center justify-center rounded-full border-2 border-black bg-neon-yellow text-black transition-colors">
                <span className="material-symbols-outlined">tune</span>
              </div>
              <span className="text-black font-bold text-lg flex-1 text-left">Preferences</span>
              <span className="material-symbols-outlined text-black">chevron_right</span>
            </button>
            <button className="w-full flex items-center gap-4 bg-white hover:bg-white p-4 rounded-xl border-2 border-black shadow-hard-sm transition-all group hover:translate-x-1 hover:shadow-none">
              <div className="w-10 h-10 flex items-center justify-center rounded-full border-2 border-black bg-pop-pink text-white transition-colors">
                <span className="material-symbols-outlined">volunteer_activism</span>
              </div>
              <span className="text-black font-bold text-lg flex-1 text-left">Donations</span>
              <span className="material-symbols-outlined text-black">chevron_right</span>
            </button>
            <button className="w-full flex items-center gap-4 bg-white hover:bg-white p-4 rounded-xl border-2 border-black shadow-hard-sm transition-all group hover:translate-x-1 hover:shadow-none">
              <div className="w-10 h-10 flex items-center justify-center rounded-full border-2 border-black bg-electric-purple text-white transition-colors">
                <span className="material-symbols-outlined">help</span>
              </div>
              <span className="text-black font-bold text-lg flex-1 text-left">Help Center</span>
              <span className="material-symbols-outlined text-black">chevron_right</span>
            </button>
          </div>
        </section>

        <BottomNav activeScreen={AppScreen.PROFILE} onNavigate={onNavigate} />
      </div>
    </div>
  );
};

export default ProfileScreen;
