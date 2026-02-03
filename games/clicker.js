// Register game globally
window.TinyArcadeGames = window.TinyArcadeGames || {};
window.TinyArcadeGames.clicker = {
    init: function (container, onComplete) {
        let score = 0;
        let initialTime = 10;
        let timeLeft = 10;
        let timerId = null;
        let gameActive = false;

        function showModeSelection() {
            container.innerHTML = `
                <div class="clicker-setup" style="text-align: center; flex-grow: 1; display: flex; flex-direction: column; justify-content: center; gap: 20px; animation: fadeIn 0.3s;">
                    <h2 style="margin-bottom: 20px; font-size: 1.8rem; background: linear-gradient(45deg, #fff, var(--secondary)); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;">Elige la duración</h2>
                    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; padding: 0 10px;">
                        <button class="btn-mode btn-primary" data-time="1">1s</button>
                        <button class="btn-mode btn-primary" data-time="2">2s</button>
                        <button class="btn-mode btn-primary" data-time="5">5s</button>
                        <button class="btn-mode btn-primary" data-time="10">10s</button>
                        <button class="btn-mode btn-primary" data-time="15">15s</button>
                    </div>
                </div>
            `;

            container.querySelectorAll('.btn-mode').forEach(btn => {
                btn.addEventListener('click', () => {
                    initialTime = parseInt(btn.dataset.time);
                    timeLeft = initialTime;
                    renderGameView();
                });
            });
        }

        function renderGameView() {
            container.innerHTML = `
                <div class="clicker-game" style="text-align: center; flex-grow: 1; display: flex; flex-direction: column; justify-content: center; gap: 30px; animation: fadeIn 0.3s;">
                    <div class="game-stats" style="display: flex; justify-content: space-around; font-size: 1.2rem; font-weight: 800;">
                        <div>Tiempo: <span id="time-left">${timeLeft}</span>s</div>
                        <div>Clicks: <span id="click-count">0</span></div>
                    </div>
                    
                    <button id="click-target" class="btn-primary" style="height: 180px; width: 180px; border-radius: 50%; margin: 0 auto; font-size: 1.5rem; display: flex; align-items: center; justify-content: center; background: radial-gradient(circle, var(--accent), var(--primary)); transition: transform 0.05s;">
                        ¡EMPEZAR!
                    </button>

                    <p style="color: var(--text-dim);">Toca el círculo para empezar el reto de ${initialTime}s.</p>
                </div>
            `;

            const target = document.getElementById('click-target');
            const timeDisplay = document.getElementById('time-left');
            const clickDisplay = document.getElementById('click-count');

            target.addEventListener('click', () => {
                if (!gameActive && timeLeft === initialTime) {
                    startGame(target, timeDisplay, clickDisplay);
                }

                if (gameActive) {
                    score++;
                    clickDisplay.textContent = score;
                    target.style.transform = 'scale(0.92)';
                    setTimeout(() => target.style.transform = 'scale(1)', 50);
                }
            });
        }

        function startGame(target, timeDisplay, clickDisplay) {
            gameActive = true;
            target.textContent = '¡TOCA!';

            timerId = setInterval(() => {
                timeLeft--;
                timeDisplay.textContent = timeLeft;
                if (timeLeft <= 0) endGame();
            }, 1000);
        }

        function endGame() {
            gameActive = false;
            clearInterval(timerId);

            const cps = (score / initialTime).toFixed(2);

            container.innerHTML = `
                <div class="result-card" style="text-align: center; padding: 30px; background: var(--glass); border-radius: 20px; border: 1px solid var(--glass-border); animation: fadeIn 0.5s;">
                    <h2 style="color: var(--secondary); font-size: 2rem; margin-bottom: 20px;">¡Fin del Juego!</h2>
                    <div style="font-size: 1.4rem; margin-bottom: 10px; color: var(--text-dim);">Total Clicks: <strong style="color: white;">${score}</strong></div>
                    <div style="font-size: 1.6rem; color: var(--accent); margin-bottom: 30px;">Clicks por Segundo: <br><strong style="font-size: 2.5rem;">${cps}</strong></div>
                    <button id="btn-restart" class="btn-primary" style="width: 100%;">Reintentar</button>
                </div>
            `;

            document.getElementById('btn-restart').addEventListener('click', () => {
                score = 0;
                showModeSelection();
            });

            onComplete(score);
        }

        showModeSelection();
    }
};


