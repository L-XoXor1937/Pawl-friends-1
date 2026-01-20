import React from 'react';
import { AppScreen, Message } from '../types';
import BottomNav from './BottomNav';

interface MessagesScreenProps {
  messages: Message[];
  onNavigate: (screen: AppScreen) => void;
}

const MessagesScreen: React.FC<MessagesScreenProps> = ({ messages, onNavigate }) => {
  return (
    <div className="bg-white font-spline antialiased overflow-x-hidden min-h-screen pb-28 text-black flex flex-col">
      <div className="fixed inset-0 pointer-events-none z-0 opacity-10" style={{ backgroundImage: "radial-gradient(#000 2px, transparent 2px)", backgroundSize: "30px 30px" }}></div>
      
      {/* Decorative bg blobs */}
      <div className="fixed top-[-100px] right-[-100px] w-96 h-96 bg-neon-cyan rounded-full blur-[80px] opacity-20 pointer-events-none"></div>
      <div className="fixed bottom-[100px] left-[-100px] w-80 h-80 bg-pop-pink rounded-full blur-[80px] opacity-20 pointer-events-none"></div>

      <div className="relative z-10 flex flex-col w-full max-w-md mx-auto min-h-screen">
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-sm border-b-[5px] border-black p-6 flex items-center justify-between">
          <div>
            <span className="text-xs font-black tracking-widest uppercase mb-1 block text-gray-500">Inbox</span>
            <h2 className="text-4xl font-black leading-none tracking-tighter drop-shadow-sm filter">MESSAGES</h2>
          </div>
          <div className="w-12 h-12 bg-neon-yellow border-4 border-black rounded-full flex items-center justify-center shadow-hard">
            <span className="material-symbols-outlined text-black font-black">mark_email_unread</span>
          </div>
        </header>

        <main className="flex-1 p-4 flex flex-col gap-4">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center mt-20 opacity-60">
              <span className="material-symbols-outlined text-6xl mb-4">move_to_inbox</span>
              <p className="font-bold text-xl">No messages yet...</p>
            </div>
          ) : (
            messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`relative group bg-white border-[4px] border-black p-4 rounded-xl shadow-hard transition-transform hover:-translate-y-1 hover:shadow-hard-lg cursor-pointer ${msg.unread ? 'bg-white' : 'bg-gray-50'}`}
              >
                {msg.unread && (
                  <div className="absolute -top-3 -right-3 bg-pop-pink text-white text-[10px] font-black uppercase px-2 py-1 border-2 border-black shadow-sm rotate-6 z-20">
                    New!
                  </div>
                )}
                <div className="flex gap-4 items-start">
                  <div className={`relative w-14 h-14 rounded-full border-[3px] border-black overflow-hidden flex-shrink-0 ${msg.isSystem ? 'bg-neon-lime' : 'bg-gray-200'}`}>
                    <img src={msg.avatar} alt={msg.sender} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-black text-lg truncate pr-2">{msg.sender}</h3>
                      <span className="text-xs font-bold text-gray-500 whitespace-nowrap bg-gray-100 px-1.5 py-0.5 rounded border border-black">{msg.time}</span>
                    </div>
                    <p className={`text-sm leading-snug ${msg.unread ? 'font-bold text-black' : 'font-medium text-gray-600'} line-clamp-2`}>
                      {msg.text}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </main>

        <BottomNav activeScreen={AppScreen.MESSAGES} onNavigate={onNavigate} hasUnread={messages.some(m => m.unread)} />
      </div>
    </div>
  );
};

export default MessagesScreen;
