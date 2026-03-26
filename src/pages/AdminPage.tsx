import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, ArrowLeft } from 'lucide-react';

export default function AdminPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulation d'une connexion
    if (username === 'admin' && password === 'etoile2026') {
      alert("Connexion réussie ! Bienvenue dans le module d'administration.");
      navigate('/');
    } else {
      setError('Identifiants incorrects.');
    }
  };

  return (
    <div className="min-h-screen bg-night-blue flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-2xl p-8">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-night-blue-light rounded-full flex items-center justify-center">
            <Lock className="w-8 h-8 text-brushed-gold" />
          </div>
        </div>
        <h2 className="text-3xl font-serif font-bold text-center text-night-blue mb-8">
          Accès Réservé
        </h2>
        
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Identifiant
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-brushed-gold"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mot de passe
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-brushed-gold"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-night-blue hover:bg-night-blue-light text-white font-bold py-3 px-4 rounded transition-colors duration-300"
          >
            Se connecter
          </button>
        </form>

        <div className="mt-8 text-center">
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center text-sm text-gray-500 hover:text-brushed-gold transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour au site public
          </button>
        </div>
      </div>
    </div>
  );
}
