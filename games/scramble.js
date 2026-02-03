window.TinyArcadeGames = window.TinyArcadeGames || {};
window.TinyArcadeGames['scramble'] = {
    init: function (container, onComplete) {
        const words = ['CASA', 'SOL', 'LUNA', 'GATO', 'PERRO', 'MESA', 'AGUA', 'FUEGO', 'BOLA', 'AZUL'];
        let currentWord = '';
        let score = 0;
        let timeLeft = 30;
        let timerId = null;

        container.innerHTML = `
            <div class="scramble-game" style="text-align: center; flex-grow: 1; display: flex; flex-direction: column; justify-content: center; gap: 20px;">
                <div class="game-stats" style="display: flex; justify-content: space-around; font-weight: 800;">
                    <div>Tiempo: <span id="time-left">30</span>s</div>
                    <div>Puntos: <span id="score">0</span></div>
                </div>
                <div id="scrambled-word" style="font-size: 3rem; font-weight: 900; letter-spacing: 10px; color: var(--secondary);">....</div>
                <input type="text" id="word-input" placeholder="Escribe aquí" autocomplete="off" style="
                    width: 200px;
                    margin: 0 auto;
                    font-size: 1.5rem;
                    text-align: center;
                    padding: 10px;
                    border-radius: 15px;
                    border: 2px solid var(--primary);
                    background: var(--glass);
                    color: white;
                    text-transform: uppercase;
                ">
            </div>
        `;

        const wordEl = document.getElementById('scrambled-word');
        const inputEl = document.getElementById('word-input');
        const scoreEl = document.getElementById('score');
        const timeEl = document.getElementById('time-left');

        function nextWord() {
            currentWord = words[Math.floor(Math.random() * words.length)].toUpperCase();
            const scrambled = currentWord.split('').sort(() => Math.random() - 0.5).join('');
            wordEl.textContent = scrambled;
            inputEl.value = '';
            inputEl.focus();
        }

        inputEl.addEventListener('input', () => {
            if (timerId === null) startTimer();
            if (inputEl.value.toUpperCase() === currentWord) {
                score += 50;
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
                    onComplete(score);
                }
            }, 1000);
        }

        nextWord();
    }
};
