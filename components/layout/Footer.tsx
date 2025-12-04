import React from 'react';

interface FooterProps {
    onAboutClick?: () => void;
    onCreditsClick?: () => void;
    onPrivacyClick?: () => void;
}

const Footer: React.FC<FooterProps> = ({ onAboutClick, onCreditsClick, onPrivacyClick }) => {
    return (
        <footer className="bg-white dark:bg-cardDark border-t border-gray-200 dark:border-gray-700 py-4 px-4">
            <div className="max-w-4xl mx-auto">
                <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm mb-3">
                    <button
                        onClick={onAboutClick}
                        className="text-primary hover:text-secondary transition-colors font-medium"
                    >
                        Sobre ANMI
                    </button>
                    <span className="text-gray-300 dark:text-gray-600 hidden sm:inline">•</span>
                    
                    <button 
                        onClick={onPrivacyClick}
                        className="text-primary hover:text-secondary transition-colors font-medium"
                    >
                        Privacidad y Ética
                    </button>
                    <span className="text-gray-300 dark:text-gray-600 hidden sm:inline">•</span>
                    
                    <a
                        href="https://www.gob.pe/minsa"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:text-secondary transition-colors font-medium"
                    >
                        MINSA Perú
                    </a>
                    <span className="text-gray-300 dark:text-gray-600 hidden sm:inline">•</span>

                    <button
                        onClick={onCreditsClick}
                        className="text-primary hover:text-secondary transition-colors font-medium"
                    >
                        Sobre Nosotros
                    </button>
                </div>

                <p className="text-xs text-center text-gray-500 dark:text-gray-400">
                    ANMI es una herramienta de apoyo educativo basada en las recomendaciones del Ministerio de Salud del Perú (MINSA).
                    No reemplaza la consulta con un profesional de la salud.
                </p>

                <p className="text-xs text-center text-gray-400 dark:text-gray-500 mt-2">
                    © 2025 ANMI - Nutrición Infantil Perú
                </p>
            </div>
        </footer>
    );
};

export default Footer;