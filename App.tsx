
import React, { useState } from 'react';
import { AppScreen, Message } from './types';
import WelcomeScreen from './components/WelcomeScreen';
import PetListScreen from './components/PetListScreen';
import PetDetailScreen from './components/PetDetailScreen';
import AdoptionFormScreen from './components/AdoptionFormScreen';
import ProfileScreen from './components/ProfileScreen';
import MessagesScreen from './components/MessagesScreen';
import FavoritesScreen from './components/FavoritesScreen';
import SearchScreen from './components/SearchScreen';
import BottomNav from './components/BottomNav';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>(AppScreen.WELCOME);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'Paw-some Team',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC7e8dLdilN7TJsA3aYWl68tzgwzxB9lohLWvtvWKH-U_7d4E_2147fck4XH7YnEF201KG_qmA83r1Bp4O8pawrWxORafvomIaf8bePRk5k8OlAyfs_hfa0wSA4y2_I0h7ncliznTxsX1rEZS8WmCot7n427nRuD9Fa_TpLslQbQF9d2eXPF-3Qnu2pIkaEsBv5svGdG9nhpPsT9t_xZj5B_yct7tD5VI0oc1JJv-sK6Fp9PJoBgcJexuQeorY6VCbXfKVhFM0VZoEc', 
      text: 'Welcome to the app! 🐾 Find your best friend today.',
      time: '2d ago',
      unread: false,
      isSystem: true
    }
  ]);

  const handleAdoptionSubmit = () => {
    // Simulate approval delay slightly or just immediate gratification
    const newMessage: Message = {
      id: Date.now().toString(),
      sender: 'Sarah (Owner)',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAKgysOBulpy4slkp5R6A0PxFrSrjEUr0FjPreFdvxNRXG9UXPlBavRNrnXf7JvFLIorIvcBBSiAPTzCy0oG_6Fvx6ObBWd6JJuuT8aaYRdogfx1s0-BcH5m6UnAN8JDpZXkyATUNGBqi_9bnYUg3ImUR3kYoPMWLdMkLST1R7NWtPey0-7G8KpSs4kYsRIe_kNeKTTNBXznnWdLn8sDWQsZqrA6NrrDlg36xTJmVqlXHk5Zdj5Ytkc8H82vDzxiLCnX9BX3cxzvRcY',
      text: 'OMG! Your application for Buster was APPROVED! 🎉 When can you pick him up?',
      time: 'Just now',
      unread: true
    };
    
    setMessages((prev) => [newMessage, ...prev]);
    setCurrentScreen(AppScreen.MESSAGES);
  };

  const hasUnread = messages.some(m => m.unread);

  const renderScreen = () => {
    switch (currentScreen) {
      case AppScreen.WELCOME:
        return <WelcomeScreen onNavigate={setCurrentScreen} />;
      case AppScreen.HOME:
        return (
          <>
            <PetListScreen onNavigate={setCurrentScreen} />
            <BottomNav activeScreen={AppScreen.HOME} onNavigate={setCurrentScreen} hasUnread={hasUnread} />
          </>
        );
      case AppScreen.DETAILS:
        return <PetDetailScreen onNavigate={setCurrentScreen} />;
      case AppScreen.FORM:
        return <AdoptionFormScreen onNavigate={setCurrentScreen} onSubmit={handleAdoptionSubmit} />;
      case AppScreen.PROFILE:
        return <ProfileScreen onNavigate={setCurrentScreen} />;
      case AppScreen.MESSAGES:
        return <MessagesScreen messages={messages} onNavigate={setCurrentScreen} />;
      case AppScreen.FAVORITES:
        return <FavoritesScreen onNavigate={setCurrentScreen} />;
      case AppScreen.SEARCH:
        return <SearchScreen onNavigate={setCurrentScreen} />;
      default:
        return <WelcomeScreen onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <div className="w-full min-h-screen bg-gray-100">
      {renderScreen()}
    </div>
  );
};

export default App;
