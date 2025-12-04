import React from 'react';
import Logo from '../ui/Logo';
import Button from '../ui/Button';

interface PrivacyScreenProps {
    onClose: () => void;
}

const PrivacyScreen: React.FC<PrivacyScreenProps> = ({ onClose }) => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-bgLight to-white dark:from-bgDark dark:to-gray-900 overflow-y-auto">
            <div className="sticky top-0 z-10 bg-white/90 dark:bg-cardDark/90 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700">
                <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
                    <Logo size="lg" />

                    <h1 className="text-xl md:text-2xl font-bold text-primary absolute left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                        Privacidad y Ética
                    </h1>

                    <Button variant="outline" onClick={onClose} size="sm">
                        Volver
                    </Button>
                </div>
            </div>

            <div className="max-w-3xl mx-auto px-6 py-10">
                
                <div className="bg-white dark:bg-cardDark rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-gray-700 mb-8 animate-fade-in">
                    <div className="flex items-center justify-center mb-6">
                        <span className="text-4xl">🛡️</span>
                    </div>
                    <h2 className="text-2xl font-bold text-center text-textDark dark:text-textLight mb-4">
                        Tu seguridad es nuestra prioridad
                    </h2>
                    <p className="text-gray-600 dark:text-gray-300 text-center leading-relaxed">
                        En ANMI, entendemos que la información sobre la salud de tu bebé es sensible. 
                        Hemos diseñado esta aplicación siguiendo estrictos estándares éticos y de privacidad.
                    </p>
                </div>

                <div className="space-y-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
                    <section>
                        <h3 className="text-xl font-bold text-primary mb-3 flex items-center">
                            <span className="mr-2">🔒</span> Protección de Datos
                        </h3>
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-justify">
                            ANMI funciona bajo un principio de <strong>privacidad por diseño</strong>. Los datos de perfil (edad y alergias) 
                            se almacenan localmente en tu dispositivo y solo se utilizan para contextualizar las respuestas durante tu sesión activa. 
                            No creamos perfiles persistentes en servidores externos ni comercializamos tu información.
                        </p>
                    </section>

                    <section>
                        <h3 className="text-xl font-bold text-primary mb-3 flex items-center">
                            <span className="mr-2">⚖️</span> Compromiso Ético
                        </h3>
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-justify">
                            Esta herramienta es un proyecto académico y educativo. Nuestro modelo de Inteligencia Artificial ha sido instruido 
                            para adherirse estrictamente a las guías oficiales del <strong>Ministerio de Salud del Perú (MINSA)</strong>. 
                            Ante cualquier duda que implique un diagnóstico médico, el sistema está programado para recomendarte acudir a un especialista.
                        </p>
                    </section>

                    <section>
                        <h3 className="text-xl font-bold text-primary mb-3 flex items-center">
                            <span className="mr-2">⚠️</span> Limitación de Responsabilidad
                        </h3>
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-justify">
                            Aunque nos esforzamos por brindar información precisa y actualizada para prevenir la anemia infantil, 
                            ANMI <strong>no sustituye el juicio clínico de un pediatra o nutricionista</strong>. 
                            El uso de esta aplicación es complementario y educativo.
                        </p>
                    </section>
                </div>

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

export default PrivacyScreen;