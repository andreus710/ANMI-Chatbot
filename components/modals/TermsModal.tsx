import React from 'react';
import Logo from '../ui/Logo';
import Button from '../ui/Button';
import Checkbox from '../ui/Checkbox';

interface TermsModalProps {
    isOpen: boolean;
    onAccept: () => void;
}

const TermsModal: React.FC<TermsModalProps> = ({ isOpen, onAccept }) => {
    const [accepted, setAccepted] = React.useState(false);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={() => { }}
            ></div>

            {/* Modal Content */}
            <div className="relative bg-white dark:bg-cardDark rounded-3xl shadow-2xl max-w-md w-full p-8 animate-scale-in">
                {/* Logo */}
                <div className="flex justify-center mb-4">
                    <Logo size="lg" />
                </div>

                {/* Title */}
                <h2 className="text-2xl font-bold text-center text-textDark dark:text-textLight mb-2">
                    Bienvenido a ANMI
                </h2>

                {/* Subtitle */}
                <p className="text-center text-textLight dark:text-gray-400 text-sm mb-6">
                    Tu asistente de confianza para nutrición infantil y prevención de anemia
                </p>

                {/* Terms List */}
                <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-4 mb-6 space-y-2">
                    <p className="text-sm font-medium text-textDark dark:text-textLight mb-3">
                        Por favor, ten en cuenta:
                    </p>
                    <ul className="space-y-2 text-sm text-textLight dark:text-gray-400">
                        <li className="flex items-start">
                            <span className="text-primary mr-2 flex-shrink-0">✓</span>
                            <span>La información es solo educativa</span>
                        </li>
                        <li className="flex items-start">
                            <span className="text-primary mr-2 flex-shrink-0">✓</span>
                            <span>No reemplaza el consejo médico profesional</span>
                        </li>
                        <li className="flex items-start">
                            <span className="text-primary mr-2 flex-shrink-0">✓</span>
                            <span>Tu privacidad está protegida</span>
                        </li>
                        <li className="flex items-start">
                            <span className="text-primary mr-2 flex-shrink-0">✓</span>
                            <span>Los datos se manejan de forma segura</span>
                        </li>
                    </ul>
                </div>

                {/* Acceptance Checkbox */}
                <div className="mb-6">
                    <Checkbox
                        id="accept-terms"
                        label="Entiendo y acepto los términos de privacidad y condiciones"
                        checked={accepted}
                        onChange={(e) => setAccepted(e.target.checked)}
                    />
                </div>

                {/* Accept Button */}
                <Button
                    variant="primary"
                    size="lg"
                    className="w-full"
                    disabled={!accepted}
                    onClick={onAccept}
                >
                    Continuar
                </Button>
            </div>

            <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.2s ease-out;
        }

        .animate-scale-in {
          animation: scale-in 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
      `}</style>
        </div>
    );
};

export default TermsModal;
