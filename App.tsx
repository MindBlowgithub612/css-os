
import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { AppId, WindowInstance } from './types';
import { APP_DEFINITIONS } from './constants';
import Taskbar from './components/Taskbar';
import Window from './components/Window';
import OOBE from './components/OOBE';
import BootScreen from './components/BootScreen';
import { AppContext } from './contexts/AppContext';
import Desktop from './components/Desktop';
import XMB from './components/XMB';
import AuroraBackground from './components/AuroraBackground';

const getAppDefaultSize = (appId: AppId) => {
    switch (appId) {
        case AppId.STORE:
            return { width: 700, height: 600 };
        case AppId.CALCULATOR:
            return { width: 320, height: 480 };
        case AppId.PALETTE:
            return { width: 400, height: 500 };
         case AppId.QUOTES:
            return { width: 500, height: 300 };
        case AppId.VM:
            return { width: 600, height: 400 };
        default:
            return { width: 640, height: 480 };
    }
}

const App: React.FC = () => {
    const [isBooting, setIsBooting] = useState<boolean>(true);
    // OOBE State
    const [isOobeComplete, setIsOobeComplete] = useState<boolean>(() => localStorage.getItem('oobeCompleted') === 'true');
    const [userName, setUserName] = useState<string | null>(() => localStorage.getItem('userName'));
    
    const [uiMode, setUiMode] = useState<'desktop' | 'xmb'>(() => (localStorage.getItem('uiMode') as 'desktop' | 'xmb') || 'desktop');
    const [windows, setWindows] = useState<WindowInstance[]>([]);
    const [nextZIndex, setNextZIndex] = useState<number>(10);

    const handleOobeComplete = (name: string, lang: 'fr' | 'en') => {
        localStorage.setItem('oobeCompleted', 'true');
        localStorage.setItem('userName', name);
        localStorage.setItem('userLang', lang);
        setUserName(name);
        setIsOobeComplete(true);
    };

    const toggleUiMode = useCallback(() => {
        setUiMode(prevMode => {
            const newMode = prevMode === 'desktop' ? 'xmb' : 'desktop';
            localStorage.setItem('uiMode', newMode);
            if (newMode === 'xmb') {
                setWindows([]); // Close all windows when entering XMB
            }
            return newMode;
        });
    }, []);

    const openApp = useCallback((appId: AppId) => {
        const appDef = APP_DEFINITIONS[appId];
        if (!appDef) return;

        const isDialog = appId === AppId.ABOUT;
        const isCalculator = appId === AppId.CALCULATOR;

        const newWindow: WindowInstance = {
            id: `${appId}-${Date.now()}`,
            appId,
            zIndex: nextZIndex + (isDialog ? 500 : 0),
            position: isDialog 
                ? { x: window.innerWidth / 2 - 200, y: window.innerHeight / 2 - 175 }
                : { x: Math.random() * 200 + 50, y: Math.random() * 200 + 50 },
            size: isDialog ? { width: 400, height: 350 } : getAppDefaultSize(appId),
            minimized: false,
            title: appDef.name,
            isResizable: !isDialog && !isCalculator,
            isMaximizable: !isDialog && !isCalculator,
        };
        
        if (uiMode === 'xmb') {
            toggleUiMode();
        }

        setWindows(prev => [...prev, newWindow]);
        setNextZIndex(prev => prev + 1);
    }, [nextZIndex, uiMode, toggleUiMode]);

    const closeApp = useCallback((windowId: string) => {
        setWindows(prev => prev.filter(win => win.id !== windowId));
    }, []);

    const installApp = useCallback((appName: string, html: string) => {
        const customAppDef = APP_DEFINITIONS[AppId.CUSTOM];
        if (!customAppDef) return;

        const newWindow: WindowInstance = {
            id: `${AppId.CUSTOM}-${Date.now()}`,
            appId: AppId.CUSTOM,
            zIndex: nextZIndex,
            position: { x: Math.random() * 200 + 50, y: Math.random() * 200 + 50 },
            size: { width: 500, height: 400 },
            minimized: false,
            title: appName,
            isResizable: true,
            isMaximizable: true,
            data: { html },
        };
        
        setWindows(prev => [...prev, newWindow]);
        setNextZIndex(prev => prev + 1);
        
    }, [nextZIndex]);

    const bringToFront = useCallback((windowId: string) => {
        setWindows(prev =>
            prev.map(win =>
                win.id === windowId
                    ? { ...win, zIndex: nextZIndex + 1 }
                    : win
            )
        );
        setNextZIndex(prev => prev + 1);
    }, [nextZIndex]);

    const toggleMinimize = useCallback((windowId: string) => {
        setWindows(prev =>
            prev.map(win => {
                if (win.id === windowId) {
                    if (win.minimized) {
                        // Bring to front when un-minimizing
                        bringToFront(windowId);
                        return { ...win, minimized: false };
                    }
                    return { ...win, minimized: true };
                }
                return win;
            })
        );
    }, [bringToFront]);

    const contextValue = useMemo(() => ({
        openApp,
        closeApp,
        installApp,
        uiMode,
        toggleUiMode,
    }), [openApp, closeApp, installApp, uiMode, toggleUiMode]);

    useEffect(() => {
        const handleBoot = setTimeout(() => setIsBooting(false), 3500);
        return () => clearTimeout(handleBoot);
    }, []);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            // Check for Command+X on Mac or Ctrl+X on Windows/Linux
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'x') {
                e.preventDefault(); // Prevent the default "cut" action
                toggleUiMode();
            }
        };

        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [toggleUiMode]);


    const renderUI = () => {
        if (isBooting) {
            return <BootScreen onComplete={() => setIsBooting(false)} />;
        }
        if (!isOobeComplete) {
            return <OOBE onComplete={handleOobeComplete} />;
        }
        
        const content = uiMode === 'xmb' ? (
            <XMB />
        ) : (
             <>
                <Desktop />
                {windows.map(win => (
                    !win.minimized && (
                        <Window
                            key={win.id}
                            instance={win}
                            onClose={() => closeApp(win.id)}
                            onMinimize={() => toggleMinimize(win.id)}
                            onFocus={() => bringToFront(win.id)}
                            onUpdate={(updates) => {
                                setWindows(prev => prev.map(w => w.id === win.id ? { ...w, ...updates } : w));
                            }}
                        >
                            {React.createElement(APP_DEFINITIONS[win.appId].component, { window: win })}
                        </Window>
                    )
                ))}
                <Taskbar 
                    onOpenApp={openApp} 
                    openWindows={windows}
                    onToggleMinimize={toggleMinimize}
                    userName={userName} 
                />
            </>
        );

        return (
            <>
                <AuroraBackground />
                {content}
            </>
        );
    };

    return (
        <AppContext.Provider value={contextValue}>
            {renderUI()}
        </AppContext.Provider>
    );
};

export default App;