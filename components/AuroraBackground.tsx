
import React from 'react';

const AuroraBackground: React.FC = () => {
    const backgroundStyle: React.CSSProperties = {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        backgroundImage: `url('https://images.unsplash.com/photo-1531366936337-7c912a4589a7?q=80&w=2070&auto=format&fit=crop')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        filter: 'brightness(0.7)', // Assombrit légèrement l'image pour que l'interface reste lisible
    };

    return <div style={backgroundStyle} aria-label="Arrière-plan d'une aurore boréale" role="img" />;
};

export default AuroraBackground;
