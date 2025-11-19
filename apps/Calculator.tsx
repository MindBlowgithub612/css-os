import React from 'react';
import { WindowInstance } from '../types';

const Calculator: React.FC<{ window: WindowInstance }> = ({ window }) => {
    const htmlContent = `
        <!DOCTYPE html>
        <html lang="fr">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <style>
                :root {
                    --bg-color: #1e293b;
                    --display-bg: #0f172a;
                    --btn-bg: #334155;
                    --btn-hover: #475569;
                    --operator-bg: #475569;
                    --operator-hover: #5a6b82;
                    --equal-bg: #475569;
                    --equal-hover: #5a6b82;
                    --text-color: #f8fafc;
                }
                body {
                    margin: 0;
                    font-family: sans-serif;
                    background-color: var(--bg-color);
                    color: var(--text-color);
                    display: flex;
                    flex-direction: column;
                    height: 100vh;
                    overflow: hidden;
                }
                .calculator {
                    display: flex;
                    flex-direction: column;
                    height: 100%;
                    width: 100%;
                }
                #display {
                    background-color: var(--display-bg);
                    padding: 20px;
                    text-align: right;
                    font-size: 2.5rem;
                    font-weight: bold;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                    flex-shrink: 0;
                    border-bottom: 2px solid #000;
                }
                .buttons {
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                    gap: 1px;
                    background-color: #000;
                    flex-grow: 1;
                }
                .btn {
                    background-color: var(--btn-bg);
                    border: none;
                    font-size: 1.5rem;
                    color: var(--text-color);
                    cursor: pointer;
                    transition: background-color 0.2s;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .btn:hover {
                    background-color: var(--btn-hover);
                }
                .btn.operator {
                    background-color: var(--operator-bg);
                }
                .btn.operator:hover {
                    background-color: var(--operator-hover);
                }
                .btn.clear {
                    grid-column: span 2;
                }
                 .btn.equal {
                    background-color: var(--equal-bg);
                    grid-column: span 2;
                }
                .btn.equal:hover {
                    background-color: var(--equal-hover);
                }
            </style>
        </head>
        <body>
            <div class="calculator">
                <div id="display">0</div>
                <div class="buttons">
                    <button class="btn clear" id="clear">C</button>
                    <button class="btn operator" value="/">/</button>
                    <button class="btn operator" value="*">*</button>
                    <button class="btn" value="7">7</button>
                    <button class="btn" value="8">8</button>
                    <button class="btn" value="9">9</button>
                    <button class="btn operator" value="-">-</button>
                    <button class="btn" value="4">4</button>
                    <button class="btn" value="5">5</button>
                    <button class="btn" value="6">6</button>
                    <button class="btn operator" value="+">+</button>
                    <button class="btn" value="1">1</button>
                    <button class="btn" value="2">2</button>
                    <button class="btn" value="3">3</button>
                    <button class="btn equal" id="equal">=</button>
                    <button class="btn" value="0" style="grid-column: span 2;">0</button>
                    <button class="btn" value=".">.</button>
                </div>
            </div>
            <script>
                const display = document.getElementById('display');
                const buttons = document.querySelectorAll('.btn');
                let currentInput = '';
                let shouldResetDisplay = false;

                buttons.forEach(button => {
                    button.addEventListener('click', () => {
                        const value = button.value;

                        if (button.id === 'clear') {
                            currentInput = '';
                            display.textContent = '0';
                            return;
                        }

                        if (button.id === 'equal') {
                            try {
                                // Avoid security risks with eval
                                const safeEval = new Function('return ' + currentInput);
                                const result = safeEval();
                                display.textContent = Number.isFinite(result) ? result : 'Erreur';
                                currentInput = result.toString();
                                shouldResetDisplay = true;
                            } catch (error) {
                                display.textContent = 'Erreur';
                                currentInput = '';
                                shouldResetDisplay = true;
                            }
                            return;
                        }
                        
                        if (shouldResetDisplay) {
                            currentInput = '';
                            shouldResetDisplay = false;
                        }

                        if (currentInput === '0' && value !== '.') {
                           currentInput = '';
                        }
                        
                        currentInput += value;
                        display.textContent = currentInput;
                    });
                });
            </script>
        </body>
        </html>
    `;

    return (
        <div className="w-full h-full bg-slate-900">
            <iframe
                srcDoc={htmlContent}
                className="w-full h-full border-none"
                title={window.title || 'Calculatrice'}
                sandbox="allow-scripts"
            />
        </div>
    );
};

export default Calculator;