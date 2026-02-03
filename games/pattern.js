window.TinyArcadeGames = window.TinyArcadeGames || {};
window.TinyArcadeGames['pattern'] = {
    init: function (container, onComplete) {
        let sequence = [];
        let userSequence = [];
        let score = 0;
        let isWaiting = false;
        let gameActive = false;

        container.innerHTML = `
            <div class="pattern-game" style="text-align: center; flex-grow: 1; display: flex; flex-direction: column; justify-content: center; gap: 20px;">
                <div class="game-stats" style="font-size: 1.4rem; font-weight: 800; color: var(--secondary);">
                    Nivel: <span id="score">0</span>
                </div>
                <div class="pattern-grid" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; padding: 10px; max-width: 360px; margin: 0 auto; width: 100%;">
                    <button class="pad" data-id="0" style="aspect-ratio: 1; background: #ff4b2b; border-radius: 12px; opacity: 0.4; border: 3px solid rgba(0,0,0,0.3); transition: transform 0.1s, opacity 0.1s;"></button>
                    <button class="pad" data-id="1" style="aspect-ratio: 1; background: #2196f3; border-radius: 12px; opacity: 0.4; border: 3px solid rgba(0,0,0,0.3); transition: transform 0.1s, opacity 0.1s;"></button>
                    <button class="pad" data-id="2" style="aspect-ratio: 1; background: #4caf50; border-radius: 12px; opacity: 0.4; border: 3px solid rgba(0,0,0,0.3); transition: transform 0.1s, opacity 0.1s;"></button>
                    <button class="pad" data-id="3" style="aspect-ratio: 1; background: #ffeb3b; border-radius: 12px; opacity: 0.4; border: 3px solid rgba(0,0,0,0.3); transition: transform 0.1s, opacity 0.1s;"></button>
                    <button class="pad" data-id="4" style="aspect-ratio: 1; background: #9c27b0; border-radius: 12px; opacity: 0.4; border: 3px solid rgba(0,0,0,0.3); transition: transform 0.1s, opacity 0.1s;"></button>
                    <button class="pad" data-id="5" style="aspect-ratio: 1; background: #ff9800; border-radius: 12px; opacity: 0.4; border: 3px solid rgba(0,0,0,0.3); transition: transform 0.1s, opacity 0.1s;"></button>
                    <button class="pad" data-id="6" style="aspect-ratio: 1; background: #00bcd4; border-radius: 12px; opacity: 0.4; border: 3px solid rgba(0,0,0,0.3); transition: transform 0.1s, opacity 0.1s;"></button>
                    <button class="pad" data-id="7" style="aspect-ratio: 1; background: #e91e63; border-radius: 12px; opacity: 0.4; border: 3px solid rgba(0,0,0,0.3); transition: transform 0.1s, opacity 0.1s;"></button>
                    <button class="pad" data-id="8" style="aspect-ratio: 1; background: #1de9b6; border-radius: 12px; opacity: 0.4; border: 3px solid rgba(0,0,0,0.3); transition: transform 0.1s, opacity 0.1s;"></button>
                </div>
                <div id="controls">
                    <button id="start-pattern" class="btn-primary" style="padding: 18px 50px; font-size: 1.2rem;">¡EMPEZAR!</button>
                </div>
                <p id="status" style="color: var(--text-dim); height: 28px; font-weight: 600; font-size: 1.1rem;">Presiona Empezar</p>
            </div>
        `;

        const pads = container.querySelectorAll('.pad');
        const statusEl = document.getElementById('status');
        const scoreEl = document.getElementById('score');
        const startBtn = document.getElementById('start-pattern');

        function flashPad(id, duration = 350) {
            return new Promise(resolve => {
                const pad = pads[id];
                if (!pad) return resolve();
                pad.style.opacity = '1';
                pad.style.transform = 'scale(0.92)';
                pad.style.borderColor = 'white';

                setTimeout(() => {
                    pad.style.opacity = '0.4';
                    pad.style.transform = 'scale(1)';
                    pad.style.borderColor = 'rgba(0,0,0,0.3)';
                    setTimeout(resolve, 100);
                }, duration);
            });
        }

        async function playSequence() {
            isWaiting = false;
            statusEl.textContent = 'Observa...';
            statusEl.style.color = 'var(--secondary)';

            sequence.push(Math.floor(Math.random() * 9));

            // Wait a bit before starting
            await new Promise(r => setTimeout(r, 600));

            for (let id of sequence) {
                await flashPad(id);
            }

            userSequence = [];
            isWaiting = true;
            statusEl.textContent = '¡Tu turno!';
            statusEl.style.color = 'var(--accent)';
        }

        pads.forEach(pad => {
            pad.addEventListener('click', async () => {
                if (!isWaiting || !gameActive) return;

                const id = parseInt(pad.dataset.id);
                userSequence.push(id);

                // Visual feedback of tap
                flashPad(id, 200);

                // Check correctness
                const currentIndex = userSequence.length - 1;
                if (userSequence[currentIndex] !== sequence[currentIndex]) {
                    isWaiting = false;
                    gameActive = false;
                    statusEl.textContent = '¡FALLASTE!';
                    statusEl.style.color = '#ff4b2b';

                    // Shake effect
                    container.style.animation = 'shake 0.3s';
                    setTimeout(() => {
                        container.style.animation = '';
                        onComplete(score * 25);
                    }, 800);
                    return;
                }

                // Check if sequence is finished
                if (userSequence.length === sequence.length) {
                    isWaiting = false;
                    score++;
                    scoreEl.textContent = score;
                    statusEl.textContent = '¡Bien!';
                    statusEl.style.color = '#4caf50';
                    setTimeout(playSequence, 1000);
                }
            });
        });

        startBtn.addEventListener('click', () => {
            startBtn.style.display = 'none';
            gameActive = true;
            playSequence();
        });
    }
};

