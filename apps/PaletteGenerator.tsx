import React from 'react';
import { WindowInstance } from '../types';

const PaletteGenerator: React.FC<{ window: WindowInstance }> = ({ window }) => {
    const htmlContent = `
        <!DOCTYPE html>
        <html lang="fr">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <style>
                body {
                    margin: 0;
                    font-family: sans-serif;
                    background-color: #1e293b;
                    color: #f8fafc;
                    display: flex;
                    flex-direction: column;
                    height: 100vh;
                }
                header {
                    padding: 1.5rem;
                    text-align: center;
                    background-color: #0f172a;
                }
                h1 {
                    margin: 0;
                    font-size: 1.5rem;
                }
                button {
                    background-color: #334155;
                    color: white;
                    border: none;
                    padding: 0.75rem 1.5rem;
                    font-size: 1rem;
                    border-radius: 6px;
                    cursor: pointer;
                    transition: background-color 0.2s;
                    margin-top: 1rem;
                }
                button:hover {
                    background-color: #475569;
                }
                main {
                    display: flex;
                    flex-grow: 1;
                }
                .color-strip {
                    flex-grow: 1;
                    display: flex;
                    flex-direction: column;
                    justify-content: flex-end;
                    align-items: center;
                    padding: 1rem;
                    transition: background-color 0.5s;
                }
                .hex-code {
                    background-color: rgba(0,0,0,0.5);
                    padding: 0.5rem 1rem;
                    border-radius: 4px;
                    font-family: monospace;
                    font-size: 1.1rem;
                    cursor: pointer;
                }
                 .hex-code:active {
                    transform: scale(0.95);
                }
            </style>
        </head>
        <body>
            <header>
                <h1>Générateur de Palette</h1>
                <button id="generate-btn">Générer une nouvelle palette</button>
            </header>
            <main id="palette-container">
            </main>

            <script>
                const paletteContainer = document.getElementById('palette-container');
                const generateBtn = document.getElementById('generate-btn');

                function generateRandomColor() {
                    return '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
                }

                function generatePalette() {
                    paletteContainer.innerHTML = '';
                    for (let i = 0; i < 5; i++) {
                        const color = generateRandomColor();
                        const strip = document.createElement('div');
                        strip.className = 'color-strip';
                        strip.style.backgroundColor = color;
                        
                        const hexCode = document.createElement('div');
                        hexCode.className = 'hex-code';
                        hexCode.textContent = color.toUpperCase();
                        
                        hexCode.addEventListener('click', () => {
                            navigator.clipboard.writeText(color);
                            hexCode.textContent = 'Copié !';
                            setTimeout(() => { hexCode.textContent = color.toUpperCase(); }, 1000);
                        });
                        
                        strip.appendChild(hexCode);
                        paletteContainer.appendChild(strip);
                    }
                }

                generateBtn.addEventListener('click', generatePalette);
                
                // Initial generation
                generatePalette();
            </script>
        </body>
        </html>
    `;

    return (
        <div className="w-full h-full bg-slate-900">
            <iframe
                srcDoc={htmlContent}
                className="w-full h-full border-none"
                title={window.title || 'Générateur de Palette'}
                sandbox="allow-scripts"
            />
        </div>
    );
};

export default PaletteGenerator;