import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Message, UserProfile } from '../types';
import { generateChatResponse } from '../services/geminiService';
import { ANMI_LOGO_SVG } from '../constants';
import { v4 as uuidv4 } from 'uuid'; // For unique message IDs

interface ChatInterfaceProps {
  userProfile: UserProfile;
  chatHistory: Message[];
  setChatHistory: React.Dispatch<React.SetStateAction<Message[]>>;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ userProfile, chatHistory, setChatHistory }) => {
  const [messageInput, setMessageInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to the bottom of the chat when new messages arrive
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [chatHistory]);

  const sendMessage = useCallback(async (text: string) => {
    if (text.trim() === '') return;

    const newUserMessage: Message = {
      id: uuidv4(),
      sender: 'user',
      text: text,
      timestamp: new Date(),
    };

    setChatHistory((prevHistory) => [...prevHistory, newUserMessage]);
    setMessageInput('');
    setIsLoading(true);

    try {
      const botResponseText = await generateChatResponse(text);
      const newBotMessage: Message = {
        id: uuidv4(),
        sender: 'bot',
        text: botResponseText,
        timestamp: new Date(),
      };
      setChatHistory((prevHistory) => [...prevHistory, newBotMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: Message = {
        id: uuidv4(),
        sender: 'bot',
        text: 'Lo siento, hubo un problema al obtener la respuesta. Por favor, inténtalo de nuevo.',
        timestamp: new Date(),
      };
      setChatHistory((prevHistory) => [...prevHistory, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [setChatHistory]); // Dependency on setChatHistory is stable

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' && !isLoading) {
      sendMessage(messageInput);
    }
  };

  return (
    <div className="flex flex-col flex-grow bg-cardDark rounded-lg shadow-xl overflow-hidden relative max-h-[calc(100vh-120px)] sm:max-h-[calc(100vh-100px)]">
      {/* User Profile Info - Optional, for context display */}
      <div className="p-4 bg-gray-800 dark:bg-gray-700 text-textLight border-b border-gray-600 flex flex-wrap gap-2 items-center justify-between">
        <span className="text-sm font-semibold">Bebé: {userProfile.edadMeses} meses</span>
        <span className="text-sm font-semibold">Alergias: {userProfile.alergias}</span>
        <p className="text-xs text-gray-400 ml-auto hidden sm:block">
          ANMI está aquí para ayudarte con la nutrición de tu bebé (6-12 meses).
        </p>
      </div>

      {/* Chat Messages Area */}
      <div ref={chatContainerRef} className="flex-grow p-4 overflow-y-auto custom-scrollbar">
        {chatHistory.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-gray-400 text-center">
            <div dangerouslySetInnerHTML={{ __html: ANMI_LOGO_SVG }} className="w-16 h-16 mb-4 text-primary opacity-70" />
            <p className="text-lg mb-2">¡Hola! Soy ANMI, tu asistente de nutrición.</p>
            <p className="text-sm">¿En qué puedo ayudarte hoy con la alimentación de tu bebé?</p>
          </div>
        )}
        {chatHistory.map((message) => (
          <div
            key={message.id}
            className={`flex mb-4 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[75%] px-4 py-2 rounded-lg shadow-md ${
                message.sender === 'user'
                  ? 'bg-primary text-white rounded-br-none'
                  : 'bg-gray-700 text-textLight rounded-bl-none'
              }`}
            >
              {message.sender === 'bot' ? (
                 <p className="text-sm break-words" dangerouslySetInnerHTML={{ __html: message.text }}></p>
              ) : (
                 <p className="text-sm break-words">{message.text}</p>
              )}
              <span className="block text-right text-xs text-gray-300 mt-1">
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start mb-4">
            <div className="max-w-[75%] px-4 py-2 rounded-lg bg-gray-700 text-textLight rounded-bl-none shadow-md">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-75"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-150"></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Message Input Area */}
      <div className="sticky bottom-0 bg-cardDark p-4 border-t border-gray-600 flex-shrink-0">
        <div className="flex space-x-2">
          <input
            type="text"
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={isLoading ? 'ANMI está escribiendo...' : 'Escribe tu mensaje...'}
            disabled={isLoading}
            className="flex-grow px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-textLight placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-70 disabled:cursor-not-allowed"
          />
          <button
            onClick={() => sendMessage(messageInput)}
            disabled={isLoading || messageInput.trim() === ''}
            className="px-4 py-2 bg-primary text-white rounded-lg flex items-center justify-center hover:bg-secondary disabled:bg-gray-500 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
          >
            {isLoading ? (
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
                />
              </svg>
            )}
            <span className="ml-2 hidden sm:block">Enviar</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;