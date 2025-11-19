import React from 'react';

const WaveBackground: React.FC = () => {
    const waveStyle: React.CSSProperties = {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        backgroundColor: '#0a192f',
        overflow: 'hidden',
    };

    const wavePseudoElementStyle = `
        .wave-container::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 200%;
            height: 200%;
            background: radial-gradient(circle at 25% 25%, rgba(0, 150, 255, 0.2) 0%, rgba(0, 150, 255, 0) 50%),
                        radial-gradient(circle at 75% 75%, rgba(100, 200, 255, 0.15) 0%, rgba(100, 200, 255, 0) 40%);
            animation: wave-animation 20s linear infinite;
            transform-origin: center center;
        }

        @keyframes wave-animation {
            0% {
                transform: translate(0, 0) rotate(0deg);
            }
            25% {
                transform: translate(-10%, -10%) rotate(90deg);
            }
            50% {
                transform: translate(0, -20%) rotate(180deg);
            }
            75% {
                transform: translate(10%, -10%) rotate(270deg);
            }
            100% {
                transform: translate(0, 0) rotate(360deg);
            }
        }
    `;

    return (
        <>
            <style>{wavePseudoElementStyle}</style>
            <div style={waveStyle} className="wave-container" />
        </>
    );
};

export default WaveBackground;