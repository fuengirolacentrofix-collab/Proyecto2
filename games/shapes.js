window.TinyArcadeGames = window.TinyArcadeGames || {};
window.TinyArcadeGames['shapes'] = {
    init: function (container, onComplete) {
        let score = 0;
        let timeLeft = 20;
        let timerId = null;
        let currentShape = '';
        const shapes = [
            { id: 'square', icon: '■' },
            { id: 'circle', icon: '●' },
            { id: 'triangle', icon: '▲' },
            { id: 'star', icon: '★' }
        ];

        container.innerHTML = `
            <div class="shapes-game" style="text-align: center; flex-grow: 1; display: flex; flex-direction: column; justify-content: center; gap: 30px;">
                <div class="game-stats" style="display: flex; justify-content: space-around; font-weight: 800;">
                    <div>Tiempo: <span id="time-left">20</span>s</div>
                    <div>Puntos: <span id="score">0</span></div>
                </div>
                <div id="target-shape" style="font-size: 8rem; color: var(--secondary); transition: transform 0.2s;">■</div>
                <div class="shapes-grid" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; padding: 10px;">
                    ${shapes.map(s => `
                        <button class="shape-btn btn-primary" data-id="${s.id}" style="font-size: 2rem; height: 70px;">${s.icon}</button>
                    `).join('')}
                </div>
            </div>
        `;

        const targetEl = document.getElementById('target-shape');
        const scoreEl = document.getElementById('score');
        const timeEl = document.getElementById('time-left');

        function nextShape() {
            const shape = shapes[Math.floor(Math.random() * shapes.length)];
            currentShape = shape.id;
            targetEl.textContent = shape.icon;
            targetEl.style.transform = 'scale(0.8)';
            setTimeout(() => targetEl.style.transform = 'scale(1)', 50);
        }

        container.querySelectorAll('.shape-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                if (timerId === null) startTimer();
                if (btn.dataset.id === currentShape) {
                    score += 15;
                    scoreEl.textContent = score;
                    nextShape();
                } else {
                    score = Math.max(0, score - 5);
                    scoreEl.textContent = score;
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

        nextShape();
    }
};
