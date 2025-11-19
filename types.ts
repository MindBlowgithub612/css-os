import React from 'react';

export enum AppId {
    NOTEPAD = 'notepad',
    TERMINAL = 'terminal',
    SETTINGS = 'settings',
    BROWSER = 'browser',
    IMAGE_VIEWER = 'image_viewer',
    ABOUT = 'about',
    STORE = 'store',
    CUSTOM = 'custom',
    CALCULATOR = 'calculator',
    PALETTE = 'palette',
    QUOTES = 'quotes',
    VM = 'vm',
}

export interface AppDefinition {
    id: AppId;
    name: string;
    icon: React.ReactNode;
    component: React.FC<{ window: WindowInstance }>;
    pinned?: boolean;
    showInStartMenu?: boolean;
}

export interface WindowInstance {
    id: string;
    appId: AppId;
    zIndex: number;
    position: { x: number; y: number };
    size: { width: number; height: number };
    minimized: boolean;
    title?: string;
    isResizable?: boolean;
    isMaximizable?: boolean;
    data?: any; // For custom app data like HTML code
}

export interface GeneratedApp {
    appName: string;
    appDescription: string;
    appCode: string;
}
