import React, { useState } from 'react';
import { UserProfile } from '../../types';
import Logo from '../ui/Logo';
import Input from '../ui/Input';
import Button from '../ui/Button';

interface WelcomeScreenProps {
    onStartChat: (profile: UserProfile) => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStartChat }) => {
    const [edadMeses, setEdadMeses] = useState<string>('');
    const [alergias, setAlergias] = useState<string>('');
    const [error, setError] = useState<string>('');

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        setError('');

        const parsedEdadMeses = parseInt(edadMeses, 10);

        if (isNaN(parsedEdadMeses) || parsedEdadMeses < 6 || parsedEdadMeses > 12) {
            setError('Por favor, ingresa una edad válida entre 6 y 12 meses.');
            return;
        }

        onStartChat({
            edadMeses: parsedEdadMeses,
            alergias: alergias.trim() || 'Ninguna',
        });
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-bgLight to-white dark:from-bgDark dark:to-gray-900">
            <div className="w-full max-w-md">
                {/* Logo and Header */}
                <div className="flex flex-col items-center mb-8">
                    <Logo size="2xl" />
                    <h1 className="mt-4 text-3xl font-bold text-primary text-center">
                        Bienvenido a ANMI
                    </h1>
                    <p className="mt-2 text-center text-textLight dark:text-gray-400">
                        Tu asistente de confianza para nutrición infantil y prevención de anemia
                    </p>
                </div>

                {/* Info Points */}
                <div className="bg-white dark:bg-cardDark rounded-2xl p-6 shadow-lg mb-6">
                    <p className="text-sm font-medium text-textDark dark:text-textLight mb-3">
                        Antes de comenzar, por favor revisa nuestros términos:
                    </p>
                    <ul className="space-y-2 text-sm text-textDark dark:text-gray-300">
                        <li className="flex items-start">
                            <span className="text-secondary font-bold mr-2">•</span>
                            La información es solo educativa
                        </li>
                        <li className="flex items-start">
                            <span className="text-secondary font-bold mr-2">•</span>
                            No reemplaza el consejo médico profesional
                        </li>
                        <li className="flex items-start">
                            <span className="text-secondary font-bold mr-2">•</span>
                            Tu privacidad está protegida
                        </li>
                        <li className="flex items-start">
                            <span className="text-secondary font-bold mr-2">•</span>
                            Los datos se manejan de forma segura
                        </li>
                    </ul>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="bg-white dark:bg-cardDark rounded-2xl p-6 shadow-lg space-y-4">
                    <Input
                        type="number"
                        label="Edad de tu bebé (en meses, 6-12):"
                        placeholder="Ej: 8"
                        value={edadMeses}
                        onChange={(e) => setEdadMeses(e.target.value)}
                        min={6}
                        max={12}
                        required
                    />

                    <Input
                        type="text"
                        label="¿Tiene tu bebé alguna alergia conocida?"
                        placeholder="Ej: Fresas, maní"
                        value={alergias}
                        onChange={(e) => setAlergias(e.target.value)}
                    />

                    {error && (
                        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3">
                            <p className="text-sm text-alertRed">{error}</p>
                        </div>
                    )}

                    <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        className="w-full"
                    >
                        Continuar
                    </Button>
                </form>

                {/* Footer Note */}
                <p className="mt-6 text-xs text-center text-gray-400">
                    <strong className="text-alertRed">Importante:</strong> ANMI es una herramienta de apoyo educativo y{' '}
                    <em className="text-primary">no reemplaza bajo ninguna circunstancia</em> la consulta con un profesional de la salud.
                </p>
            </div>
        </div>
    );
};

export default WelcomeScreen;
