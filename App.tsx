import React, { useState, useEffect, useCallback } from 'react';
import { UserProfile, ChatSession, Message } from './types';
import { v4 as uuidv4 } from 'uuid';
import { generateChatResponse } from './services/geminiService';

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
      const botResponseText = await generateChatResponse(text);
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
  }, [currentSessionId]);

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

  // Handle about screen
  const handleAboutClick = () => {
    setCurrentScreen('about');
    setIsMenuOpen(false);
  };

  const handleAboutClose = () => {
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
            <div className="flex-1 overflow-hidden relative flex flex-col">
              <ChatScreen
                userProfile={userProfile}
                messages={currentMessages}
                onSendMessage={handleSendMessage}
                isLoading={isLoadingResponse}
              />
            </div>
            {/* Footer added to chat screen as requested */}
            <Footer onAboutClick={handleAboutClick} />
          </div>
        ) : null;

      case 'about':
        return (
          <div className="min-h-screen flex flex-col">
            <AboutScreen onClose={handleAboutClose} />
            <Footer onAboutClick={handleAboutClick} />
          </div>
        );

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
          chatSessions={chatSessions}
          onSelectSession={handleSelectSession}
        />
      )}
    </>
  );
};

export default App;