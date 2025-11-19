import React, { useState, useEffect, useContext, useRef } from 'react';
import { AppContext } from '../contexts/AppContext';
import { APP_DEFINITIONS, XMB_STRUCTURE } from '../constants';
import { AppId } from '../types';

const XMB: React.FC = () => {
    const appManager = useContext(AppContext);
    const [selectedCategory, setSelectedCategory] = useState(0);
    const [selectedItem, setSelectedItem] = useState(0);
    const categoryRef = useRef<(HTMLButtonElement | null)[]>([]);
    const itemRef = useRef<(HTMLButtonElement | null)[]>([]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                appManager?.toggleUiMode();
                return;
            }

            // Prevent XMB navigation if we are not in XMB mode
            if (appManager?.uiMode !== 'xmb') {
                return;
            }

            const currentCategory = XMB_STRUCTURE[selectedCategory];
            switch (e.key) {
                case 'ArrowRight':
                    setSelectedCategory(s => (s + 1) % XMB_STRUCTURE.length);
                    setSelectedItem(0);
                    break;
                case 'ArrowLeft':
                    setSelectedCategory(s => (s - 1 + XMB_STRUCTURE.length) % XMB_STRUCTURE.length);
                    setSelectedItem(0);
                    break;
                case 'ArrowDown':
                    if (currentCategory.items.length > 0) {
                        setSelectedItem(s => (s + 1) % currentCategory.items.length);
                    }
                    break;
                case 'ArrowUp':
                    if (currentCategory.items.length > 0) {
                        setSelectedItem(s => (s - 1 + currentCategory.items.length) % currentCategory.items.length);
                    }
                    break;
                case 'Enter':
                     if (appManager && currentCategory.items.length > 0) {
                        const appId = currentCategory.items[selectedItem].appId;
                        appManager.openApp(appId);
                    }
                    break;
                default:
                    break;
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedCategory, selectedItem, appManager]);

    useEffect(() => {
        categoryRef.current[selectedCategory]?.scrollIntoView({
            behavior: 'smooth',
            inline: 'center',
            block: 'nearest'
        });
    }, [selectedCategory]);

    useEffect(() => {
        itemRef.current[selectedItem]?.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
            inline: 'nearest'
        });
    }, [selectedItem]);

    const handleCategoryClick = (index: number) => {
        setSelectedCategory(index);
        setSelectedItem(0);
    };

    const handleItemClick = (appId: AppId, index: number) => {
        setSelectedItem(index);
        if (appManager) {
            appManager.openApp(appId);
        }
    };

    const categoryTranslateX = -selectedCategory * 80; // 80px per category width

    return (
        <div className="fixed inset-0 flex items-center justify-center overflow-hidden z-[1500]">
            <div className="w-full h-full relative">
                {/* Horizontal Category List - Lower Z-index and now clickable */}
                <div 
                    className="absolute left-1/2 top-1/2 transform -translate-y-1/2 transition-transform duration-300 ease-in-out z-[5]"
                    style={{ transform: `translate(calc(-50% + ${categoryTranslateX}px), -50%)` }}
                >
                    <div className="flex items-center">
                        {XMB_STRUCTURE.map((cat, index) => {
                            const isSelected = index === selectedCategory;
                            return (
                                <button
                                    key={cat.name}
                                    ref={el => { categoryRef.current[index] = el; }}
                                    onClick={() => handleCategoryClick(index)}
                                    className={`flex flex-col items-center justify-center w-20 h-20 transition-all duration-200 ${
                                        isSelected ? 'text-white scale-125' : 'text-white/60 scale-90'
                                    }`}
                                >
                                    <div className="w-10 h-10 pointer-events-none">{cat.icon}</div>
                                    <span className="text-xs font-semibold mt-1 pointer-events-none">{cat.name}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Vertical Item List - Higher Z-index ensures it's on top and clickable */}
                <div 
                    className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 ease-in-out z-[10]"
                    style={{ transform: `translate(-50%, calc(-50% + ${-selectedItem * 60 + 80}px))` }}
                >
                    {XMB_STRUCTURE[selectedCategory].items.map((item, index) => {
                        const appDef = APP_DEFINITIONS[item.appId];
                        const isSelected = index === selectedItem;
                        return (
                            <button
                                key={item.appId}
                                ref={el => { itemRef.current[index] = el; }}
                                className={`flex items-center gap-4 w-64 h-[60px] px-4 rounded-lg transition-all duration-200 ${
                                    isSelected ? 'bg-white/90 text-black scale-105' : 'bg-black/30 text-white'
                                }`}
                                onClick={() => handleItemClick(item.appId, index)}
                            >
                                <div className={`w-8 h-8 transition-transform duration-200 ${isSelected ? 'scale-110' : ''}`}>
                                    {appDef.icon}
                                </div>
                                <span className="font-semibold">{appDef.name}</span>
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default XMB;