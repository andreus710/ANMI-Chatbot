import React from 'react';
import Logo from '../ui/Logo';
import Button from '../ui/Button';

interface SideMenuProps {
    isOpen: boolean;
    onClose: () => void;
    onNewConversation: () => void;
    onTopicSelect: (topic: string) => void;
}

const SideMenu: React.FC<SideMenuProps> = ({
    isOpen,
    onClose,
    onNewConversation,
    onTopicSelect,
}) => {
    const menuTopics = [
        { id: 'conceptos', label: 'Conceptos Básicos de Nutrición', icon: '📚', query: 'Explícame los conceptos básicos de nutrición infantil para bebés de 6-12 meses' },
        { id: 'hierro', label: 'Alimentos Ricos en Hierro', icon: '🥩', query: 'Dime qué alimentos ricos en hierro puedo dar a mi bebé' },
        { id: 'preparacion', label: 'Preparación Segura', icon: '🍳', query: 'Cómo preparo los alimentos de forma segura para mi bebé' },
        { id: 'recursos', label: 'Recursos Profesionales', icon: '👨‍⚕️', query: 'Qué recursos profesionales están disponibles para consultas de nutrición infantil' },
    ];

    const handleTopicClick = (query: string) => {
        onTopicSelect(query);
        onClose();
    };

    const handleNewConversation = () => {
        onNewConversation();
        onClose();
    };

    return (
        <>
            {/* Overlay */}
            <div
                className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                onClick={onClose}
            />

            {/* Side Menu */}
            <div
                className={`fixed top-0 left-0 h-full w-80 bg-white dark:bg-cardDark shadow-2xl z-50 transform transition-transform duration-300 ease-out ${isOpen ? 'translate-x-0' : '-translate-x-full'
                    }`}
            >
                {/* Header */}
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-2">
                            <Logo size="md" />
                            <h2 className="text-xl font-bold text-primary">ANMI</h2>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                            aria-label="Cerrar menú"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-6 w-6 text-textDark dark:text-textLight"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                        </button>
                    </div>

                    <Button
                        variant="primary"
                        size="lg"
                        className="w-full"
                        onClick={handleNewConversation}
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5 mr-2 inline"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 4v16m8-8H4"
                            />
                        </svg>
                        Nueva Conversación
                    </Button>
                </div>

                {/* Menu Content */}
                <div className="overflow-y-auto h-[calc(100%-140px)]">
                    {/* Topics Section */}
                    <div className="p-6">
                        <h3 className="text-sm font-semibold text-textLight dark:text-gray-400 uppercase tracking-wide mb-4">
                            Temas Educativos
                        </h3>
                        <div className="space-y-2">
                            {menuTopics.map((topic) => (
                                <button
                                    key={topic.id}
                                    onClick={() => handleTopicClick(topic.query)}
                                    className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors group"
                                >
                                    <span className="flex items-center space-x-3">
                                        <span className="text-2xl">{topic.icon}</span>
                                        <span className="text-sm font-medium text-textDark dark:text-textLight group-hover:text-primary">
                                            {topic.label}
                                        </span>
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="border-t border-gray-200 dark:border-gray-700 mx-6"></div>

                    {/* Settings Section */}
                    <div className="p-6 space-y-2">
                        <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                            <span className="flex items-center space-x-3">
                                <span className="text-xl">🔒</span>
                                <span className="text-sm font-medium text-textDark dark:text-textLight">
                                    Privacidad y Ética
                                </span>
                            </span>
                        </button>
                        <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                            <span className="flex items-center space-x-3">
                                <span className="text-xl">👤</span>
                                <span className="text-sm font-medium text-textDark dark:text-textLight">
                                    Perfil
                                </span>
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default SideMenu;
