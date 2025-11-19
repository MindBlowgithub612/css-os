
import React, { useState } from 'react';
import { WindowInstance } from '../types';

const Notepad: React.FC<{ window: WindowInstance }> = ({ window }) => {
    const [text, setText] = useState('Bienvenue dans le Bloc-notes !\n\nVous pouvez écrire ce que vous voulez ici.');

    return (
        <textarea
            className="w-full h-full bg-transparent text-white p-4 resize-none focus:outline-none custom-scrollbar"
            value={text}
            onChange={(e) => setText(e.target.value)}
            spellCheck="false"
        />
    );
};

export default Notepad;
