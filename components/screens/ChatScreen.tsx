import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Message, UserProfile } from '../../types';
import { generateChatResponse } from '../../services/geminiService';
import ChatMessage from '../chat/ChatMessage';
import ChatInput from '../chat/ChatInput';
import TypingIndicator from '../chat/TypingIndicator';
import QuickActions from '../chat/QuickActions';
import Logo from '../ui/Logo';
import { v4 as uuidv4 } from 'uuid';

interface ChatScreenProps {
    userProfile: UserProfile;
}

const ChatScreen: React.FC<ChatScreenProps> = ({ userProfile }) => {
    const [chatHistory, setChatHistory] = useState<Message[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const chatContainerRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom when new messages arrive
    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [chatHistory, isLoading]);

    const sendMessage = useCallback(async (text: string) => {
        if (text.trim() === '') return;

        const newUserMessage: Message = {
            id: uuidv4(),
            role: 'user',
            content: text,
            timestamp: new Date(),
        };

        setChatHistory((prevHistory) => [...prevHistory, newUserMessage]);
        setIsLoading(true);

        try {
            const botResponseText = await generateChatResponse(text);
            const newBotMessage: Message = {
                id: uuidv4(),
                role: 'assistant',
                content: botResponseText,
                timestamp: new Date(),
            };
            setChatHistory((prevHistory) => [...prevHistory, newBotMessage]);
        } catch (error) {
            console.error('Error sending message:', error);
            const errorMessage: Message = {
                id: uuidv4(),
                role: 'assistant',
                content: 'Lo siento, hubo un problema al obtener la respuesta. Por favor, inténtalo de nuevo.',
                timestamp: new Date(),
            };
            setChatHistory((prevHistory) => [...prevHistory, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    }, []);

    return (
        <div className="flex flex-col h-screen bg-bgLight dark:bg-bgDark">
            {/* User Profile Info Bar - Sticky Top */}
            <div className="bg-white dark:bg-cardDark border-b border-gray-200 dark:border-gray-700 px-4 py-3 shadow-sm">
                <div className="max-w-4xl mx-auto flex items-center justify-between text-sm">
                    <span className="font-medium text-textDark dark:text-textLight">
                        👶 Bebé: {userProfile.edadMeses} meses
                    </span>
                    <span className="text-textLight dark:text-gray-400">
                        🔔 Alergias: {userProfile.alergias}
                    </span>
                </div>
            </div>

            {/* Chat Messages Area */}
            <div
                ref={chatContainerRef}
                className="flex-1 overflow-y-auto px-4 py-6"
                style={{ scrollBehavior: 'smooth' }}
            >
                <div className="max-w-4xl mx-auto">
                    {chatHistory.length === 0 && (
                        <div className="flex flex-col items-center justify-center h-full text-center py-12">
                            <Logo size="xl" className="mb-6 opacity-80" />
                            <h2 className="text-2xl font-bold text-primary mb-2">
                                ¡Hola! Soy ANMI
                            </h2>
                            <p className="text-textLight dark:text-gray-400 max-w-md">
                                Tu asistente de nutrición infantil. ¿En qué puedo ayudarte hoy con la alimentación de tu bebé?
                            </p>
                        </div>
                    )}

                    {chatHistory.map((message) => (
                        <ChatMessage key={message.id} message={message} />
                    ))}

                    {isLoading && (
                        <div className="flex justify-start mb-4">
                            <TypingIndicator />
                        </div>
                    )}
                </div>
            </div>

            {/* Disclaimer */}
            <div className="bg-amber-50 dark:bg-amber-900/20 border-t border-amber-200 dark:border-amber-800 px-4 py-2">
                <p className="text-xs text-center text-amber-800 dark:text-amber-300 max-w-4xl mx-auto">
                    <strong>Importante:</strong> ANMI es una herramienta educativa y no reemplaza la consulta con un profesional de salud.
                </p>
            </div>

            {/* Quick Actions */}
            {chatHistory.length === 0 && <QuickActions onActionClick={sendMessage} />}

            {/* Chat Input - Fixed Bottom */}
            <ChatInput
                onSendMessage={sendMessage}
                disabled={isLoading}
                placeholder={isLoading ? 'ANMI está escribiendo...' : 'Escribe tu pregunta aquí...'}
            />
        </div>
    );
};

export default ChatScreen;
