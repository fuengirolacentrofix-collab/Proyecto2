window.TinyArcadeGames = window.TinyArcadeGames || {};
window.TinyArcadeGames['color-rush'] = {
    init: function (container, onComplete) {
        let score = 0;
        let timeLeft = 15;
        let timerId = null;
        let currentColor = '';
        const colors = [
            { name: 'ROJO', hex: '#ff4b2b' },
            { name: 'AZUL', hex: '#2196f3' },
            { name: 'VERDE', hex: '#4caf50' },
            { name: 'AMARILLO', hex: '#ffeb3b' }
        ];

        container.innerHTML = `
            <div class="color-rush-game" style="text-align: center; flex-grow: 1; display: flex; flex-direction: column; justify-content: center; gap: 30px;">
                <div class="game-stats" style="display: flex; justify-content: space-around; font-size: 1.2rem; font-weight: 800;">
                    <div>Tiempo: <span id="time-left">15</span>s</div>
                    <div>Puntos: <span id="score">0</span></div>
                </div>
                <div id="color-target" style="font-size: 3rem; font-weight: 900; padding: 20px; border-radius: 20px; background: var(--glass);">ELIGE: ...</div>
                <div class="choices-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; padding: 10px;">
                    ${colors.map(c => `
                        <button class="choice-btn btn-primary" data-hex="${c.hex}" style="background: ${c.hex}; height: 80px; border: 4px solid rgba(255,255,255,0.2);"></button>
                    `).join('')}
                </div>
            </div>
        `;

        const targetEl = document.getElementById('color-target');
        const scoreEl = document.getElementById('score');
        const timeEl = document.getElementById('time-left');

        function nextRound() {
            const targetColor = colors[Math.floor(Math.random() * colors.length)];
            currentColor = targetColor.hex;

            // Randomly pick a color name and a different display color to make it tricky (Stroop effect)
            const textDisplay = colors[Math.floor(Math.random() * colors.length)];
            targetEl.textContent = targetColor.name;
            targetEl.style.color = colors[Math.floor(Math.random() * colors.length)].hex;
        }

        container.querySelectorAll('.choice-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                if (timerId === null) startTimer();

                if (btn.dataset.hex === currentColor) {
                    score++;
                    scoreEl.textContent = score;
                    nextRound();
                } else {
                    score = Math.max(0, score - 1);
                    scoreEl.textContent = score;
                    container.style.animation = 'shake 0.2s';
                    setTimeout(() => container.style.animation = '', 200);
                }
            });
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

        nextRound();
    }
};
