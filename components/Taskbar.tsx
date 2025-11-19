

import React, { useState, useEffect, useMemo } from 'react';
import { AppId, WindowInstance } from '../types';
import StartMenu from './StartMenu';
import { StartIcon, APP_DEFINITIONS } from '../constants';

interface TaskbarProps {
    onOpenApp: (appId: AppId) => void;
    openWindows: WindowInstance[];
    onToggleMinimize: (id: string) => void;
    userName: string | null;
}

const Clock: React.FC = () => {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timerId = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timerId);
    }, []);

    return (
        <div className="text-sm px-4 text-center">
            <div>{time.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</div>
            <div>{time.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' })}</div>
        </div>
    );
};


const Taskbar: React.FC<TaskbarProps> = ({ onOpenApp, openWindows, onToggleMinimize, userName }) => {
    const [isStartMenuOpen, setStartMenuOpen] = useState(false);

    const handleOpenApp = (appId: AppId) => {
        onOpenApp(appId);
        setStartMenuOpen(false);
    };

    const taskbarApps = useMemo(() => {
        const pinnedAppIds = Object.values(APP_DEFINITIONS)
            .filter(app => app.pinned)
            .map(app => app.id);
        
        const openAppIds = openWindows.map(win => win.appId);

        return [...new Set([...pinnedAppIds, ...openAppIds])];
    }, [openWindows]);
    
    return (
        <footer className="fixed bottom-0 left-0 right-0 h-12 bg-black/30 backdrop-blur-lg border-t border-white/20 flex items-center px-2 z-[1000] text-white">
            <div className="relative">
                 <button 
                    onClick={() => setStartMenuOpen(!isStartMenuOpen)} 
                    className={`p-2 rounded hover:bg-white/20 transition-colors ${isStartMenuOpen ? 'bg-white/20' : ''}`}
                    aria-label="Menu Démarrer"
                >
                    <StartIcon />
                </button>
                {isStartMenuOpen && <StartMenu onOpenApp={handleOpenApp} onClose={() => setStartMenuOpen(false)} userName={userName} />}
            </div>

            <div className="h-full flex items-center gap-1 mx-2">
                {taskbarApps.map(appId => {
                    const appDef = APP_DEFINITIONS[appId];
                    const openWindow = openWindows.find(win => win.appId === appId);

                    const handleClick = () => {
                        if (openWindow) {
                            onToggleMinimize(openWindow.id);
                        } else {
                            onOpenApp(appId);
                        }
                    };

                    const isActive = openWindow && !openWindow.minimized;

                    return (
                        <button 
                            key={appId}
                            onClick={handleClick}
                            className={`h-10 w-10 px-2 flex items-center justify-center rounded hover:bg-white/20 transition-all duration-200 ${isActive ? 'bg-white/20 border-b-2 border-white' : 'bg-transparent'}`}
                            title={appDef.name}
                        >
                           <div className="w-6 h-6">{appDef.icon}</div>
                        </button>
                    )
                })}
            </div>

            <div className="ml-auto">
                <Clock />
            </div>
        </footer>
    );
};

export default Taskbar;