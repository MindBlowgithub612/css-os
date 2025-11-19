
import React, { useState } from 'react';
import { StartIcon } from '../constants';

interface OOBEProps {
    onComplete: (name: string, lang: 'fr' | 'en') => void;
}

const OOBE: React.FC<OOBEProps> = ({ onComplete }) => {
    const [name, setName] = useState('');
    const [lang, setLang] = useState<'fr' | 'en'>('fr');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (name.trim()) {
            onComplete(name.trim(), lang);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-md flex items-center justify-center z-[2000] animate-fade-in">
            <div className="bg-slate-800/80 border border-white/20 rounded-xl shadow-2xl w-full max-w-md m-4 p-8 text-white">
                <div className="flex flex-col items-center mb-8">
                    <div className="w-16 h-16">
                        <StartIcon className="w-full h-full" />
                    </div>
                    <h1 className="text-4xl font-bold mt-2">cssOS</h1>
                    <p className="text-slate-300 mt-1">Bienvenue</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label htmlFor="username" className="block text-sm font-medium text-slate-300 mb-1">Entrez votre prénom</label>
                        <input
                            type="text"
                            id="username"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500"
                            placeholder="Votre prénom"
                            required
                            autoFocus
                        />
                    </div>
                    <div className="mb-6">
                        <label htmlFor="language" className="block text-sm font-medium text-slate-300 mb-1">Choisissez votre langue</label>
                        <select
                            id="language"
                            value={lang}
                            onChange={(e) => setLang(e.target.value as 'fr' | 'en')}
                            className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        >
                            <option value="fr">Français</option>
                            <option value="en">English</option>
                        </select>
                         <p className="text-xs text-slate-400 mt-1">La prise en charge des langues est en cours de développement.</p>
                    </div>
                    <button
                        type="submit"
                        disabled={!name.trim()}
                        className="w-full py-3 bg-cyan-600 rounded-md hover:bg-cyan-500 transition-colors font-semibold text-lg disabled:bg-gray-600 disabled:cursor-not-allowed"
                    >
                        Commencer
                    </button>
                </form>
            </div>
        </div>
    );
};

export default OOBE;