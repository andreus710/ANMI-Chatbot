import React from 'react';
import Logo from '../ui/Logo';
import { Menu } from 'lucide-react';

interface HeaderProps {
    onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
    return (
        <header className="bg-white dark:bg-cardDark border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40 shadow-sm">
            <div className="flex items-center justify-between px-4 py-3 max-w-7xl mx-auto">
                <button
                    onClick={onMenuClick}
                    className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary"
                    aria-label="Abrir menú"
                >
                    <Menu className="h-6 w-6 text-textDark dark:text-textLight" />
                </button>

                <Logo size="md" />
            </div>
        </header>
    );
};

export default Header;
