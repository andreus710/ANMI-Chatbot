import React from 'react';
import { Message } from '../../types';
import { Bot, User } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface ChatMessageProps {
    message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
    const isBot = message.role === 'assistant';

    return (
        <div className={`flex w-full mb-4 ${isBot ? 'justify-start' : 'justify-end'} animate-fade-in`}>
            <div className={`flex max-w-[80%] ${isBot ? 'flex-row' : 'flex-row-reverse'}`}>
                <div className={`flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center ${isBot ? 'bg-primary/10 mr-2' : 'bg-secondary/10 ml-2'
                    }`}>
                    {isBot ? (
                        <Bot className="h-5 w-5 text-primary" />
                    ) : (
                        <User className="h-5 w-5 text-secondary" />
                    )}
                </div>

                <div className={`p-3 rounded-2xl ${isBot
                    ? 'bg-white dark:bg-cardDark text-textDark dark:text-textLight rounded-tl-none shadow-sm border border-gray-100 dark:border-gray-700'
                    : 'bg-primary text-white rounded-tr-none shadow-md'
                    }`}>
                    {isBot ? (
                        <div className="text-sm leading-relaxed whitespace-pre-wrap">
                            <ReactMarkdown>{message.content}</ReactMarkdown>
                        </div>
                    ) : (
                        <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                    )}
                    <span className={`text-[10px] mt-1 block ${isBot ? 'text-gray-400' : 'text-primary-100'
                        }`}>
                        {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default ChatMessage;
