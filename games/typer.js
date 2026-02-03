window.TinyArcadeGames = window.TinyArcadeGames || {};
window.TinyArcadeGames['typer'] = {
    init: function (container, onComplete) {
        const words = ['VELOZ', 'RAPIDO', 'TECLADO', 'MOVIL', 'GAMER', 'ARCADE', 'FULL', 'BOMBA', 'NEON', 'ACTION'];
        let currentWord = '';
        let score = 0;
        let timeLeft = 25;
        let timerId = null;

        container.innerHTML = `
            <div class="typer-game" style="text-align: center; flex-grow: 1; display: flex; flex-direction: column; justify-content: center; gap: 20px;">
                <div class="game-stats" style="display: flex; justify-content: space-around; font-weight: 800;">
                    <div>Tiempo: <span id="time-left">25</span>s</div>
                    <div>Palabras: <span id="score">0</span></div>
                </div>
                <div id="target-word" style="font-size: 2.5rem; font-weight: 900; color: var(--accent);">PALABRA</div>
                <input type="text" id="typer-input" placeholder="¡Escribe!" autocomplete="off" style="
                    width: 80%;
                    margin: 0 auto;
                    font-size: 1.5rem;
                    text-align: center;
                    padding: 12px;
                    border-radius: 15px;
                    border: 2px solid var(--secondary);
                    background: var(--glass);
                    color: white;
                ">
                <p style="color: var(--text-dim);">Escribe cada palabra y presiona espacio/enter o termina la palabra.</p>
            </div>
        `;

        const wordEl = document.getElementById('target-word');
        const inputEl = document.getElementById('typer-input');
        const scoreEl = document.getElementById('score');
        const timeEl = document.getElementById('time-left');

        function nextWord() {
            currentWord = words[Math.floor(Math.random() * words.length)];
            wordEl.textContent = currentWord;
            inputEl.value = '';
            inputEl.focus();
        }

        inputEl.addEventListener('input', () => {
            if (timerId === null) startTimer();
            if (inputEl.value.trim().toUpperCase() === currentWord) {
                score++;
                scoreEl.textContent = score;
                nextWord();
            }
        });

        function startTimer() {
            timerId = setInterval(() => {
                timeLeft--;
                timeEl.textContent = timeLeft;
                if (timeLeft <= 0) {
                    clearInterval(timerId);
                    onComplete(score * 100);
                }
            }, 1000);
        }

        nextWord();
    }
};
