import React, { useState, useEffect, useCallback } from 'react';
import { UserProfile, ChatSession, Message } from './types';
import { v4 as uuidv4 } from 'uuid';
import { generateChatResponse } from './services/geminiService';

// Screens
import LoadingScreen from './components/screens/LoadingScreen';
import WelcomeScreen from './components/screens/WelcomeScreen';
import ChatScreen from './components/screens/ChatScreen';
import AboutScreen from './components/pages/AboutScreen';
import CreditsScreen from './components/pages/CreditsScreen';
import PrivacyScreen from './components/pages/PrivacyScreen';

// Layout
import Header from './components/layout/Header';
import SideMenu from './components/layout/SideMenu';
import Footer from './components/layout/Footer';

// Modals
import TermsModal from './components/modals/TermsModal';

type AppScreen = 'loading' | 'welcome' | 'terms' | 'chat' | 'about' | 'credits' | 'privacy';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('loading');
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // Theme state
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  // Chat State
  const [chatSessions, setChatSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [isLoadingResponse, setIsLoadingResponse] = useState(false);

  // Load chat history from localStorage
  useEffect(() => {
    const savedSessions = localStorage.getItem('anmi_chat_sessions');
    if (savedSessions) {
      try {
        const parsedSessions = JSON.parse(savedSessions);
        setChatSessions(parsedSessions);
      } catch (e) {
        console.error('Failed to parse chat sessions', e);
      }
    }
  }, []);

  // Save chat history to localStorage
  useEffect(() => {
    localStorage.setItem('anmi_chat_sessions', JSON.stringify(chatSessions));
  }, [chatSessions]);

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

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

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
    // Create a new session if none exists
    if (!currentSessionId) {
      const newSessionId = uuidv4();
      const newSession: ChatSession = {
        id: newSessionId,
        date: new Date().toISOString(),
        preview: 'Nueva conversación',
        messages: []
      };
      setChatSessions(prev => [newSession, ...prev]);
      setCurrentSessionId(newSessionId);
    }
    setCurrentScreen('chat');
  };

  // Handle new conversation
  const handleNewConversation = () => {
    setUserProfile(null);
    setCurrentSessionId(null);
    setCurrentScreen('welcome');
  };

  // Handle sending a message
  const handleSendMessage = useCallback(async (text: string) => {
    if (!currentSessionId || text.trim() === '') return;

    const newUserMessage: Message = {
      id: uuidv4(),
      role: 'user',
      content: text,
      timestamp: new Date(),
    };

    // Update state with user message
    setChatSessions(prev => prev.map(session => {
      if (session.id === currentSessionId) {
        return {
          ...session,
          messages: [...session.messages, newUserMessage],
          preview: session.messages.length === 0 ? text.substring(0, 30) + (text.length > 30 ? '...' : '') : session.preview
        };
      }
      return session;
    }));

    setIsLoadingResponse(true);

    try {
      // Pasa edad y alergias del usuario al servicio
      const botResponseText = await generateChatResponse(
        text,
        userProfile?.edadMeses,
        userProfile?.alergias
      );
      const newBotMessage: Message = {
        id: uuidv4(),
        role: 'assistant',
        content: botResponseText,
        timestamp: new Date(),
      };

      setChatSessions(prev => prev.map(session => {
        if (session.id === currentSessionId) {
          return {
            ...session,
            messages: [...session.messages, newBotMessage]
          };
        }
        return session;
      }));
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: Message = {
        id: uuidv4(),
        role: 'assistant',
        content: 'Lo siento, hubo un problema al obtener la respuesta. Por favor, inténtalo de nuevo.',
        timestamp: new Date(),
      };
      setChatSessions(prev => prev.map(session => {
        if (session.id === currentSessionId) {
          return {
            ...session,
            messages: [...session.messages, errorMessage]
          };
        }
        return session;
      }));
    } finally {
      setIsLoadingResponse(false);
    }
  }, [currentSessionId, userProfile]);

  // Handle topic selection from menu
  const handleTopicSelect = (query: string) => {
    setIsMenuOpen(false);
    handleSendMessage(query);
  };

  // Handle session selection from menu
  const handleSelectSession = (sessionId: string) => {
    setCurrentSessionId(sessionId);
    if (!userProfile) {
      setUserProfile({ edadMeses: 0, alergias: 'No especificado' });
    }
    setCurrentScreen('chat');
    setIsMenuOpen(false);
  };

  // Navigation Handlers
  const handleAboutClick = () => {
    setCurrentScreen('about');
    setIsMenuOpen(false);
  };

  const handleCreditsClick = () => {
    setCurrentScreen('credits');
    setIsMenuOpen(false);
  };

  const handlePrivacyClick = () => {
    setCurrentScreen('privacy');
    setIsMenuOpen(false);
  };

  const handleScreenClose = () => {
    setCurrentScreen(userProfile ? 'chat' : 'welcome');
  };

  // Get current messages
  const currentMessages = chatSessions.find(s => s.id === currentSessionId)?.messages || [];

  // Render different screens
  const renderScreen = () => {
    switch (currentScreen) {
      case 'loading':
        return <LoadingScreen onLoadingComplete={handleLoadingComplete} />;

      case 'welcome':
        return (
          <div className="h-[100dvh] flex flex-col overflow-hidden bg-gradient-to-br from-bgLight to-white dark:from-bgDark dark:to-gray-900">
            {/* The WelcomeScreen now is flex-1, filling remaining space and centering content */}
            <WelcomeScreen onStartChat={handleStartChat} />
            {/* Footer remains at the bottom naturally via flex column layout */}
            <Footer 
                onAboutClick={handleAboutClick} 
                onCreditsClick={handleCreditsClick}
                onPrivacyClick={handlePrivacyClick}
            />
          </div>
        );

      case 'terms':
        return (
          <div className="h-[100dvh] flex flex-col overflow-hidden relative">
            <div className="flex-1 overflow-hidden flex flex-col">
              <WelcomeScreen onStartChat={handleStartChat} />
            </div>
            <TermsModal isOpen={true} onAccept={handleTermsAccept} />
          </div>
        );

      case 'chat':
        return userProfile ? (
          <div className="h-[100dvh] flex flex-col overflow-hidden">
            <Header
              onMenuClick={() => setIsMenuOpen(true)}
              isDarkMode={isDarkMode}
              onToggleTheme={toggleTheme}
            />
            <div className="flex-1 overflow-hidden relative flex flex-col min-h-0">
              <ChatScreen
                userProfile={userProfile}
                messages={currentMessages}
                onSendMessage={handleSendMessage}
                isLoading={isLoadingResponse}
              />
            </div>
          </div>
        ) : null;

      case 'about':
        return (
          <div className="h-[100dvh] flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto">
              <AboutScreen onClose={handleScreenClose} />
            </div>
          </div>
        );

      case 'credits':
        return (
          <div className="h-[100dvh] flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto">
              <CreditsScreen onClose={handleScreenClose} />
            </div>
          </div>
        );

      case 'privacy':
        return (
          <div className="h-[100dvh] flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto">
              <PrivacyScreen onClose={handleScreenClose} />
            </div>
          </div>
        );

      default:
        return <LoadingScreen onLoadingComplete={handleLoadingComplete} />;
    }
  };

  return (
    <>
      {renderScreen()}

      {/* Side Menu - Available in chat, about, credits and privacy screens */}
      {(currentScreen === 'chat' || currentScreen === 'about' || currentScreen === 'credits' || currentScreen === 'privacy') && (
        <SideMenu
          isOpen={isMenuOpen}
          onClose={() => setIsMenuOpen(false)}
          onNewConversation={handleNewConversation}
          onTopicSelect={handleTopicSelect}
          chatSessions={chatSessions}
          onSelectSession={handleSelectSession}
          onPrivacyClick={handlePrivacyClick}
        />
      )}
    </>
  );
};

export default App;