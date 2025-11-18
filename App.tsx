import React, { useState, useEffect } from 'react';
import WelcomeForm from './components/WelcomeForm';
import ChatInterface from './components/ChatInterface';
import { UserProfile, Message } from './types';
import { ANMI_LOGO_SVG, PROJECT_INTRODUCTION_TEXT } from './constants';

const App: React.FC = () => {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [chatHistory, setChatHistory] = useState<Message[]>([]);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const handleStartChat = (profile: UserProfile) => {
    setUserProfile(profile);
    setChatHistory([]); // Reset chat history when starting a new session
  };

  const toggleDarkMode = () => {
    setIsDarkMode(prevMode => !prevMode);
  };

  return (
    <div className="flex-grow flex flex-col items-center justify-center p-4">
      <header className="fixed top-0 left-0 right-0 p-4 bg-bgLight dark:bg-bgDark z-10 shadow-md flex justify-between items-center w-full">
        <div className="flex items-center space-x-2">
          <div dangerouslySetInnerHTML={{ __html: ANMI_LOGO_SVG }} className="w-8 h-8 text-primary" />
          <h1 className="text-xl font-bold text-primary">ANMI</h1>
        </div>
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-primary"
          aria-label="Toggle dark mode"
        >
          {isDarkMode ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h1M4 12H3m15.325 3.325l-.707.707M5.388 5.388l-.707-.707M18.325 8.675l.707-.707M5.388 18.612l-.707.707M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9 9 0 008.354-5.646z" />
            </svg>
          )}
        </button>
      </header>

      <main className="flex-grow flex flex-col w-full max-w-7xl pt-20 pb-4 justify-center items-center">
        {userProfile ? (
          <ChatInterface userProfile={userProfile} chatHistory={chatHistory} setChatHistory={setChatHistory} />
        ) : (
          <div className="flex flex-col md:flex-row gap-8 items-center justify-center p-4 w-full">
            {/* Left Column for Project Description */}
            <div className="w-full md:w-3/5 max-w-3xl text-textDark/80 dark:text-textLight/80 text-lg p-8 bg-bgLight dark:bg-cardDark shadow-lg rounded-lg">
              <div dangerouslySetInnerHTML={{ __html: PROJECT_INTRODUCTION_TEXT }} />
            </div>
            {/* Right Column for Welcome Form */}
            <div className="w-full md:w-2/5 flex justify-center items-center">
              <WelcomeForm onStartChat={handleStartChat} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;