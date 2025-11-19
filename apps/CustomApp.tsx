import React from 'react';
import { WindowInstance } from '../types';

const CustomApp: React.FC<{ window: WindowInstance }> = ({ window }) => {
    const htmlContent = window.data?.html || '<p>Erreur: Contenu de l\'application introuvable.</p>';

    return (
        <div className="w-full h-full bg-white">
            <iframe
                srcDoc={htmlContent}
                className="w-full h-full border-none"
                title={window.title || 'Application personnalisée'}
                sandbox="allow-scripts allow-forms"
            />
        </div>
    );
};

export default CustomApp;
