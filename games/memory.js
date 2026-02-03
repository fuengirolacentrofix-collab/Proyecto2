// Register game globally
window.TinyArcadeGames = window.TinyArcadeGames || {};
window.TinyArcadeGames.memory = {
    init: function (container, onComplete) {
        const emojis = ['🍎', '🍌', '🍇', '🍉', '🍒', '🍓', '🍍', '🥝'];
        let cards = [...emojis, ...emojis];
        let flippedCards = [];
        let matchedPairs = 0;
        let moves = 0;
        let lockBoard = false;

        cards.sort(() => Math.random() - 0.5);

        container.innerHTML = `
        <div class="memory-game" style="display: flex; flex-direction: column; gap: 20px; align-items: center;">
            <div class="stats" style="font-weight: 800;">Movimientos: <span id="move-count">0</span></div>
            <div class="memory-grid" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; width: 100%; max-width: 400px;">
                ${cards.map((emoji, index) => `
                    <div class="card" data-index="${index}" data-emoji="${emoji}" style="
                        aspect-ratio: 1;
                        background: var(--glass);
                        border: 1px solid var(--glass-border);
                        border-radius: 10px;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        font-size: 1.5rem;
                        cursor: pointer;
                        user-select: none;
                        transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                    ">
                        <span style="visibility: hidden;">${emoji}</span>
                    </div>
                `).join('')}
            </div>
        </div>
        `;

        const cardElements = container.querySelectorAll('.card');
        const moveDisplay = document.getElementById('move-count');

        cardElements.forEach(card => {
            card.addEventListener('click', () => {
                if (lockBoard || card.classList.contains('flipped')) return;
                flipCard(card);
            });
        });

        function flipCard(card) {
            card.classList.add('flipped');
            card.style.background = 'var(--primary)';
            card.style.transform = 'rotateY(180deg)';
            card.querySelector('span').style.visibility = 'visible';
            flippedCards.push(card);

            if (flippedCards.length === 2) {
                moves++;
                moveDisplay.textContent = moves;
                checkMatch();
            }
        }

        function checkMatch() {
            const [card1, card2] = flippedCards;
            const isMatch = card1.dataset.emoji === card2.dataset.emoji;

            if (isMatch) {
                matchedPairs++;
                flippedCards = [];
                if (matchedPairs === emojis.length) {
                    onComplete(Math.max(10, 100 - moves));
                }
            } else {
                lockBoard = true;
                setTimeout(() => {
                    [card1, card2].forEach(c => {
                        c.classList.remove('flipped');
                        c.style.background = 'var(--glass)';
                        c.style.transform = 'rotateY(0)';
                        c.querySelector('span').style.visibility = 'hidden';
                    });
                    flippedCards = [];
                    lockBoard = false;
                }, 1000);
            }
        }
    }
};

