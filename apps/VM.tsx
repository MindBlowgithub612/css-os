
import React, { useRef, useEffect, useState } from 'react';
import { WindowInstance } from '../types';

// Let TypeScript know that 'Dos' is a global variable from the script
declare const Dos: any;
// The URL to the shareware version of DOOM
const BUNDLE_URL = "https://cdn.dos.zone/original/2X/2/23e1f57061a7a13470707747e4579c35593309a6.zip";

const VM: React.FC<{ window: WindowInstance }> = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [status, setStatus] = useState("Initialisation de js-dos...");
    const ciRef = useRef<any>(null);

    useEffect(() => {
        const startDos = async () => {
            if (canvasRef.current && typeof Dos !== 'undefined') {
                try {
                    setStatus("Chargement des paquets de js-dos...");
                    const DosFactory = await Dos(canvasRef.current, {
                        onprogress: (stage: string, total: number, current: number) => {
                            if (stage === "download") {
                                const percent = Math.round(current / total * 100);
                                setStatus(`Téléchargement de DOOM... ${percent}%`);
                            } else {
                                setStatus(`Préparation de l'émulation...`);
                            }
                        }
                    });

                    if (DosFactory) {
                        ciRef.current = DosFactory;
                        setStatus("Lancement de DOOM...");
                        
                        await ciRef.current.run(BUNDLE_URL);
                        
                        // Wait a moment for rendering to start before hiding loader
                        setTimeout(() => setIsLoading(false), 500);

                    } else {
                        throw new Error("Impossible d'initialiser DosFactory.");
                    }
                } catch (error) {
                    console.error("Erreur js-dos: ", error);
                    setStatus(`Erreur: ${error instanceof Error ? error.message : "Erreur inconnue"}`);
                    setIsLoading(true); // Keep showing status on error
                }
            } else {
                setStatus("js-dos n'est pas encore chargé. Veuillez patienter...");
                setTimeout(startDos, 500);
            }
        };

        startDos();

        return () => {
            if (ciRef.current) {
                try {
                    // Using stop() for a hard stop when the component unmounts
                    ciRef.current.stop();
                } catch (e) {
                    console.error("Erreur lors de la fermeture de js-dos:", e);
                }
            }
        };
    }, []);

    return (
        <div className="w-full h-full bg-black flex items-center justify-center font-mono text-white relative">
            {isLoading && (
                <div className="text-center p-4">
                    <svg className="animate-spin h-8 w-8 text-white mx-auto mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <p className="text-lg">{status}</p>
                    <p className="text-sm text-gray-400 mt-2">Cliquez sur la fenêtre pour interagir.</p>
                </div>
            )}
            <canvas 
                ref={canvasRef} 
                className="dos-canvas" 
                style={{ visibility: isLoading ? 'hidden' : 'visible' }} 
            />
        </div>
    );
};

export default VM;
