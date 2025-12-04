
import React from 'react';
import Logo from '../ui/Logo';
import Button from '../ui/Button';
import { ChatSession } from '../../types';
import { X, Plus } from 'lucide-react';

interface SideMenuProps {
    isOpen: boolean;
    onClose: () => void;
    onNewConversation: () => void;
    onTopicSelect: (topic: string) => void;
    chatSessions: ChatSession[];
    onSelectSession: (sessionId: string) => void;
    onPrivacyClick?: () => void;
}

const SideMenu: React.FC<SideMenuProps> = ({
    isOpen,
    onClose,
    onNewConversation,
    onTopicSelect,
    chatSessions,
    onSelectSession,
    onPrivacyClick,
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

    const handlePrivacy = () => {
        if (onPrivacyClick) {
            onPrivacyClick();
        }
    };

    return (
        <>
            <div
                className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                onClick={onClose}
            />

            <div
                className={`fixed top-0 left-0 h-full w-80 bg-white dark:bg-cardDark shadow-2xl z-50 transform transition-transform duration-300 ease-out ${isOpen ? 'translate-x-0' : '-translate-x-full'
                    }`}
            >
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between mb-4">
                        <Logo size="lg" />
                        <button
                            onClick={onClose}
                            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                            aria-label="Cerrar menú"
                        >
                            <X className="h-6 w-6 text-textDark dark:text-textLight" />
                        </button>
                    </div>

                    <Button
                        variant="primary"
                        size="lg"
                        className="w-full"
                        onClick={handleNewConversation}
                    >
                        <Plus className="h-5 w-5 mr-2 inline" />
                        Nueva Conversación
                    </Button>
                </div>

                <div className="overflow-y-auto h-[calc(100%-140px)]">
                    <div className="p-6">
                        <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wide mb-4">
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

                    <div className="border-t border-gray-200 dark:border-gray-700 mx-6"></div>

                    {chatSessions.length > 0 && (
                        <div className="p-6">
                            <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wide mb-4">
                                Historial
                            </h3>
                            <div className="space-y-2 max-h-60 overflow-y-auto">
                                {chatSessions.map((session) => (
                                    <button
                                        key={session.id}
                                        onClick={() => {
                                            onSelectSession(session.id);
                                            onClose();
                                        }}
                                        className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors group"
                                    >
                                        <p className="text-sm font-medium text-textDark dark:text-textLight truncate group-hover:text-primary">
                                            {session.preview}
                                        </p>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">
                                            {new Date(session.date).toLocaleDateString()}
                                        </p>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {chatSessions.length > 0 && <div className="border-t border-gray-200 dark:border-gray-700 mx-6"></div>}

                    <div className="p-6 space-y-2">
                        <button 
                            onClick={handlePrivacy}
                            className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        >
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