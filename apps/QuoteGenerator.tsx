

import React from 'react';
import { WindowInstance } from '../types';

const QuoteGenerator: React.FC<{ window: WindowInstance }> = ({ window }) => {
    const htmlContent = `
        <!DOCTYPE html>
        <html lang="fr">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <style>
                body {
                    margin: 0;
                    font-family: 'Segoe UI', sans-serif;
                    background-color: #0f172a;
                    color: #e2e8f0;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    height: 100vh;
                    padding: 2rem;
                    box-sizing: border-box;
                    text-align: center;
                }
                #quote-box {
                    background-color: #1e293b;
                    padding: 2.5rem;
                    border-radius: 12px;
                    max-width: 600px;
                    box-shadow: 0 10px 25px rgba(0,0,0,0.3);
                    border-left: 5px solid #334155;
                }
                #quote-text {
                    font-size: 1.75rem;
                    font-style: italic;
                    line-height: 1.4;
                    margin-bottom: 1.5rem;
                    color: #cbd5e1;
                }
                #quote-author {
                    font-size: 1.1rem;
                    font-weight: bold;
                    color: #94a3b8;
                    text-align: right;
                    margin-bottom: 2rem;
                }
                #new-quote-btn {
                    background-color: #334155;
                    color: white;
                    border: none;
                    padding: 0.75rem 1.5rem;
                    font-size: 1rem;
                    border-radius: 6px;
                    cursor: pointer;
                    transition: all 0.2s;
                }
                #new-quote-btn:hover {
                    background-color: #475569;
                    transform: translateY(-2px);
                    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
                }
            </style>
        </head>
        <body>
            <div id="quote-box">
                <p id="quote-text"></p>
                <p id="quote-author"></p>
                <button id="new-quote-btn">Nouvelle Citation</button>
            </div>

            <script>
                const quotes = [
                    { text: "La seule façon de faire du bon travail est d'aimer ce que vous faites.", author: "Steve Jobs" },
                    { text: "Le succès, c'est tomber sept fois et se relever huit.", author: "Proverbe japonais" },
                    { text: "Croyez en vous et tout ce que vous êtes. Sachez qu'il y a quelque chose à l'intérieur de vous qui est plus grand que n'importe quel obstacle.", author: "Christian D. Larson" },
                    { text: "Ce n'est pas la plus forte des espèces qui survit, ni la plus intelligente. C'est celle qui est la plus apte à changer.", author: "Charles Darwin" },
                    { text: "Le meilleur moment pour planter un arbre était il y a 20 ans. Le deuxième meilleur moment est maintenant.", author: "Proverbe chinois" },
                    { text: "Votre temps est limité, ne le gâchez pas en menant une existence qui n'est pas la vôtre.", author: "Steve Jobs" },
                    { text: "Le futur appartient à ceux qui croient à la beauté de leurs rêves.", author: "Eleanor Roosevelt" }
                ];

                const quoteTextElem = document.getElementById('quote-text');
                const quoteAuthorElem = document.getElementById('quote-author');
                const newQuoteBtn = document.getElementById('new-quote-btn');

                function getNewQuote() {
                    const randomIndex = Math.floor(Math.random() * quotes.length);
                    const randomQuote = quotes[randomIndex];
                    quoteTextElem.textContent = '"' + randomQuote.text + '"';
                    quoteAuthorElem.textContent = '- ' + randomQuote.author;
                }

                newQuoteBtn.addEventListener('click', getNewQuote);
                
                // Initial quote
                getNewQuote();
            </script>
        </body>
        </html>
    `;

    return (
        <div className="w-full h-full bg-slate-900">
            <iframe
                srcDoc={htmlContent}
                className="w-full h-full border-none"
                title={window.title || 'Citations Inspirantes'}
                sandbox="allow-scripts"
            />
        </div>
    );
};

export default QuoteGenerator;