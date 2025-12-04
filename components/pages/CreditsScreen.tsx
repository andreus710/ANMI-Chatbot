import React from 'react';
import Logo from '../ui/Logo';
import Button from '../ui/Button';

interface CreditsScreenProps {
    onClose: () => void;
}

const CreditsScreen: React.FC<CreditsScreenProps> = ({ onClose }) => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-bgLight to-white dark:from-bgDark dark:to-gray-900 overflow-y-auto">
            <div className="sticky top-0 z-10 bg-white/90 dark:bg-cardDark/90 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700">
                <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
                    <Logo size="lg" />

                    <h1 className="text-xl md:text-2xl font-bold text-primary absolute left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                        Sobre Nosotros
                    </h1>

                    <Button variant="outline" onClick={onClose} size="sm">
                        Volver
                    </Button>
                </div>
            </div>

            <div className="max-w-3xl mx-auto px-6 py-12 flex flex-col items-center text-center">

                <div className="mb-10 animate-fade-in">
                    <h2 className="text-2xl font-bold text-textDark dark:text-textLight mb-6">
                        Equipo de Desarrollo
                    </h2>
                    <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-2">
                        Proyecto realizado por estudiantes de la
                    </p>
                    <p className="text-xl font-semibold text-primary mb-2">
                        Facultad de Ingeniería de Sistemas e Informática
                    </p>
                    <p className="text-base text-gray-600 dark:text-gray-400 font-medium">
                        Carrera de Ingeniería de Software
                    </p>

                    {/* Imagen FISI */}
                    <div className="mt-8 flex justify-center">
                        <div className="bg-white p-8 rounded-3xl shadow-md border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-shadow duration-300">
                            <img
                                src="/fisi.png"
                                alt="Facultad de Ingeniería de Sistemas e Informática"
                                className="h-48 object-contain"
                                onError={(e) => {
                                    (e.target as HTMLImageElement).style.display = 'none';
                                    (e.target as HTMLImageElement).parentElement!.innerHTML += '<span class="text-sm text-gray-400">Logo FISI</span>';
                                }}
                            />
                        </div>
                    </div>
                </div>

                <div className="w-full h-px bg-gray-200 dark:bg-gray-700 my-8"></div>

                <div className="mb-10 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                    <h2 className="text-2xl font-bold text-textDark dark:text-textLight mb-6">
                        Respaldo Académico
                    </h2>
                    <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-2">
                        Contenido validado y respaldado por la
                    </p>
                    <p className="text-xl font-semibold text-primary">
                        Facultad de Nutrición
                    </p>

                    {/* Imagen Nutrición */}
                    <div className="mt-8 flex justify-center">
                        <div className="bg-white p-8 rounded-3xl shadow-md border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-shadow duration-300">
                            <img
                                src="/nutri.png"
                                alt="Facultad de Nutrición"
                                className="h-48 object-contain"
                                onError={(e) => {
                                    (e.target as HTMLImageElement).style.display = 'none';
                                    (e.target as HTMLImageElement).parentElement!.innerHTML += '<span class="text-sm text-gray-400">Logo Nutrición</span>';
                                }}
                            />
                        </div>
                    </div>
                </div>

                <div className="mt-8">
                    <Button
                        variant="primary"
                        size="lg"
                        onClick={onClose}
                    >
                        Volver al Chat
                    </Button>
                </div>
            </div>

            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in {
                    animation: fade-in 0.6s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default CreditsScreen;