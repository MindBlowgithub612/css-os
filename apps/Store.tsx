

import React, { useState, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { WindowInstance, GeneratedApp } from '../types';
import { createApp } from '../services/geminiService';

const PREBUILT_APPS: GeneratedApp[] = [
    {
        appName: "Éditeur Markdown",
        appDescription: "Écrivez en Markdown et voyez le résultat en temps réel. Idéal pour prendre des notes rapides.",
        appCode: `<!DOCTYPE html><html><head><title>Éditeur Markdown</title><style>body{margin:0;font-family:sans-serif;display:flex;height:100vh;background:#1e293b;color:#e2e8f0}#editor,#preview{width:50%;height:100%;padding:1rem;box-sizing:border-box;overflow-y:auto}#editor{background:#0f172a;border:none;resize:none;color:white;font-family:monospace;font-size:14px;}#preview{border-left:1px solid #334155} h1,h2,h3{border-bottom:1px solid #475569;padding-bottom:0.3em;margin-top:0;} code{background:#334155;padding:0.2em 0.4em;border-radius:3px} blockquote{border-left:3px solid #475569;padding-left:1em;color:#94a3b8;margin-left:0}</style></head><body><textarea id="editor"># Bienvenue !
## Ceci est un éditeur Markdown.
Tapez du **Markdown** à gauche pour voir le résultat à droite.

- Listes
- **Gras**
- *Italique*

> Une citation.

\`Code en ligne\`
</textarea><div id="preview"></div><script>
const editor = document.getElementById('editor');
const preview = document.getElementById('preview');
function updatePreview() {
    let text = editor.value;
    // Simple conversion
    text = text.replace(/</g, "&lt;").replace(/>/g, "&gt;");
    text = text.replace(/^### (.*$)/gim, '<h3>$1</h3>');
    text = text.replace(/^## (.*$)/gim, '<h2>$1</h2>');
    text = text.replace(/^# (.*$)/gim, '<h1>$1</h1>');
    text = text.replace(/\\*\\*(.*?)\\*\\*/g, '<b>$1</b>');
    text = text.replace(/\\*(.*?)\\*/g, '<i>$1</i>');
    text = text.replace(/^> (.*$)/gim, '<blockquote>$1</blockquote>');
    text = text.replace(/\\\`([^\\\`]+)\\\`/g, '<code>$1</code>');
    text = text.replace(/^\\* (.*$)/gim, '<li>$1</li>');
    preview.innerHTML = text.replace(/\\n/g, '<br>');
}
editor.addEventListener('input', updatePreview);
updatePreview();
</script></body></html>`
    },
    {
        appName: "Météo Simple",
        appDescription: "Obtenez la météo actuelle pour n'importe quelle ville dans le monde.",
        appCode: `<!DOCTYPE html><html><head><title>Météo</title><style>body{margin:0;font-family:sans-serif;display:flex;flex-direction:column;align-items:center;padding-top:2rem;height:100vh;box-sizing:border-box;background:#1e293b;color:#e2e8f0}.container{width:90%;max-width:400px;text-align:center}input{width:70%;padding:10px;border-radius:5px 0 0 5px;border:none;font-size:1rem;background:#334155;color:white}button{padding:10px;border-radius:0 5px 5px 0;border:none;font-size:1rem;cursor:pointer;background:#0e7490;color:white}#weatherResult{margin-top:2rem;background:#0f172a;padding:1.5rem;border-radius:8px;min-height:100px}</style></head><body><div class="container"><h1>Météo Simple</h1><div><input id="cityInput" type="text" placeholder="Entrez une ville..." value="Paris"><button id="getWeatherBtn">OK</button></div><div id="weatherResult"><p>Entrez une ville pour voir la météo.</p></div></div><script>
const cityInput=document.getElementById('cityInput');
const getWeatherBtn=document.getElementById('getWeatherBtn');
const weatherResult=document.getElementById('weatherResult');
async function getWeather(city){
    weatherResult.innerHTML='<p>Chargement...</p>';
    try{
        const response=await fetch('https://wttr.in/' + encodeURIComponent(city) + '?format=j1');
        if(!response.ok) throw new Error('Ville non trouvée');
        const data=await response.json();
        const current=data.current_condition[0];
        weatherResult.innerHTML = '<h3>' + data.nearest_area[0].areaName[0].value + '</h3>' +
            '<p style="font-size:2.5rem;margin:0;">' + current.temp_C + '°C ' + current.weatherDesc[0].value + '</p>' +
            '<p>Sensation: ' + current.FeelsLikeC + '°C</p>' +
            '<p>Vent: ' + current.windspeedKmph + ' km/h</p>';
    }catch(e){
        weatherResult.innerHTML= '<p style="color:red;">Erreur: ' + e.message + '</p>';
    }
}
getWeatherBtn.addEventListener('click',()=>getWeather(cityInput.value));
cityInput.addEventListener('keyup',(e)=>{if(e.key==='Enter')getWeather(cityInput.value)});
getWeather('Paris'); // Load default on start
</script></body></html>`
    },
    {
        appName: "Tableau à Dessin",
        appDescription: "Un canevas simple pour dessiner librement avec différentes couleurs et tailles de pinceau.",
        appCode: `<!DOCTYPE html><html><head><title>Tableau à Dessin</title><style>body{margin:0;font-family:sans-serif;background:#1e293b;color:white;display:flex;flex-direction:column;height:100vh}#toolbar{padding:0.5rem;background:#0f172a;display:flex;align-items:center;gap:1rem;flex-shrink:0;}#drawing-board{flex-grow:1;cursor:crosshair;background:white}#toolbar label{font-size:0.9rem}</style></head><body><div id="toolbar"><label for="colorPicker">Couleur:</label><input type="color" id="colorPicker" value="#000000"><label for="brushSize">Taille:</label><input type="range" id="brushSize" min="1" max="50" value="5"><button id="clearBtn">Effacer</button></div><canvas id="drawing-board"></canvas><script>
const canvas=document.getElementById('drawing-board');
const ctx=canvas.getContext('2d');
const colorPicker=document.getElementById('colorPicker');
const brushSize=document.getElementById('brushSize');
const clearBtn=document.getElementById('clearBtn');
let isPainting=false,lineWidth=5,strokeStyle='#000000';
function resizeCanvas(){canvas.width=canvas.offsetWidth;canvas.height=canvas.offsetHeight}
function startPaint(e){isPainting=true;draw(e)}
function endPaint(){isPainting=false;ctx.beginPath()}
function draw(e){
    if(!isPainting)return;
    const rect=canvas.getBoundingClientRect();
    const x=e.clientX?e.clientX-rect.left:e.touches[0].clientX-rect.left;
    const y=e.clientY?e.clientY-rect.top:e.touches[0].clientY-rect.top;
    ctx.lineWidth=lineWidth;ctx.lineCap='round';ctx.strokeStyle=strokeStyle;
    ctx.lineTo(x,y);ctx.stroke();ctx.beginPath();ctx.moveTo(x,y);
}
window.addEventListener('load',resizeCanvas);
window.addEventListener('resize',resizeCanvas);
canvas.addEventListener('mousedown',startPaint);canvas.addEventListener('mouseup',endPaint);canvas.addEventListener('mousemove',draw);
colorPicker.addEventListener('change',e=>{strokeStyle=e.target.value});
brushSize.addEventListener('change',e=>{lineWidth=e.target.value});
clearBtn.addEventListener('click',()=>{ctx.clearRect(0,0,canvas.width,canvas.height)});
</script></body></html>`
    }
];

const PREBUILT_GAMES: GeneratedApp[] = [
    {
        appName: "Tic-Tac-Toe",
        appDescription: "Le jeu classique du morpion. Alignez trois symboles pour gagner la partie !",
        appCode: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;display:flex;flex-direction:column;justify-content:center;align-items:center;height:100vh;background-color:#1e293b;color:white;margin:0;}h1{margin-bottom:20px;color:#94a3b8;}#board{display:grid;grid-template-columns:repeat(3,100px);grid-template-rows:repeat(3,100px);gap:5px;} .cell{width:100px;height:100px;background-color:#334155;border-radius:8px;display:flex;justify-content:center;align-items:center;font-size:3rem;cursor:pointer;transition:background-color .2s;} .cell:hover{background-color:#475569;} #status{margin-top:20px;font-size:1.2rem;height:2em;}button{margin-top:10px;padding:10px 20px;border:none;border-radius:5px;background-color:#0e7490;color:white;cursor:pointer;}</style></head><body><h1>Tic-Tac-Toe</h1><div id="board"></div><div id="status">Tour du joueur X</div><button id="reset">Rejouer</button><script>const board=document.getElementById('board');const statusDiv=document.getElementById('status');const resetBtn=document.getElementById('reset');let cells,currentPlayer,gameState;const winningConditions=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];function init(){board.innerHTML='';cells=[];currentPlayer='X';gameState=['','','','','','','','',''];statusDiv.textContent='Tour du joueur ' + currentPlayer;for(let i=0;i<9;i++){const cell=document.createElement('div');cell.classList.add('cell');cell.dataset.index=i;cell.addEventListener('click',handleCellClick);board.appendChild(cell);cells.push(cell);}resetBtn.addEventListener('click',init);}function handleCellClick(e){const i=e.target.dataset.index;if(gameState[i]!=='' || !board.style.pointerEvents)return;gameState[i]=currentPlayer;e.target.textContent=currentPlayer;checkWinner();}function checkWinner(){let roundWon=false;for(let i=0;i<winningConditions.length;i++){const[a,b,c]=winningConditions[i];if(gameState[a]&&gameState[a]===gameState[b]&&gameState[a]===gameState[c]){roundWon=true;break;}}if(roundWon){statusDiv.textContent='Le joueur ' + currentPlayer + ' a gagné !';board.style.pointerEvents='none';return;}if(!gameState.includes('')){statusDiv.textContent='Égalité !';return;}currentPlayer=currentPlayer==='X'?'O':'X';statusDiv.textContent='Tour du joueur ' + currentPlayer;}init();</script></body></html>`
    },
    {
        appName: "Jeu de Mémoire",
        appDescription: "Retournez les cartes et trouvez les paires d'emojis correspondantes. Testez votre mémoire !",
        appCode: `<!DOCTYPE html><html><head><title>Jeu de Mémoire</title><style>body{font-family:sans-serif;display:flex;flex-direction:column;justify-content:center;align-items:center;height:100vh;background:#1e293b;color:white;margin:0}#game-board{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;max-width:320px;width:90vw;max-height:320px;height:90vw;}#info{margin-bottom:20px;font-size:1.2rem;height:1.5em}.card{width:100%;height:100%;position:relative;transform-style:preserve-3d;transition:transform .5s;cursor:pointer}.card-face{position:absolute;width:100%;height:100%;backface-visibility:hidden;display:flex;justify-content:center;align-items:center;font-size:2.5rem;border-radius:8px}.card-front{background:#334155}.card-back{background:#0e7490;transform:rotateY(180deg)}.card.flipped{transform:rotateY(180deg)}.card.matched{transform:rotateY(180deg);background:#559f0f;opacity:0.7}</style></head><body><div id="info">Mouvements: 0</div><div id="game-board"></div><script>
    const gameBoard=document.getElementById('game-board');
    const info=document.getElementById('info');
    const emojis=['😀','😎','🚀','🎉','🍕','🎸','💎','🦄'];
    const cardsArray=[...emojis,...emojis];
    let flippedCards=[],moves=0,matches=0;
    function shuffle(array){for(let i=array.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[array[i],array[j]]=[array[j],array[i]]}return array}
    function createBoard(){
        shuffle(cardsArray);gameBoard.innerHTML='';moves=0;matches=0;info.textContent='Mouvements: 0';
        cardsArray.forEach(emoji=>{
            const card=document.createElement('div');card.classList.add('card');card.dataset.emoji=emoji;
            card.innerHTML='<div class="card-face card-front"></div><div class="card-face card-back">' + emoji + '</div>';
            card.addEventListener('click',flipCard);gameBoard.appendChild(card);
        });
    }
    function flipCard(){
        if(flippedCards.length>=2||this.classList.contains('flipped'))return;
        this.classList.add('flipped');flippedCards.push(this);
        if(flippedCards.length===2){moves++;info.textContent='Mouvements: ' + moves;checkForMatch();}
    }
    function checkForMatch(){
        const [card1,card2]=flippedCards;
        if(card1.dataset.emoji===card2.dataset.emoji){
            card1.classList.add('matched');card2.classList.add('matched');matches++;flippedCards=[];
            if(matches===emojis.length)setTimeout(()=>info.textContent= 'Gagné en ' + moves + ' coups!', 500);
        }else{setTimeout(()=>{card1.classList.remove('flipped');card2.classList.remove('flipped');flippedCards=[]},1000)}
    }
    createBoard();
    </script></body></html>`
    },
     {
        appName: "Cookie Clicker",
        appDescription: "Un jeu simple mais addictif. Cliquez sur le cookie pour augmenter votre score !",
        appCode: `<!DOCTYPE html><html><head><title>Cookie Clicker Simple</title><style>body{font-family:sans-serif;display:flex;flex-direction:column;justify-content:center;align-items:center;height:100vh;background:#3d2314;color:#fff;margin:0;user-select:none;overflow:hidden;}#cookie{width:200px;height:200px;background-image:url('data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Ccircle cx="50" cy="50" r="45" fill="%23b97b4b"/%3E%3Ccircle cx="30" cy="30" r="5" fill="%234a2e1d"/%3E%3Ccircle cx="65" cy="25" r="7" fill="%234a2e1d"/%3E%3Ccircle cx="45" cy="60" r="8" fill="%234a2e1d"/%3E%3Ccircle cx="70" cy="70" r="4" fill="%234a2e1d"/%3E%3Ccircle cx="25" cy="70" r="6" fill="%234a2e1d"/%3E%3C/svg%3E');background-size:contain;cursor:pointer;transition:transform .1s}#cookie:active{transform:scale(.95)}#score{font-size:3rem;margin-bottom:20px;text-shadow:2px 2px 4px #000}.floating-text{position:absolute;font-size:1.5rem;font-weight:bold;color:white;pointer-events:none;animation:floatUp 1s ease-out forwards}@keyframes floatUp{from{opacity:1;transform:translateY(0)}to{opacity:0;transform:translateY(-50px)}}</style></head><body><h1 id="score">0</h1><div id="cookie"></div><script>
    const cookie=document.getElementById('cookie');
    const scoreDisplay=document.getElementById('score');
    let score=0;
    cookie.addEventListener('mousedown',e=>{
        score++;
        scoreDisplay.textContent=score;
        const floatText=document.createElement('div');
        floatText.textContent='+1';
        floatText.classList.add('floating-text');
        floatText.style.left= e.clientX + 'px';
        floatText.style.top= e.clientY + 'px';
        document.body.appendChild(floatText);
        setTimeout(()=>floatText.remove(),1000);
    });
    </script></body></html>`
    }
];

const Store: React.FC<{ window: WindowInstance }> = ({ window }) => {
    const appManager = useContext(AppContext);
    
    const [prompt, setPrompt] = useState('');
    const [generatedApp, setGeneratedApp] = useState<GeneratedApp | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleGenerate = async () => {
        if (!prompt) return;
        setIsLoading(true);
        setError('');
        setGeneratedApp(null);
        setIsModalOpen(true);
        try {
            const result = await createApp(prompt);
            setGeneratedApp(result);
        } catch (err: any) {
            setError(err.message || "Une erreur inconnue est survenue.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleInstallApp = (app: GeneratedApp) => {
        if (appManager) {
            appManager.installApp(app.appName, app.appCode);
            closeModal();
            appManager.closeApp(window.id);
        }
    };
    
    const closeModal = () => {
        setIsModalOpen(false);
        setGeneratedApp(null);
        setError('');
    }
    
    const AppCard: React.FC<{ app: GeneratedApp }> = ({ app }) => (
        <div className="bg-slate-800/70 rounded-lg p-4 flex flex-col justify-between border border-slate-700 hover:border-white transition-all">
            <div>
                <h3 className="font-bold text-lg text-white">{app.appName}</h3>
                <p className="text-sm text-slate-300 mt-1 mb-3 h-20 overflow-hidden">{app.appDescription}</p>
            </div>
            <button
                onClick={() => handleInstallApp(app)}
                className="w-full mt-2 px-4 py-2 bg-slate-600 rounded-md hover:bg-slate-500 transition-colors font-semibold"
            >
                Installer
            </button>
        </div>
    );

    return (
        <div className="w-full h-full flex flex-col bg-slate-900 text-white custom-scrollbar overflow-y-auto">
            
            <header className="p-8 flex flex-col items-center justify-center text-center bg-gradient-to-b from-slate-800/50 to-slate-900 sticky top-0 z-10">
                <h1 className="text-4xl font-bold mb-2">Le cssSTORE</h1>
                <p className="text-slate-300 mb-6 text-lg max-w-md">Décrivez l'application de vos rêves et laissez l'IA la construire !</p>
                <div className="w-full max-w-lg bg-black/20 p-3 rounded-lg flex flex-col gap-2">
                    <textarea
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        className="w-full h-24 p-3 bg-slate-800 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-white"
                        placeholder="Ex: une liste de tâches, un convertisseur markdown..."
                        disabled={isLoading}
                    />
                    <button
                        onClick={handleGenerate}
                        disabled={!prompt || isLoading}
                        className="w-full px-4 py-3 bg-slate-600 rounded-md hover:bg-slate-500 transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed font-semibold text-lg"
                    >
                       {isLoading ? 'Construction...' : 'Créer mon application'}
                    </button>
                </div>
            </header>

            <main className="p-8 flex-grow">
                <section>
                    <h2 className="text-2xl font-bold mb-4 text-center text-white">Applications Recommandées</h2>
                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {PREBUILT_APPS.map((app, index) => <AppCard key={`app-${index}`} app={app} />)}
                    </div>
                </section>

                <section className="mt-12">
                     <h2 className="text-2xl font-bold mb-4 text-center text-white">L'Arcade du Jour</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {PREBUILT_GAMES.map((game, index) => <AppCard key={`game-${index}`} app={game} />)}
                    </div>
                </section>
            </main>

            {isModalOpen && (
                 <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center animate-fade-in z-20">
                    <div className="bg-slate-800 rounded-lg shadow-2xl w-full max-w-2xl m-4 border border-slate-600 flex flex-col max-h-[90vh]">
                       <div className="p-4 border-b border-slate-700 flex justify-between items-center flex-shrink-0">
                           <h2 className="text-lg font-semibold">{isLoading ? "Construction en cours..." : (generatedApp ? "Aperçu de l'application" : "Erreur")}</h2>
                           <button onClick={closeModal} className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-slate-700">✕</button>
                       </div>
                       <div className="p-6 flex-grow overflow-y-auto flex flex-col justify-center items-center">
                            {isLoading && (
                                <div className="flex flex-col items-center justify-center text-center">
                                    <svg className="animate-spin h-8 w-8 text-white mb-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    <p className="text-lg text-gray-200">L'IA assemble les composants...</p>
                                    <p className="text-sm text-gray-400">Cela peut prendre quelques secondes.</p>
                                </div>
                            )}
                            
                            {error && <p className="text-red-400 bg-red-900/50 p-3 rounded-md">{error}</p>}

                            {generatedApp && (
                                <div className="w-full h-full flex flex-col">
                                    <h3 className="text-xl font-bold text-white">{generatedApp.appName}</h3>
                                    <p className="text-sm text-gray-300 italic mb-3 flex-shrink-0">{generatedApp.appDescription}</p>
                                    <div className="border-2 border-slate-700 rounded-md overflow-hidden flex-grow bg-white min-h-[300px]">
                                        <iframe
                                            srcDoc={generatedApp.appCode}
                                            className="w-full h-full border-none"
                                            title="Aperçu de l'application"
                                            sandbox="allow-scripts allow-forms"
                                        />
                                    </div>
                                    <button
                                        onClick={() => handleInstallApp(generatedApp)}
                                        className="mt-4 w-full px-4 py-3 bg-slate-600 rounded-md hover:bg-slate-500 transition-colors font-semibold text-lg flex-shrink-0"
                                    >
                                        Installer "{generatedApp.appName}"
                                    </button>
                                </div>
                            )}
                       </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Store;