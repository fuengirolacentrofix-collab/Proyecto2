window.TinyArcadeGames = window.TinyArcadeGames || {};
window.TinyArcadeGames['emoji-pop'] = {
    init: function (container, onComplete) {
        let score = 0;
        let timeLeft = 20;
        let timerId = null;
        let spawnId = null;
        const containerRect = container.getBoundingClientRect();

        container.innerHTML = `
            <div id="game-area" style="position: relative; width: 100%; height: 400px; background: rgba(0,0,0,0.2); border-radius: 20px; overflow: hidden; cursor: crosshair;">
                <div class="game-stats" style="position: absolute; top: 10px; width: 100%; display: flex; justify-content: space-around; font-weight: 800; z-index: 10;">
                    <div>Tiempo: <span id="time-left">20</span>s</div>
                    <div>Puntos: <span id="score">0</span></div>
                </div>
            </div>
        `;

        const gameArea = document.getElementById('game-area');
        const scoreEl = document.getElementById('score');
        const timeEl = document.getElementById('time-left');

        function spawnEmoji() {
            const emojis = ['🎈', '🥝', '💥', '👻', '👾', '⭐'];
            const emoji = document.createElement('div');
            emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            emoji.style.position = 'absolute';
            emoji.style.fontSize = '2.5rem';
            emoji.style.left = Math.random() * 80 + 10 + '%';
            emoji.style.top = '-50px';
            emoji.style.transition = 'top linear 3s';
            emoji.style.cursor = 'pointer';
            emoji.style.userSelect = 'none';

            gameArea.appendChild(emoji);

            setTimeout(() => {
                emoji.style.top = '110%';
            }, 100);

            emoji.addEventListener('mousedown', (e) => {
                e.stopPropagation();
                score += 10;
                scoreEl.textContent = score;
                emoji.textContent = '💥';
                emoji.style.pointerEvents = 'none';
                setTimeout(() => emoji.remove(), 200);
            });

            // Auto removal if reached bottom
            setTimeout(() => {
                if (emoji.parentNode) {
                    emoji.remove();
                    score = Math.max(0, score - 5);
                    scoreEl.textContent = score;
                }
            }, 3200);
        }

        function startGame() {
            timerId = setInterval(() => {
                timeLeft--;
                timeEl.textContent = timeLeft;
                if (timeLeft <= 0) {
                    clearInterval(timerId);
                    clearInterval(spawnId);
                    onComplete(score);
                }
            }, 1000);

            spawnId = setInterval(spawnEmoji, 600);
        }

        startGame();
    }
};
