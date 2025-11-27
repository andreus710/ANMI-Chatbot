import React, { useRef, useEffect } from 'react';
import { Message, UserProfile } from '../../types';
import ChatMessage from '../chat/ChatMessage';
import ChatInput from '../chat/ChatInput';
import TypingIndicator from '../chat/TypingIndicator';
import QuickActions from '../chat/QuickActions';
import Logo from '../ui/Logo';

interface ChatScreenProps {
    userProfile: UserProfile;
    messages: Message[];
    onSendMessage: (text: string) => void;
    isLoading: boolean;
}

const ChatScreen: React.FC<ChatScreenProps> = ({ userProfile, messages, onSendMessage, isLoading }) => {
    const chatContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [messages, isLoading]);

    const handleSend = (text: string) => {
        onSendMessage(text);
    };

    return (
        <div className="flex flex-col h-[calc(100vh-64px)] bg-bgLight dark:bg-bgDark relative">
            <div
                ref={chatContainerRef}
                className="flex-1 overflow-y-auto px-4 py-6 pb-24"
                style={{ scrollBehavior: 'smooth' }}
            >
                <div className="max-w-4xl mx-auto">
                    {messages.length === 0 && (
                        <div className="flex flex-col items-center justify-center h-full text-center py-12">
                            <Logo size="xl" className="mb-6 opacity-80" />
                            <h2 className="text-2xl font-bold text-primary mb-2">
                                ¡Hola! Soy ANMI
                            </h2>
                            <p className="text-gray-600 dark:text-gray-400 max-w-md mb-8">
                                Tu asistente de nutrición infantil. ¿En qué puedo ayudarte hoy con la alimentación de tu bebé?
                            </p>
                            <QuickActions onActionClick={handleSend} />
                        </div>
                    )}

                    {messages.map((message) => (
                        <ChatMessage key={message.id} message={message} />
                    ))}

                    {isLoading && (
                        <div className="flex justify-start mb-4">
                            <TypingIndicator />
                        </div>
                    )}
                </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-4 bg-bgLight dark:bg-bgDark">
                <div className="max-w-4xl mx-auto">
                    <ChatInput
                        onSendMessage={handleSend}
                        disabled={isLoading}
                        placeholder={isLoading ? 'ANMI está escribiendo...' : 'Escribe tu pregunta aquí...'}
                    />
                </div>
            </div>
        </div>
    );
};

export default ChatScreen;
