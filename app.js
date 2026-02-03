// Game Configuration
const GAMES = [
    { id: 'clicker', title: 'Speed Clicker', icon: '⚡', description: '¡Mejora tu CPS!', color: '#ff007f' },
    { id: 'memory', title: 'Memory Match', icon: '🧠', description: 'Encuentra las parejas.', color: '#00f2ff' },
    { id: 'color-rush', title: 'Color Rush', icon: '🌈', description: '¡Sigue el color!', color: '#ffcc00' },
    { id: 'emoji-pop', title: 'Emoji Pop', icon: '💥', description: '¡No dejes que caigan!', color: '#4caf50' },
    { id: 'math-dash', title: 'Math Dash', icon: '➕', description: 'Cálculo mental ultra rápido.', color: '#2196f3' },
    { id: 'reflex', title: 'Reflex Ball', icon: '⚽', description: 'Toca la bola en movimiento.', color: '#9c27b0' },
    { id: 'pattern', title: 'Pattern Tap', icon: '📟', description: 'Repite la secuencia.', color: '#ff5722' },
    { id: 'scramble', title: 'Word Scramble', icon: '📝', description: 'Ordena las letras.', color: '#795548' },
    { id: 'shapes', title: 'Shape Match', icon: '🟦', description: 'Encuentra la silueta.', color: '#607d8b' },
    { id: 'typer', title: 'Type Racer', icon: '⌨️', description: 'Escribe rápido la palabra.', color: '#3f51b5' }
];

// App State
let state = {
    currentView: 'hub',
    currentGame: null,
    highScores: JSON.parse(localStorage.getItem('tiny_arcade_high_scores')) || {}
};

// DOM Elements
const views = {
    hub: document.getElementById('hub-view'),
    game: document.getElementById('game-view')
};
const gameGrid = document.getElementById('game-grid');
const gameContainer = document.getElementById('game-container');
const gameTitle = document.getElementById('current-game-title');
const backBtn = document.getElementById('back-to-hub');
const totalScoreEl = document.getElementById('total-score');

// Initialize
function init() {
    renderGameGrid();
    updateScoreUI();

    backBtn.addEventListener('click', () => switchView('hub'));
}

function renderGameGrid() {
    gameGrid.innerHTML = GAMES.map(game => {
        const highScore = state.highScores[game.id] || 0;
        return `
            <div class="game-card" data-id="${game.id}" style="border-top: 5px solid ${game.color}">
                <span class="game-icon">${game.icon}</span>
                <h3>${game.title}</h3>
                <p>${game.description}</p>
                <div class="high-score-badge" style="margin-top: 10px; font-size: 0.75rem; background: rgba(255,255,255,0.1); padding: 2px 10px; border-radius: 10px; color: ${game.color}; border: 1px solid ${game.color}44;">
                    Record: <strong>${highScore}</strong>
                </div>
            </div>
        `;
    }).join('');

    // Add click listeners
    document.querySelectorAll('.game-card').forEach(card => {
        card.addEventListener('click', () => {
            const gameId = card.dataset.id;
            loadGame(gameId);
        });
    });
}

function switchView(viewId) {
    state.currentView = viewId;
    Object.keys(views).forEach(key => {
        views[key].classList.toggle('active', key === viewId);
    });

    if (viewId === 'hub') {
        gameContainer.innerHTML = '';
        state.currentGame = null;
        renderGameGrid(); // Refresh scores
    }
}

function loadGame(gameId) {
    const game = GAMES.find(g => g.id === gameId);
    state.currentGame = gameId; // Set current game ID
    gameTitle.textContent = game.title;
    switchView('game');

    try {
        // Use the globally registered game
        const gameModule = window.TinyArcadeGames[gameId];
        if (gameModule && gameModule.init) {
            gameModule.init(gameContainer, onGameComplete);
        } else {
            throw new Error('Game module not found');
        }
    } catch (err) {
        console.error('Error loading game:', err);
        gameContainer.innerHTML = `<p>Error al cargar el juego. Inténtalo de nuevo.</p>`;
    }
}

function onGameComplete(score) {
    const gameId = state.currentGame;
    const currentHigh = state.highScores[gameId] || 0;

    let isNewRecord = false;
    if (score > currentHigh) {
        state.highScores[gameId] = score;
        localStorage.setItem('tiny_arcade_high_scores', JSON.stringify(state.highScores));
        isNewRecord = true;
    }

    updateScoreUI();

    // Result screen with record notice
    setTimeout(() => {
        const resultMsg = isNewRecord ? `¡NUEVO RÉCORD! 🏆\nPuntuación: ${score}` : `Juego Terminado\nPuntuación: ${score}`;
        alert(resultMsg);
        switchView('hub');
    }, 100);
}

function updateScoreUI() {
    const totalHigh = Object.values(state.highScores).reduce((a, b) => a + b, 0);
    totalScoreEl.textContent = totalHigh;
}

init();

