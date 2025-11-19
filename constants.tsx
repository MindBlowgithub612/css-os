
import React from 'react';
import { AppDefinition, AppId } from './types';
import Notepad from './apps/Notepad';
import Terminal from './apps/Terminal';
import Settings from './apps/Settings';
import Browser from './apps/Browser';
import ImageViewer from './apps/ImageViewer';
import About from './apps/About';
import Store from './apps/Store';
import CustomApp from './apps/CustomApp';
import Calculator from './apps/Calculator';
import PaletteGenerator from './apps/PaletteGenerator';
import QuoteGenerator from './apps/QuoteGenerator';
import VM from './apps/VM';

// Icons
export const NotepadIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" /></svg>;
export const TerminalIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" /></svg>;
export const SettingsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-1.007 1.11-.11.55.897.09 1.993-.424 2.593-.514.602-1.559.525-1.996.002a1.875 1.875 0 01.31-2.485zM12 15.75a3.75 3.75 0 100-7.5 3.75 3.75 0 000 7.5z" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" /></svg>;
export const BrowserIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 3.75a9 9 0 100 16.5 9 9 0 000-16.5zM19.5 12a7.5 7.5 0 11-15 0 7.5 7.5 0 0115 0z" /></svg>;
export const ImageViewerIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" /></svg>;
export const StartIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" className={className}>
        <path fillRule="evenodd" d="M2 4.25A2.25 2.25 0 014.25 2h4.5A2.25 2.25 0 0111 4.25v4.5A2.25 2.25 0 018.75 11h-4.5A2.25 2.25 0 012 8.75v-4.5z" clipRule="evenodd" fill="#0ea5e9" />
        <path fillRule="evenodd" d="M13 4.25a2.25 2.25 0 00-2.25 2.25v4.5a2.25 2.25 0 002.25 2.25h4.5A2.25 2.25 0 0019.75 11v-4.5A2.25 2.25 0 0017.5 4.25h-4.5z" clipRule="evenodd" fill="#06b6d4" />
        <path fillRule="evenodd" d="M2 13a2.25 2.25 0 012.25-2.25h4.5a2.25 2.25 0 012.25 2.25v4.5A2.25 2.25 0 018.75 19.75h-4.5A2.25 2.25 0 012 17.5v-4.5z" clipRule="evenodd" fill="#14b8a6" />
        <path fillRule="evenodd" d="M13 13a2.25 2.25 0 00-2.25 2.25v4.5a2.25 2.25 0 002.25 2.25h4.5a2.25 2.25 0 002.25-2.25v-4.5a2.25 2.25 0 00-2.25-2.25h-4.5z" clipRule="evenodd" fill="#10b981" />
    </svg>
);
export const AboutIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>;
export const StoreIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21m-4.5 0H2.25a.75.75 0 0 1-.75-.75v-12a.75.75 0 0 1 .75-.75h19.5a.75.75 0 0 1 .75.75v12a.75.75 0 0 1-.75.75m-4.5 0v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21m-4.5 0h.008v.008H7.5V21Zm3.75 0h.008v.008h-.008V21Zm-7.5 0h.008v.008H3.75V21Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 12h19.5" /></svg>;
export const CustomAppIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" /></svg>;
export const CalculatorIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 15.75V18m-7.5-6.75h.008v.008H8.25v-.008Zm0 3h.008v.008H8.25v-.008Zm0 3h.008v.008H8.25v-.008Zm3-6h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Zm3-6h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008ZM12 6.75h.008v.008H12V6.75Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h12A2.25 2.25 0 0 0 20.25 14.25V3.75A2.25 2.25 0 0 0 18 1.5H6A2.25 2.25 0 0 0 3.75 3.75Z" /></svg>;
export const PaletteIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M4.098 19.902a3.75 3.75 0 0 0 5.304 0l6.401-6.402a3.75 3.75 0 0 0-5.304-5.304L4.098 14.6c-1.452 1.451-1.452 3.853 0 5.304Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12c0-1.232-.401-2.396-1.071-3.327A9.011 9.011 0 0 0 15.08 6.673c-.569-.32-1.18-.54-1.815-.662a9.04 9.04 0 0 0-2.53.023A9.01 9.01 0 0 0 6.673 9.416c-.32.569-.54 1.18-.662 1.815a9.04 9.04 0 0 0 .023 2.53c.122.635.342 1.246.662 1.815.342.607.753 1.157 1.226 1.63.473.474 1.023.884 1.63 1.226.635.122 1.246.342 1.815.662a9.04 9.04 0 0 0 2.53.023c.635-.122 1.246-.342 1.815-.662a9.01 9.01 0 0 0 3.416-3.416c.32-.569.54-1.18.662-1.815a9.04 9.04 0 0 0-.023-2.53c-.122-.635-.342-1.246-.662-1.815Zm-6.429 2.927a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" /></svg>;
export const QuoteIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.761 9.761 0 0 1-2.541-.358m-4.002 0c-.034.026-.067.055-.1.085l-2.14 2.141a.75.75 0 0 1-1.06-1.06l2.14-2.141c.03-.031.059-.062.086-.094A9.757 9.757 0 0 1 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" /></svg>;
export const VMIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25A2.25 2.25 0 015.25 3h9.75a2.25 2.25 0 012.25 2.25z" /><path strokeLinecap="round" strokeLinejoin="round" d="M9.75 8.25l-1.5 1.5 1.5 1.5" /><path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25h3.375" /></svg>;
export const GeminiIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm-1.89 4.3a.6.6 0 0 1 .6-.6h2.58a.6.6 0 0 1 .6.6v2.58a.6.6 0 0 1-.6.6h-2.58a.6.6 0 0 1-.6-.6Z M17.7 10.11a.6.6 0 0 1 .6.6v2.58a.6.6 0 0 1-.6.6h-2.58a.6.6 0 0 1-.6-.6v-2.58a.6.6 0 0 1 .6-.6Z M8.87 12a3.13 3.13 0 1 1 3.13 3.13A3.13 3.13 0 0 1 8.87 12Z"/></svg>;
export const GameIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 21l5.25-11.25L21 21m-9-3.75h.008v.008H12v-.008ZM6.375 21V9.75L3 14.25l3.375 6.75Zm11.25 0a2.25 2.25 0 0 0 2.25-2.25v-3.375a2.25 2.25 0 0 0-2.25-2.25H3.375A2.25 2.25 0 0 0 1.125 9.75v3.375c0 1.24 1.01 2.25 2.25 2.25H17.625Z" /></svg>;


