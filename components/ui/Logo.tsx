import React from 'react';

interface LogoProps {
    size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';
    className?: string;
}

const Logo: React.FC<LogoProps> = ({ size = 'md', className = '' }) => {
    const sizeClasses = {
        sm: 'h-12',      // 48px - Para header/menu
        md: 'h-16',      // 64px - Para cards/modales
        lg: 'h-24',      // 96px - Para welcome screen
        xl: 'h-32',      // 128px - Para loading screen
        '2xl': 'h-40',   // 160px - Extra grande
        '3xl': 'h-48',   // 192px - Máximo
    };

    return (
        <img
            src="/logo.png"
            alt="ANMI Logo"
            className={`${sizeClasses[size]} w-auto object-contain ${className}`}
        />
    );
};

export default Logo;
