import React, { useContext } from 'react';
import { WindowInstance } from '../types';
import { AppContext } from '../contexts/AppContext';

const Settings: React.FC<{ window: WindowInstance }> = ({ window }) => {
    const appManager = useContext(AppContext);

    return (
        <div className="w-full h-full p-6 overflow-y-auto custom-scrollbar text-white">
            <h2 className="text-2xl font-bold mb-6 text-white">Paramètres</h2>
            
            <div className="space-y-6">
                <div className="bg-slate-800/50 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold text-white">Interface Utilisateur</h3>
                    <p className="text-slate-300 mt-1 mb-3">Changez l'interface principale de cssOS.</p>
                    <button
                        onClick={() => appManager?.toggleUiMode()}
                        className="px-4 py-2 bg-slate-600 rounded-md hover:bg-slate-500 transition-colors font-semibold"
                    >
                        Passer en mode {appManager?.uiMode === 'desktop' ? 'XMB' : 'Desktop'}
                    </button>
                </div>
            
                <div className="p-4 bg-slate-800/50 rounded-lg">
                    <p className="text-slate-300">D'autres paramètres seront bientôt disponibles.</p>
                </div>
            </div>
        </div>
    );
};

export default Settings;