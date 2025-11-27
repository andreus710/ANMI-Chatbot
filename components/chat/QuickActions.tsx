import React from 'react';

interface QuickActionsProps {
    onActionClick: (query: string) => void;
}

const QuickActions: React.FC<QuickActionsProps> = ({ onActionClick }) => {
    const actions = [
        {
            label: '¿Cómo inicio la alimentación?',
            icon: '👶',
            query: '¿Cómo debo iniciar la alimentación complementaria a los 6 meses?',
        },
        {
            label: '¿Qué alimentos tienen hierro?',
            icon: '🥩',
            query: '¿Qué alimentos son ricos en hierro y cómo debo prepararlos?',
        },
        {
            label: '¿Mi bebé no quiere comer?',
            icon: '🥣',
            query: 'Mi bebé rechaza la comida, ¿qué puedo hacer?',
        },
        {
            label: '¿Cuánta agua debe tomar?',
            icon: '💧',
            query: '¿Cuánta agua debe tomar mi bebé y desde qué edad?',
        },
    ];

    return (
        <div className="w-full max-w-2xl mx-auto mt-6">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 text-center font-medium">
                Preguntas frecuentes:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {actions.map((action, index) => (
                    <button
                        key={index}
                        onClick={() => onActionClick(action.query)}
                        className="
                            flex items-center p-4 rounded-xl
                            bg-white dark:bg-cardDark
                            border border-gray-200 dark:border-gray-700
                            hover:border-primary/50 hover:shadow-md hover:bg-primary/5
                            transition-all duration-200
                            text-left group
                        "
                    >
                        <span className="text-2xl mr-3 group-hover:scale-110 transition-transform duration-200">
                            {action.icon}
                        </span>
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-200 group-hover:text-primary">
                            {action.label}
                        </span>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default QuickActions;
