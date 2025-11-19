import React, { useState, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { APP_DEFINITIONS } from '../constants';
import DesktopIcon from './DesktopIcon';
import { AppId, AppDefinition } from '../types';

const Desktop: React.FC = () => {
    const appManager = useContext(AppContext);
    const [selectedId, setSelectedId] = useState<AppId | null>(null);

    const pinnedApps: AppDefinition[] = Object.values(APP_DEFINITIONS).filter(app => app.pinned);

    const handleSelect = (e: React.MouseEvent, appId: AppId) => {
        e.stopPropagation(); // Empêche le clic sur le bureau de se déclencher
        setSelectedId(appId);
    };

    const handleOpen = (appId: AppId) => {
        if (appManager) {
            appManager.openApp(appId);
        }
        setSelectedId(null);
    };
    
    const handleDesktopClick = () => {
        setSelectedId(null);
    };

    return (
        <div 
            className="absolute inset-0 h-full w-full p-4"
            onClick={handleDesktopClick}
        >
            <div className="flex flex-col flex-wrap gap-2 content-start h-full">
                {pinnedApps.map(app => (
                    <DesktopIcon
                        key={app.id}
                        app={app}
                        isSelected={selectedId === app.id}
                        onSelect={(e) => handleSelect(e, app.id)}
                        onOpen={() => handleOpen(app.id)}
                    />
                ))}
            </div>
        </div>
    );
};

export default Desktop;
