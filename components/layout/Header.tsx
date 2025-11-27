import React from 'react';
import Logo from '../ui/Logo';
import { Menu, Moon, Sun } from 'lucide-react';

interface HeaderProps {
    onMenuClick: () => void;
    isDarkMode: boolean;
    onToggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick, isDarkMode, onToggleTheme }) => {
    return (
        <header className="bg-white dark:bg-cardDark border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40 shadow-sm flex-shrink-0">
            <div className="flex items-center justify-between px-4 py-3 max-w-7xl mx-auto">
                <div className="flex items-center gap-2">
                    <button
                        onClick={onMenuClick}
                        className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary"
                        aria-label="Abrir menú"
                    >
                        <Menu className="h-6 w-6 text-textDark dark:text-textLight" />
                    </button>
                    <Logo size="sm" />
                </div>

                <button
                    onClick={onToggleTheme}
                    className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary text-textDark dark:text-textLight"
                    aria-label="Cambiar tema"
                >
                    {isDarkMode ? (
                        <Sun className="h-5 w-5" />
                    ) : (
                        <Moon className="h-5 w-5" />
                    )}
                </button>
            </div>
        </header>
    );
};

export default Header;