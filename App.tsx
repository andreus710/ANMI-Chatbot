import React, { useState, useEffect } from 'react';
import { UserProfile } from './types';

// Screens
import LoadingScreen from './components/screens/LoadingScreen';
import WelcomeScreen from './components/screens/WelcomeScreen';
import ChatScreen from './components/screens/ChatScreen';
import AboutScreen from './components/pages/AboutScreen';

// Layout
import Header from './components/layout/Header';
import SideMenu from './components/layout/SideMenu';
import Footer from './components/layout/Footer';

// Modals
import TermsModal from './components/modals/TermsModal';

type AppScreen = 'loading' | 'welcome' | 'terms' | 'chat' | 'about';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('loading');
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  // Dark mode effect
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  // Handle loading complete
  const handleLoadingComplete = () => {
    setCurrentScreen('welcome');
  };

  // Handle start chat from welcome screen
  const handleStartChat = (profile: UserProfile) => {
    setUserProfile(profile);
    setCurrentScreen('terms');
  };

  // Handle terms acceptance
  const handleTermsAccept = () => {
    setCurrentScreen('chat');
  };

  // Handle new conversation
  const handleNewConversation = () => {
    setUserProfile(null);
    setCurrentScreen('welcome');
  };

  // Handle topic selection from menu
  const handleTopicSelect = (query: string) => {
    // This would send the query to the chat
    // For now, we'll just close the menu
    setIsMenuOpen(false);
    // TODO: Add logic to send pre-filled query to chat
  };

  // Handle about screen
  const handleAboutClick = () => {
    setCurrentScreen('about');
    setIsMenuOpen(false);
  };

  const handleAboutClose = () => {
    setCurrentScreen(userProfile ? 'chat' : 'welcome');
  };

  // Render different screens
  const renderScreen = () => {
    switch (currentScreen) {
      case 'loading':
        return <LoadingScreen onLoadingComplete={handleLoadingComplete} />;

      case 'welcome':
        return (
          <div className="min-h-screen flex flex-col">
            <WelcomeScreen onStartChat={handleStartChat} />
            <Footer onAboutClick={handleAboutClick} />
          </div>
        );

      case 'terms':
        return (
          <>
            <WelcomeScreen onStartChat={handleStartChat} />
            <TermsModal isOpen={true} onAccept={handleTermsAccept} />
          </>
        );

      case 'chat':
        return userProfile ? (
          <div className="min-h-screen flex flex-col">
            <Header onMenuClick={() => setIsMenuOpen(true)} />
            <ChatScreen userProfile={userProfile} />
          </div>
        ) : null;

      case 'about':
        return <AboutScreen onClose={handleAboutClose} />;

      default:
        return <LoadingScreen onLoadingComplete={handleLoadingComplete} />;
    }
  };

  return (
    <>
      {renderScreen()}

      {/* Side Menu - Available in chat and about screens */}
      {(currentScreen === 'chat' || currentScreen === 'about') && (
        <SideMenu
          isOpen={isMenuOpen}
          onClose={() => setIsMenuOpen(false)}
          onNewConversation={handleNewConversation}
          onTopicSelect={handleTopicSelect}
        />
      )}
    </>
  );
};

export default App;