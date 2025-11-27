import React from 'react';

interface QuickActionsProps {
    onActionClick: (query: string) => void;
}

const QuickActions: React.FC<QuickActionsProps> = ({ onActionClick }) => {
    const actions = [
        {
            label: 'Alimentos ricos en hierro',
            icon: '🥩',
            query: '¿Qué alimentos ricos en hierro puedo darle a mi bebé?',
        },
        {
            label: 'Ideas de comidas',
            icon: '🍽️',
            query: 'Dame ideas de comidas nutritivas para mi bebé',
        },
        {
            label: 'Preparación segura',
            icon: '🍳',
            query: '¿Cómo preparo los alimentos de forma segura?',
        },
        {
            label: 'Prevención de anemia',
            icon: '💪',
            query: '¿Cómo prevenir la anemia en mi bebé?',
        },
    ];

    return (
        <div className="bg-white dark:bg-cardDark border-t border-gray-200 dark:border-gray-700 px-4 py-3">
            <div className="max-w-4xl mx-auto">
                <p className="text-xs text-textLight dark:text-gray-400 mb-2">
                    Preguntas frecuentes:
                </p>
                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                    {actions.map((action, index) => (
                        <button
                            key={index}
                            onClick={() => onActionClick(action.query)}
                            className="
                flex-shrink-0 px-4 py-2 rounded-full
                bg-gray-100 dark:bg-gray-700
                hover:bg-primary hover:text-white
                dark:hover:bg-primary
                text-textDark dark:text-textLight
                text-sm font-medium
                transition-all duration-200
                hover:scale-105 active:scale-95
                flex items-center space-x-2
                border border-gray-200 dark:border-gray-600
                hover:border-primary
              "
                        >
                            <span>{action.icon}</span>
                            <span>{action.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
        </div>
    );
};

export default QuickActions;
