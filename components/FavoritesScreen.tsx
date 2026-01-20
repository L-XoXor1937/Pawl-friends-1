
import React from 'react';
import { AppScreen } from '../types';
import BottomNav from './BottomNav';

interface FavoritesScreenProps {
  onNavigate: (screen: AppScreen) => void;
}

const FavoritesScreen: React.FC<FavoritesScreenProps> = ({ onNavigate }) => {
  const favorites = [
    {
      id: '1',
      name: 'Barkley',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD08D4gx7v-g8ju40ZjhxcKXQBhBnswB7XWtI6yUIbH-7HrZRYGd78fjr11-A3-vX_hBb_VN1QaQoH_7KahTaejRJt76qLLAprQSVeb-PNEP6EWYHtpz8pZvSQdix3CLBCkO3j8UCJ5V1yNLW5ENFRt7Uy4-A2UbkWvmovFBb9CY9039jsc9Hd36yTVh8yZAvK5V4ebthsoJwYhL6ht1HSy05UJgjGEnGdAsVd54y21rpqyhkafMJLlM1ielp9L-VOmXPLJlCDB6Nis',
      tags: ['Energetic', 'Playful'],
      age: '2 yrs'
    },
    {
      id: '2',
      name: 'Luna',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-g-KOqhuMIzjeFW6-rWSWgqc0jWckdHM0gdZhVGU0EpBHX-f18yVA4xY02ZCCcbhSTVKm3IpGhxq-lziJH_ZO1iWbDQxGmh5lLkm6Ov2Z8F06rYtqo7ler0C2vYC9lqJO44GM6bV1EnjHeEaqQM58-zpAviHKzHqkZMHBab2VIb9jslNZajmRkucdCLJ8W7z2HxEEVfnkeWbjHoeTC33mWMuifHbeTA9WJXfG6G1yzuwBJVv2aX-8QNKr7Jq7uhypikBkNIwV79bZ',
      tags: ['Chill', 'Cuddly'],
      age: '8 mos'
    },
    {
      id: '3',
      name: 'Buster',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCx1teB_GPC1tK1FLB1DBLQR9JoCD3J4mni2ADKuB2wPADvC2yXK1DPU-2smYsx7Lp3Plf3fs5tQAj10XsA2q9FLbqDPq88TqI55VCfSpmggRGzTkWMg134X_2hls-uLR2Gk9uOhsxiJMcR1AeznQN5Hq7wykOrB3Yd68wKTlLPDx987rpojq22bKTDHR83cDKw_26JUFXTNoHCaHy4b3vtLVaapjpneRYSMQRdusJIzMiNnUqflNVmdG_3d14VfIU2JjyH_05Dx5XG',
      tags: ['Golden', 'Good Boy'],
      age: '4 mos'
    },
    {
      id: '4',
      name: 'Sparky',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA9MKHHStzKAHseHmGKFdvPew_xFizrhflwKMrwe-Wtm42-c9kPrgxqekqkAFLcg_5vFZHs8A6VEDAjYjeOq36M4hp2gJuGt-A7ZsRLnuxgYy7sr0OT-EjMU_RLym-yywFnqaUAs-jtlP47yZ4d63Mi8wd1zV083lIlAc-gdPhogV8DVxR0ONF-w51fH_LLmkSpSUcyVQFf7eWDilf-61Rzjz9EXxvtokbAa2p1kCTANlx5NxO4RQcGiZR6k1ODijc2mpmKpgiveHss',
      tags: ['Goofball'],
      age: '3 yrs'
    }
  ];

  return (
    <div className="bg-pop-pink font-epilogue antialiased overflow-x-hidden min-h-screen flex flex-col">
      <div className="fixed inset-0 pointer-events-none z-0" style={{ backgroundImage: "radial-gradient(#FFF 2px, transparent 2px)", backgroundSize: "20px 20px", opacity: 0.2 }}></div>

      <div className="relative z-10 flex flex-col w-full max-w-md mx-auto min-h-screen pb-28">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-pop-pink/95 backdrop-blur-sm border-b-[5px] border-black p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <button 
              onClick={() => onNavigate(AppScreen.PROFILE)}
              className="w-10 h-10 bg-white border-[3px] border-black rounded-lg flex items-center justify-center shadow-hard-sm active:translate-y-1 active:shadow-none transition-all"
            >
              <span className="material-symbols-outlined font-black">arrow_back</span>
            </button>
            <h2 className="text-4xl font-black leading-none tracking-tighter text-white drop-shadow-[3px_3px_0px_#000] stroke-text">LOVED</h2>
          </div>
          <div className="w-12 h-12 bg-neon-yellow border-4 border-black rounded-full flex items-center justify-center shadow-hard animate-pulse">
            <span className="material-symbols-outlined text-black font-black">favorite</span>
          </div>
        </header>

        {/* Content */}
        <main className="p-4 grid grid-cols-2 gap-4">
          {favorites.map((pet, index) => (
            <div 
              key={pet.id}
              onClick={() => onNavigate(AppScreen.DETAILS)}
              className={`bg-white border-[4px] border-black p-2 rounded-xl shadow-hard flex flex-col gap-2 cursor-pointer transition-transform hover:-translate-y-1 ${index % 2 === 0 ? 'rotate-[-2deg]' : 'rotate-[2deg]'} hover:rotate-0`}
            >
              <div className="relative border-[3px] border-black rounded-lg overflow-hidden aspect-square bg-gray-100">
                <img src={pet.image} alt={pet.name} className="w-full h-full object-cover" />
                <button className="absolute top-2 right-2 bg-pop-pink border-2 border-black p-1.5 rounded-full text-white shadow-hard-sm hover:scale-110 transition-transform z-10">
                   <span className="material-symbols-outlined text-lg font-black block">close</span>
                </button>
              </div>
              <div className="px-1 pb-2 flex flex-col gap-1">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-black uppercase leading-none">{pet.name}</h3>
                  <span className="text-xs font-bold bg-neon-lime px-1.5 border border-black rounded shadow-[1px_1px_0px_black]">{pet.age}</span>
                </div>
                <div className="flex flex-wrap gap-1 mt-1">
                  {pet.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold uppercase bg-neon-cyan border border-black px-1.5 py-0.5 rounded-full">{tag}</span>
                  ))}
                </div>
                <button className="mt-2 w-full bg-black text-white py-2 font-black uppercase text-xs rounded border-2 border-transparent hover:bg-white hover:text-black hover:border-black transition-colors shadow-none hover:shadow-hard-sm">
                  Adopt Me
                </button>
              </div>
            </div>
          ))}

          {/* Add more placeholder */}
          <div 
            onClick={() => onNavigate(AppScreen.HOME)}
            className="bg-neon-yellow border-[4px] border-black border-dashed p-4 rounded-xl flex flex-col items-center justify-center gap-2 cursor-pointer opacity-70 hover:opacity-100 hover:scale-105 transition-all min-h-[200px]"
          >
            <div className="w-16 h-16 rounded-full border-[3px] border-black flex items-center justify-center bg-white">
               <span className="material-symbols-outlined text-4xl">add</span>
            </div>
            <span className="font-black text-center uppercase leading-tight">Find More<br/>Friends</span>
          </div>
        </main>
      </div>

      <BottomNav activeScreen={AppScreen.PROFILE} onNavigate={onNavigate} />
    </div>
  );
};

export default FavoritesScreen;
