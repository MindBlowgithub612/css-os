import React from 'react';
import { AppId } from '../types';

export interface AppManager {
    openApp: (appId: AppId) => void;
    closeApp: (windowId: string) => void;
    installApp: (name: string, html: string) => void;
    uiMode: 'desktop' | 'xmb';
    toggleUiMode: () => void;
}

export const AppContext = React.createContext<AppManager | null>(null);