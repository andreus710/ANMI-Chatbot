import React from 'react';

const TypingIndicator: React.FC = () => {
    return (
        <div className="flex items-center space-x-2 p-3 bg-white dark:bg-gray-800 rounded-2xl rounded-bl-sm max-w-fit shadow-sm">
            <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
        </div>
    );
};

export default TypingIndicator;
