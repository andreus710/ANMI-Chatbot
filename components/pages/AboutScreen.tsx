import React from 'react';
import Logo from '../ui/Logo';
import Button from '../ui/Button';
import { PROJECT_INTRODUCTION_TEXT } from '../../constants';

interface AboutScreenProps {
    onClose: () => void;
}

const AboutScreen: React.FC<AboutScreenProps> = ({ onClose }) => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-bgLight to-white dark:from-bgDark dark:to-gray-900 overflow-y-auto">
            <div className="sticky top-0 z-10 bg-white/90 dark:bg-cardDark/90 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700">
                <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
                    <Logo size="lg" />

                    <h1 className="text-2xl font-bold text-primary absolute left-1/2 transform -translate-x-1/2">
                        Sobre ANMI
                    </h1>

                    <Button variant="outline" onClick={onClose} size="sm">
                        Volver
                    </Button>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-6 py-8">
                <div
                    className="prose prose-lg dark:prose-invert max-w-none"
                    dangerouslySetInnerHTML={{ __html: PROJECT_INTRODUCTION_TEXT }}
                />

                <div className="mt-12 text-center pb-8">
                    <Button
                        variant="primary"
                        size="lg"
                        onClick={onClose}
                    >
                        Volver al Chat
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default AboutScreen;
