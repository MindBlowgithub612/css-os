import React, { useState, useRef, useEffect, useCallback, useContext } from 'react';
import { askGemini } from '../services/geminiService';
import { AppContext } from '../contexts/AppContext';
import { AppId, WindowInstance } from '../types';

interface Line {
    type: 'input' | 'output' | 'error' | 'system';
    text: string;
}

const Terminal: React.FC<{ window: WindowInstance }> = ({ window }) => {
    const [lines, setLines] = useState<Line[]>([
        { type: 'system', text: 'Simulateur de Terminal v1.0' },
        { type: 'system', text: 'Tapez "help" pour voir la liste des commandes.' },
    ]);
    const [input, setInput] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const endOfLinesRef = useRef<HTMLDivElement>(null);
    const appManager = useContext(AppContext);

    useEffect(() => {
        endOfLinesRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [lines]);

    const handleCommand = useCallback(async (command: string) => {
        const [cmd, ...args] = command.trim().split(' ');
        let output: Line;

        switch (cmd.toLowerCase()) {
            case 'help':
                output = { type: 'output', text: 'Commandes disponibles : help, clear, date, echo, ask, cssver' };
                break;
            case 'clear':
                setLines([]);
                return;
            case 'date':
                output = { type: 'output', text: new Date().toLocaleString('fr-FR') };
                break;
            case 'echo':
                output = { type: 'output', text: args.join(' ') };
                break;
            case 'cssver':
                if (appManager) {
                    appManager.openApp(AppId.ABOUT);
                    return; // No output line needed
                } else {
                     output = { type: 'error', text: 'Impossible de lancer l\'application.' };
                }
                break;
            case 'ask':
                setIsProcessing(true);
                const question = args.join(' ');
                if (!question) {
                    output = { type: 'error', text: 'Usage: ask <votre question>' };
                    setIsProcessing(false);
                } else {
                    const answer = await askGemini(question);
                    output = { type: 'output', text: answer };
                    setIsProcessing(false);
                }
                break;
            case '':
                return;
            default:
                output = { type: 'error', text: `Commande non reconnue : ${cmd}` };
                break;
        }
        setLines(prev => [...prev, output]);
    }, [appManager]);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && !isProcessing) {
            const currentInput = input.trim();
            setLines(prev => [...prev, { type: 'input', text: `$ ${currentInput}` }]);
            setInput('');
            handleCommand(currentInput);
        }
    };

    return (
        <div className="w-full h-full bg-black/80 text-white font-mono text-sm p-2 flex flex-col custom-scrollbar overflow-y-auto">
            <div className="flex-grow">
                {lines.map((line, index) => (
                    <div key={index} className={ line.type === 'input' || line.type === 'system' ? 'text-slate-400' : 'text-white'}>
                        {line.type === 'error' ? `Erreur: ${line.text}` : line.text}
                    </div>
                ))}
                {isProcessing && <div className="text-slate-400 animate-pulse">IA est en train de réfléchir...</div>}
                <div ref={endOfLinesRef} />
            </div>
            <div className="flex items-center">
                <span className="text-slate-400 mr-2">$</span>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="bg-transparent border-none text-white w-full focus:outline-none"
                    disabled={isProcessing}
                    autoFocus
                />
            </div>
        </div>
    );
};

export default Terminal;