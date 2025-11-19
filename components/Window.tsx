import React, { useState, useRef, useCallback, useEffect } from 'react';
import { WindowInstance } from '../types';
import { APP_DEFINITIONS } from '../constants';

interface WindowProps {
    instance: WindowInstance;
    onClose: () => void;
    onMinimize: () => void;
    onFocus: () => void;
    onUpdate: (updates: Partial<WindowInstance>) => void;
    children: React.ReactNode;
}

const Window: React.FC<WindowProps> = ({ instance, onClose, onMinimize, onFocus, onUpdate, children }) => {
    const { isResizable = true, isMaximizable = true } = instance;

    const [isDragging, setIsDragging] = useState(false);
    const [isResizing, setIsResizing] = useState(false);
    const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
    const [isMaximized, setIsMaximized] = useState(false);
    const lastPosition = useRef(instance.position);
    const lastSize = useRef(instance.size);

    const handleMouseDownDrag = (e: React.MouseEvent<HTMLDivElement>) => {
        if (isMaximized) return;
        onFocus();
        setIsDragging(true);
        setDragOffset({
            x: e.clientX - instance.position.x,
            y: e.clientY - instance.position.y,
        });
    };

    const handleMouseDownResize = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!isResizable) return;
        onFocus();
        setIsResizing(true);
        e.stopPropagation();
    };

    const handleMouseMove = useCallback((e: MouseEvent) => {
        if (isDragging) {
            onUpdate({
                position: {
                    x: e.clientX - dragOffset.x,
                    y: e.clientY - dragOffset.y,
                },
            });
        }
        if (isResizing) {
            onUpdate({
                size: {
                    width: Math.max(300, e.clientX - instance.position.x),
                    height: Math.max(200, e.clientY - instance.position.y),
                },
            });
        }
    }, [isDragging, isResizing, dragOffset, instance.position.x, instance.position.y, onUpdate]);

    const handleMouseUp = useCallback(() => {
        setIsDragging(false);
        setIsResizing(false);
    }, []);

    useEffect(() => {
        if (isDragging || isResizing) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
        }
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isDragging, isResizing, handleMouseMove, handleMouseUp]);

    const toggleMaximize = () => {
        if (!isMaximizable) return;
        if (isMaximized) {
            onUpdate({ position: lastPosition.current, size: lastSize.current });
        } else {
            lastPosition.current = instance.position;
            lastSize.current = instance.size;
            onUpdate({
                position: { x: 0, y: 0 },
                size: { width: window.innerWidth, height: window.innerHeight - 48 }, // 48px for taskbar
            });
        }
        setIsMaximized(!isMaximized);
    };

    const appDef = APP_DEFINITIONS[instance.appId];
    
    const windowClasses = `
        fixed flex flex-col
        bg-slate-800/50 backdrop-blur-xl border border-white/20 text-white
        rounded-lg shadow-2xl
        transition-all duration-200 ease-out
        ${isMaximized ? 'rounded-none' : ''}
        ${isDragging ? 'opacity-80' : ''}
    `;

    return (
        <div
            style={{
                left: `${instance.position.x}px`,
                top: `${instance.position.y}px`,
                width: `${instance.size.width}px`,
                height: `${instance.size.height}px`,
                zIndex: instance.zIndex,
            }}
            className={windowClasses}
            onMouseDown={onFocus}
        >
            {/* Title Bar */}
            <header
                className="flex items-center justify-between h-8 px-2 bg-black/30 rounded-t-lg cursor-grab active:cursor-grabbing"
                onMouseDown={handleMouseDownDrag}
                onDoubleClick={toggleMaximize}
            >
                <div className="flex items-center gap-2 text-sm pointer-events-none">
                    <div className="w-4 h-4 text-white">{appDef.icon}</div>
                    <span>{instance.title}</span>
                </div>
                <div className="flex items-center gap-1 cursor-default" onMouseDown={(e) => e.stopPropagation()}>
                    <button onClick={onMinimize} className="w-6 h-6 rounded flex items-center justify-center hover:bg-white/20">_</button>
                    {isMaximizable && (
                        <button onClick={toggleMaximize} className="w-6 h-6 rounded flex items-center justify-center hover:bg-white/20">
                            <div className="w-3 h-3 border border-white"></div>
                        </button>
                    )}
                    <button onClick={onClose} className="w-6 h-6 rounded flex items-center justify-center hover:bg-red-500">✕</button>
                </div>
            </header>

            {/* Content */}
            <main className="flex-grow p-2 overflow-hidden bg-transparent">
                <div className="w-full h-full bg-slate-900/60 rounded-sm">
                    {children}
                </div>
            </main>

            {/* Resizer */}
            {!isMaximized && isResizable && (
                 <div
                    className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize"
                    onMouseDown={handleMouseDownResize}
                >
                    <svg className="w-full h-full text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 20l16-16m0 16L4 4" />
                    </svg>
                </div>
            )}
        </div>
    );
};

export default Window;