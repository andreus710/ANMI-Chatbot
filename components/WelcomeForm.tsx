
import React, { useState } from 'react';
import { UserProfile } from '../types';
import { ANMI_LOGO_SVG } from '../constants';

interface WelcomeFormProps {
  onStartChat: (profile: UserProfile) => void;
}

const WelcomeForm: React.FC<WelcomeFormProps> = ({ onStartChat }) => {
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
    <div className="flex flex-col items-center justify-center p-6 bg-cardDark shadow-lg rounded-lg">
      <div className="flex items-center space-x-3 mb-6 text-primary">
        <div dangerouslySetInnerHTML={{ __html: ANMI_LOGO_SVG }} className="w-12 h-12" />
        <h2 className="text-3xl font-extrabold">Bienvenido a ANMI</h2>
      </div>
      <p className="text-center text-textLight mb-6">
        Tu asistente de nutrición infantil (6-12 meses) en Perú.
        Basado en información del MINSA.
      </p>

      <form onSubmit={handleSubmit} className="w-full space-y-4">
        <div>
          <label htmlFor="edadMeses" className="block text-sm font-medium text-textLight">
            Edad de tu bebé (en meses, 6-12):
          </label>
          <input
            type="number"
            id="edadMeses"
            value={edadMeses}
            onChange={(e) => setEdadMeses(e.target.value)}
            min="6"
            max="12"
            required
            className="mt-1 block w-full px-3 py-2 border border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm bg-gray-700 text-textLight placeholder-gray-400"
            placeholder="Ej: 8"
          />
        </div>
        <div>
          <label htmlFor="alergias" className="block text-sm font-medium text-textLight">
            ¿Tiene tu bebé alguna alergia conocida? (Ej: huevo, leche de vaca)
          </label>
          <input
            type="text"
            id="alergias"
            value={alergias}
            onChange={(e) => setAlergias(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm bg-gray-700 text-textLight placeholder-gray-400"
            placeholder="Ej: Fresas, maní"
          />
        </div>

        {error && (
          <p className="text-red-400 text-sm">{error}</p>
        )}

        <button
          type="submit"
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
        >
          Iniciar Chat
        </button>
      </form>
      <p className="text-xs text-gray-400 mt-6 text-center">
        NOTA: No guardamos datos personales. La información sobre alergias es anónima y solo se usa para la conversación actual.
        Esta herramienta es una guía y no sustituye la consulta con un pediatra o nutricionista.
      </p>
    </div>
  );
};

export default WelcomeForm;