

import React, { useState, useEffect, useCallback } from 'react';
import { describeImage } from '../services/geminiService';
import { WindowInstance } from '../types';

const ImageViewer: React.FC<{ window: WindowInstance }> = ({ window }) => {
    const [imageUrl, setImageUrl] = useState<string>('');
    const [description, setDescription] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);

    const fetchNewImage = useCallback(() => {
        setIsLoading(true);
        setDescription('');
        // Using a timestamp to bypass browser cache for random images
        setImageUrl(`https://picsum.photos/600/400?random=${Date.now()}`);
    }, []);

    useEffect(() => {
        fetchNewImage();
    }, [fetchNewImage]);
    
    const analyzeImage = async () => {
        if (!imageUrl) return;
        setIsAnalyzing(true);
        setDescription('');
        try {
            // Fetch the image and convert to base64
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const reader = new FileReader();
            reader.readAsDataURL(blob);
            reader.onloadend = async () => {
                const base64data = reader.result as string;
                // remove the data:image/jpeg;base64, part
                const base64Image = base64data.split(',')[1];
                const mimeType = blob.type;

                const generatedDescription = await describeImage(base64Image, mimeType, "Décris cette image en une phrase pour un non-voyant.");
                setDescription(generatedDescription);
                setIsAnalyzing(false);
            };
        } catch (error) {
            console.error("Erreur lors de la récupération de l'image pour l'analyse :", error);
            setDescription("Impossible de charger l'image pour l'analyse.");
            setIsAnalyzing(false);
        }
    };

    return (
        <div className="w-full h-full flex flex-col p-2 bg-gray-900">
            <div className="flex-grow bg-black flex items-center justify-center rounded-t-md relative">
                {isLoading && <div className="text-white animate-pulse">Chargement de l'image...</div>}
                <img 
                    src={imageUrl} 
                    alt="Random" 
                    className={`max-w-full max-h-full object-contain ${isLoading ? 'hidden' : ''}`}
                    onLoad={() => setIsLoading(false)}
                    crossOrigin="anonymous" // Required for fetching image data
                />
            </div>
            <div className="flex-shrink-0 p-2 bg-gray-800 rounded-b-md">
                 <div className="flex items-center gap-2 mb-2">
                    <button onClick={fetchNewImage} disabled={isLoading || isAnalyzing} className="px-3 py-1 bg-slate-600 rounded-sm hover:bg-slate-500 transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed">
                        Nouvelle Image
                    </button>
                    <button onClick={analyzeImage} disabled={isLoading || isAnalyzing} className="px-3 py-1 bg-slate-600 rounded-sm hover:bg-slate-500 transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed">
                        {isAnalyzing ? 'Analyse en cours...' : 'Analyser avec l\'IA'}
                    </button>
                </div>
                {description && (
                    <div className="p-2 bg-gray-700 rounded text-sm text-gray-200">
                        <p><strong className="text-slate-300">Description IA :</strong> {description}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ImageViewer;