export const XMB_STRUCTURE = [
    {
        name: 'Paramètres',
        icon: <SettingsIcon />,
        items: [
            { appId: AppId.SETTINGS },
        ]
    },
    {
        name: 'Jeux',
        icon: <GameIcon />,
        items: [
            { appId: AppId.VM },
        ]
    },
    {
        name: 'Applications',
        icon: <CustomAppIcon />,
        items: [
            { appId: AppId.NOTEPAD },
            { appId: AppId.TERMINAL },
            { appId: AppId.CALCULATOR },
            { appId: AppId.BROWSER },
            { appId: AppId.IMAGE_VIEWER },
            { appId: AppId.PALETTE },
            { appId: AppId.QUOTES },
        ]
    },
    {
        name: 'Système',
        icon: <StartIcon />,
        items: [
            { appId: AppId.STORE },
            { appId: AppId.ABOUT },
        ]
    }
];

// App Definitions
export const APP_DEFINITIONS: Record<string, AppDefinition> = {
    [AppId.NOTEPAD]: { id: AppId.NOTEPAD, name: 'Bloc-notes', icon: <NotepadIcon />, component: Notepad, pinned: true, showInStartMenu: true },
    [AppId.TERMINAL]: { id: AppId.TERMINAL, name: 'Terminal', icon: <TerminalIcon />, component: Terminal, pinned: true, showInStartMenu: true },
    [AppId.CALCULATOR]: { id: AppId.CALCULATOR, name: 'Calculatrice', icon: <CalculatorIcon />, component: Calculator, pinned: true, showInStartMenu: true },
    [AppId.BROWSER]: { id: AppId.BROWSER, name: 'Navigateur', icon: <BrowserIcon />, component: Browser, pinned: true, showInStartMenu: true },
    [AppId.IMAGE_VIEWER]: { id: AppId.IMAGE_VIEWER, name: 'Visionneuse d\'images', icon: <ImageViewerIcon />, component: ImageViewer, pinned: true, showInStartMenu: true },
    [AppId.STORE]: { id: AppId.STORE, name: 'cssSTORE', icon: <StoreIcon />, component: Store, pinned: true, showInStartMenu: true },
    [AppId.PALETTE]: { id: AppId.PALETTE, name: 'Générateur de Palette', icon: <PaletteIcon />, component: PaletteGenerator, showInStartMenu: true },
    [AppId.QUOTES]: { id: AppId.QUOTES, name: 'Citations Inspirantes', icon: <QuoteIcon />, component: QuoteGenerator, showInStartMenu: true },
    [AppId.VM]: { id: AppId.VM, name: 'DOSBox', icon: <VMIcon />, component: VM, showInStartMenu: true },
    [AppId.SETTINGS]: { id: AppId.SETTINGS, name: 'Paramètres', icon: <SettingsIcon />, component: Settings, showInStartMenu: true },
    [AppId.ABOUT]: { id: AppId.ABOUT, name: 'À propos de cssOS', icon: <AboutIcon />, component: About, showInStartMenu: true },
    [AppId.CUSTOM]: { id: AppId.CUSTOM, name: 'App Personnalisée', icon: <CustomAppIcon />, component: CustomApp, showInStartMenu: false },
};
