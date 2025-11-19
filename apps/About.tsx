import React, { useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { StartIcon } from '../constants';
import { WindowInstance } from '../types';

const About: React.FC<{ window: WindowInstance }> = ({ window }) => {
    const appManager = useContext(AppContext);

    const handleClose = () => {
        if (appManager) {
            appManager.closeApp(window.id);
        }
    };

    return (
        <div className="w-full h-full flex flex-col items-center justify-between p-6 bg-slate-800 text-white font-sans">
            <div className="w-full">
                 <h1 className="text-xl font-semibold text-white">À propos de cssOS</h1>
                 <hr className="border-gray-600 my-4" />
            </div>

            <div className="flex flex-col items-center justify-center flex-grow text-center">
                 <div className="w-20 h-20 mb-4 drop-shadow-lg">
                    <StartIcon className="w-full h-full" />
                </div>
                <h2 className="text-3xl font-bold">cssOS</h2>
                <p className="text-sm text-gray-300 mt-2">Version 1.0 (Build 24H2)</p>
                <p className="text-xs text-gray-400 mt-1">Interface rendue avec : Tailwind CSS v3</p>
                <p className="text-xs text-gray-400 mt-4 max-w-xs">
                    © 2024 cssOS Corporation. Tous droits réservés. Le système d'exploitation cssOS et son interface utilisateur sont protégés par des lois sur les marques et autres droits de propriété intellectuelle en vigueur.
                </p>
            </div>
            
            <div className="w-full flex justify-end">
                <button 
                    onClick={handleClose}
                    className="mt-6 px-8 py-2 bg-slate-600 rounded-sm hover:bg-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-white"
                >
                    OK
                </button>
            </div>
        </div>
    );
};

export default About;