window.TinyArcadeGames = window.TinyArcadeGames || {};
window.TinyArcadeGames['math-dash'] = {
    init: function (container, onComplete) {
        let score = 0;
        let timeLeft = 15;
        let timerId = null;
        let currentAnswer = 0;

        container.innerHTML = `
            <div class="math-game" style="text-align: center; flex-grow: 1; display: flex; flex-direction: column; justify-content: center; gap: 20px;">
                <div class="game-stats" style="display: flex; justify-content: space-around; font-size: 1.2rem; font-weight: 800;">
                    <div>Tiempo: <span id="time-left">15</span>s</div>
                    <div>Aciertos: <span id="score">0</span></div>
                </div>
                <div id="equation" style="font-size: 3.5rem; font-weight: 900; color: var(--secondary);">0 + 0</div>
                <input type="number" id="math-input" pattern="[0-9]*" inputmode="numeric" placeholder="?" style="
                    width: 120px;
                    margin: 0 auto;
                    font-size: 2rem;
                    text-align: center;
                    padding: 10px;
                    border-radius: 15px;
                    border: 2px solid var(--primary);
                    background: var(--glass);
                    color: white;
                ">
            </div>
        `;

        const equationEl = document.getElementById('equation');
        const inputEl = document.getElementById('math-input');
        const scoreEl = document.getElementById('score');
        const timeEl = document.getElementById('time-left');

        function nextProblem() {
            const a = Math.floor(Math.random() * 12) + 1;
            const b = Math.floor(Math.random() * 12) + 1;
            const op = Math.random() > 0.5 ? '+' : '-';

            if (op === '+') {
                currentAnswer = a + b;
                equationEl.textContent = `${a} + ${b}`;
            } else {
                currentAnswer = Math.max(a, b) - Math.min(a, b);
                equationEl.textContent = `${Math.max(a, b)} - ${Math.min(a, b)}`;
            }
            inputEl.value = '';
            inputEl.focus();
        }

        inputEl.addEventListener('input', () => {
            if (timerId === null) startTimer();

            if (parseInt(inputEl.value) === currentAnswer) {
                score++;
                scoreEl.textContent = score;
                nextProblem();
            }
        });

        function startTimer() {
            timerId = setInterval(() => {
                timeLeft--;
                timeEl.textContent = timeLeft;
                if (timeLeft <= 0) {
                    clearInterval(timerId);
                    onComplete(score * 10);
                }
            }, 1000);
        }

        nextProblem();
    }
};
