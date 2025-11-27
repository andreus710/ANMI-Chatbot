import React from 'react';
import Logo from '../ui/Logo';
import Button from '../ui/Button';
import { PROJECT_INTRODUCTION_TEXT, BDADMI_TEXT } from '../../constants';

interface AboutScreenProps {
    onClose: () => void;
}

const AboutScreen: React.FC<AboutScreenProps> = ({ onClose }) => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-bgLight to-white dark:from-bgDark dark:to-gray-900 overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 z-10 bg-white/90 dark:bg-cardDark/90 backdrop-blur-sm border-b border-gray-200 dark: border-gray-700">
                <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <Logo size="md" />
                        <h1 className="text-xl font-bold text-primary">Sobre ANMI</h1>
                    </div>
                    <Button variant="outline" onClick={onClose}>
                        Volver
                    </Button>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-4xl mx-auto px-6 py-8">
                {/* Introduction */}
                <div
                    className="prose prose-lg dark:prose-invert max-w-none mb-8"
                    dangerouslySetInnerHTML={{ __html: PROJECT_INTRODUCTION_TEXT }}
                />

                {/* Divider */}
                <div className="border-t border-gray-200 dark:border-gray-700 my-8"></div>

                {/* Guía de Alimentación */}
                <div className="bg-white dark:bg-cardDark rounded-2xl p-8 shadow-lg">
                    <h2 className="text-2xl font-bold text-primary mb-6">
                        📖 Guía de Alimentación Complementaria
                    </h2>
                    <div className="prose dark:prose-invert max-w-none">
                        {BDADMI_TEXT.split('\n\n').map((section, index) => {
                            // Check if it's a header (starts with ###, ##, or similar)
                            if (section.startsWith('###')) {
                                return (
                                    <h3 key={index} className="text-lg font-bold text-textDark dark:text-textLight mt-6 mb-3">
                                        {section.replace(/###/g, '')}
                                    </h3>
                                );
                            } else if (section.startsWith('##')) {
                                return (
                                    <h2 key={index} className="text-xl font-bold text-primary mt-6 mb-4">
                                        {section.replace(/##/g, '')}
                                    </h2>
                                );
                            } else if (section.startsWith('####')) {
                                return (
                                    <h4 key={index} className="text-base font-semibold text-textDark dark:text-textLight mt-4 mb-2">
                                        {section.replace(/####/g, '')}
                                    </h4>
                                );
                            } else {
                                return (
                                    <p key={index} className="text-textLight dark:text-gray-400 mb-4 leading-relaxed">
                                        {section}
                                    </p>
                                );
                            }
                        })}
                    </div>
                </div>

                {/* Back Button */}
                <div className="mt-8 text-center">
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
