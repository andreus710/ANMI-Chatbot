import React from 'react';
import { Message } from '../../types';
import Logo from '../ui/Logo';

interface ChatMessageProps {
    message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
    const isUser = message.role === 'user';

    return (
        <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4 animate-fade-in-up`}>
            {/* Bot avatar */}
            {!isUser && (
                <div className="mr-2 flex-shrink-0">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                        <Logo size="sm" className="rounded-full" />
                    </div>
                </div>
            )}

            {/* Message bubble */}
            <div
                className={`max-w-[85%] md:max-w-[70%] px-4 py-3 rounded-2xl shadow-sm ${isUser
                        ? 'bg-primary text-white rounded-br-sm'
                        : 'bg-white dark:bg-gray-800 text-textDark dark:text-textLight rounded-bl-sm'
                    }`}
            >
                <div className="text-sm md:text-base leading-relaxed whitespace-pre-wrap break-words">
                    {message.content}
                </div>
            </div>
        </div>
    );
};

export default ChatMessage;
