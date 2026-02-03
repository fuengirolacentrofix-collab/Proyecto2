window.TinyArcadeGames = window.TinyArcadeGames || {};
window.TinyArcadeGames['reflex'] = {
    init: function (container, onComplete) {
        let score = 0;
        let timeLeft = 15;
        let timerId = null;

        container.innerHTML = `
            <div id="reflex-area" style="position: relative; width: 100%; height: 400px; background: rgba(255,255,255,0.05); border-radius: 20px; overflow: hidden;">
                <div class="game-stats" style="position: absolute; top: 10px; width: 100%; display: flex; justify-content: space-around; font-weight: 800; z-index: 10;">
                    <div>Tiempo: <span id="time-left">15</span>s</div>
                    <div>Toques: <span id="score">0</span></div>
                </div>
                <div id="ball" style="
                    position: absolute;
                    width: 60px;
                    height: 60px;
                    background: radial-gradient(circle, var(--accent), var(--primary));
                    border-radius: 50%;
                    cursor: pointer;
                    box-shadow: 0 0 20px var(--accent);
                    transition: all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                "></div>
            </div>
        `;

        const ball = document.getElementById('ball');
        const scoreEl = document.getElementById('score');
        const timeEl = document.getElementById('time-left');

        function moveBall() {
            const maxX = 80; // percentage
            const maxY = 80;
            ball.style.left = Math.random() * maxX + 5 + '%';
            ball.style.top = Math.random() * maxY + 5 + '%';
        }

        ball.addEventListener('mousedown', (e) => {
            if (timerId === null) startTimer();
            score++;
            scoreEl.textContent = score;
            moveBall();

            // Visual shrink effect
            ball.style.transform = 'scale(0.8)';
            setTimeout(() => ball.style.transform = 'scale(1)', 100);
        });

        function startTimer() {
            timerId = setInterval(() => {
                timeLeft--;
                timeEl.textContent = timeLeft;
                if (timeLeft <= 0) {
                    clearInterval(timerId);
                    onComplete(score * 5);
                }
            }, 1000);
        }

        moveBall();
    }
};
