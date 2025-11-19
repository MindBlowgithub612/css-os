import React from 'react';
import { AppDefinition } from '../types';

interface DesktopIconProps {
  app: AppDefinition;
  isSelected: boolean;
  onSelect: (e: React.MouseEvent) => void;
  onOpen: () => void;
}

const DesktopIcon: React.FC<DesktopIconProps> = ({ app, isSelected, onSelect, onOpen }) => {
  return (
    <button
      onClick={onSelect}
      onDoubleClick={onOpen}
      className={`flex flex-col items-center justify-center w-24 h-24 rounded-lg focus:outline-none transition-colors duration-150 ${
        isSelected ? 'bg-white/20' : 'hover:bg-white/10'
      }`}
      aria-label={app.name}
    >
      <div className="w-10 h-10 text-white drop-shadow-lg">{app.icon}</div>
      <span className="mt-2 text-xs text-white text-center break-words w-full px-1 truncate" style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.7)' }}>
        {app.name}
      </span>
    </button>
  );
};

export default DesktopIcon;