

import React, { useState, useEffect, useCallback } from 'react';
import { WindowInstance } from '../types';

const Browser: React.FC<{ window: WindowInstance }> = ({ window: appWindow }) => {
    const placeholderHtml = `
        <div style="font-family: sans-serif; color: #e2e8f0; text-align: center; padding: 2rem; height: 100%; box-sizing: border-box; background: #1e293b; display: flex; flex-direction: column; justify-content: center; align-items: center;">
            <h1 style="font-size: 2rem; font-weight: 300; margin-bottom: 1rem;">Navigateur Web</h1>
            <p>Recherchez sur Google ou entrez une adresse web.</p>
            <p style="font-size: 0.9rem; margin-top: 1.5rem; max-width: 300px;">Note : Google, YouTube, et d'autres sites s'ouvriront dans un nouvel onglet.</p>
        </div>
        `;
    const placeholderUrl = `data:text/html,${encodeURIComponent(placeholderHtml)}`;

    const [history, setHistory] = useState<string[]>([placeholderUrl]);
    const [historyIndex, setHistoryIndex] = useState<number>(0);
    const [inputUrl, setInputUrl] = useState('');
    const [iframeKey, setIframeKey] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    
    const currentUrl = history[historyIndex];

    const navigate = useCallback((urlToNavigate: string) => {
        if (!urlToNavigate) return;

        const trimmedUrl = urlToNavigate.trim();
        let finalUrl = '';

        // 1. Handle YouTube watch/short links to embed them
        const youtubeWatchRegex = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})/;
        const youtubeMatch = trimmedUrl.match(youtubeWatchRegex);

        if (youtubeMatch) {
            const videoId = youtubeMatch[1];
            finalUrl = `https://www.youtube.com/embed/${videoId}`;
            // This is iframe-able, so navigate internally
            setIsLoading(true);
            const newHistory = history.slice(0, historyIndex + 1);
            newHistory.push(finalUrl);
            setHistory(newHistory);
            setHistoryIndex(newHistory.length - 1);
            setInputUrl(trimmedUrl); // Show original user-entered URL in the bar
            return;
        }

        // 2. Format URL for other cases (full URL, domain, or search)
        if (trimmedUrl.startsWith('http://') || trimmedUrl.startsWith('https://')) {
            finalUrl = trimmedUrl;
        } else if (trimmedUrl.includes('.') && !trimmedUrl.includes(' ')) {
            finalUrl = `https://${trimmedUrl}`;
        } else {
            finalUrl = `https://www.google.com/search?q=${encodeURIComponent(trimmedUrl)}`;
        }

        // 3. Decide whether to open externally or try internally
        const isExternal = finalUrl.includes('google.com') || finalUrl.includes('youtube.com');
        
        if (isExternal) {
            window.open(finalUrl, '_blank', 'noopener,noreferrer');
            setInputUrl(trimmedUrl); // Keep user's input, don't change iframe
        } else {
            // Navigate internally for other sites
            setIsLoading(true);
            const newHistory = history.slice(0, historyIndex + 1);
            newHistory.push(finalUrl);
            setHistory(newHistory);
            setHistoryIndex(newHistory.length - 1);
            setInputUrl(finalUrl);
        }
    }, [history, historyIndex]);
    
    useEffect(() => {
        const urlInHistory = history[historyIndex];
        // Don't show the data URI in the address bar
        if (urlInHistory && !urlInHistory.startsWith('data:')) {
            setInputUrl(urlInHistory);
        } else {
            setInputUrl('');
        }
    }, [history, historyIndex]);

    const goBack = () => {
        if (historyIndex > 0) {
            setIsLoading(true);
            setHistoryIndex(prev => prev - 1);
        }
    };
    
    const goForward = () => {
        if (historyIndex < history.length - 1) {
            setIsLoading(true);
            setHistoryIndex(prev => prev + 1);
        }
    };

    const refresh = () => {
        if (currentUrl) {
            setIsLoading(true);
            setIframeKey(prev => prev + 1);
        }
    };

    const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            navigate(inputUrl);
        }
    };
    
    const handleIframeLoad = () => {
        setIsLoading(false);
    };

    return (
        <div className="w-full h-full flex flex-col bg-gray-800">
            <div className="flex-shrink-0 flex items-center p-1.5 bg-gray-700 gap-2">
                <button onClick={goBack} disabled={historyIndex <= 0} className="p-1 rounded-full hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
                </button>
                <button onClick={goForward} disabled={historyIndex >= history.length - 1} className="p-1 rounded-full hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
                </button>
                <button onClick={refresh} disabled={isLoading} className={`p-1 rounded-full hover:bg-white/10 disabled:opacity-50 transition-colors ${isLoading ? 'animate-spin' : ''}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0011.667 0l3.181-3.183m-11.667-11.667l3.181 3.183m0 0l-3.181 3.183m0 0h11.667" /></svg>
                </button>
                <div className="relative flex-grow">
                    <input
                        type="text"
                        value={inputUrl}
                        onChange={(e) => setInputUrl(e.target.value)}
                        onKeyDown={handleInputKeyDown}
                        className="w-full bg-gray-900 text-white px-3 py-1 rounded-full focus:outline-none focus:ring-2 focus:ring-cyan-500 text-sm"
                        placeholder="Rechercher sur Google ou entrer une adresse"
                    />
                     {isLoading && (
                        <div className="absolute right-3 top-1/2 -translate-y-1/2">
                            <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                        </div>
                    )}
                </div>
            </div>
            <div className="flex-grow bg-black relative">
                {currentUrl && (
                    <iframe
                        key={`${currentUrl}-${iframeKey}`}
                        src={currentUrl}
                        className="w-full h-full border-none bg-white"
                        title="Navigateur Web"
                        sandbox="allow-forms allow-modals allow-pointer-lock allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts allow-top-navigation-by-user-activation"
                        onLoad={handleIframeLoad}
                        onError={handleIframeLoad} // Set loading to false even on error
                    >
                       <div className="p-4 text-black">
                           <h2 className="text-xl font-bold">Erreur de chargement</h2>
                           <p>Votre navigateur ne supporte pas les iframes ou le contenu est bloqué.</p>
                       </div>
                    </iframe>
                )}
            </div>
        </div>
    );
};

export default Browser;