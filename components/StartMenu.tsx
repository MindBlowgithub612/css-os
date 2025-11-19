

import React, { useRef, useEffect } from 'react';
import { AppId } from '../types';
import { APP_DEFINITIONS } from '../constants';

interface StartMenuProps {
    onOpenApp: (appId: AppId) => void;
    onClose: () => void;
    userName: string | null;
}

const StartMenu: React.FC<StartMenuProps> = ({ onOpenApp, onClose, userName }) => {
    const menuRef = useRef<HTMLDivElement>(null);
    const appEntries = Object.values(APP_DEFINITIONS).filter(app => app.showInStartMenu !== false);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                onClose();
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [onClose]);

    return (
        <div ref={menuRef} className="absolute bottom-full mb-2 w-80 bg-slate-800/70 backdrop-blur-xl border border-white/20 rounded-lg shadow-2xl flex flex-col animate-fade-in-up">
            <div className="p-4">
                <h3 className="text-xl font-semibold text-white">Applications</h3>
            </div>
            <div className="flex-grow p-2 overflow-y-auto custom-scrollbar" style={{maxHeight: '400px'}}>
                <div className="grid grid-cols-1 gap-1">
                    {appEntries.map(app => (
                        <button
                            key={app.id}
                            onClick={() => onOpenApp(app.id)}
                            className="flex items-center gap-4 p-3 text-left rounded-md hover:bg-white/10 transition-colors w-full"
                        >
                            <div className="text-white w-6 h-6">{app.icon}</div>
                            <span className="text-white">{app.name}</span>
                        </button>
                    ))}
                </div>
            </div>
            {userName && (
                <div className="p-3 border-t border-white/10 mt-auto flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center font-bold">
                        {userName.charAt(0).toUpperCase()}
                    </div>
                    <span className="font-semibold text-slate-200">Bonjour, {userName}</span>
                </div>
            )}
        </div>
    );
};

export default StartMenu;