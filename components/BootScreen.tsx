import React, { useState, useEffect } from 'react';
import { StartIcon } from '../constants';

interface BootScreenProps {
    onComplete: () => void;
}

const BootScreen: React.FC<BootScreenProps> = ({ onComplete }) => {
    const [fadingOut, setFadingOut] = useState(false);

    useEffect(() => {
        // Démarre la séquence d'animation automatiquement au montage
        
        // Déclenche le fondu sortant après 2.5 secondes
        const fadeTimer = setTimeout(() => {
            setFadingOut(true);
        }, 2500);

        // Termine l'écran de démarrage après 3.5 secondes
        const completeTimer = setTimeout(() => {
            onComplete();
        }, 3500);

        // Nettoie les minuteurs si le composant est démonté
        return () => {
            clearTimeout(fadeTimer);
            clearTimeout(completeTimer);
        };
    }, [onComplete]);

    const containerClasses = `
        fixed inset-0 bg-black flex flex-col items-center justify-center z-[3000]
        transition-opacity duration-1000 ease-in-out
        ${fadingOut ? 'opacity-0' : 'opacity-100'}
    `;

    return (
        <div className={containerClasses}>
            <div className="text-center animate-fade-in">
                <div className="w-24 h-24 text-white mx-auto">
                    <StartIcon className="w-full h-full" />
                </div>
                <h1 className="text-5xl font-bold mt-4 text-white tracking-wider">cssOS</h1>
            </div>
        </div>
    );
};

export default BootScreen;