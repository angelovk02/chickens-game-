function initGameObject() {
    const startScreen = document.querySelector('.start-screen');
    const gameScreen = document.querySelector('.game-screen');
    const scoreElement = document.querySelector('.score');

    return {
        startScreen,
        gameScreen,
        scoreElement,

        createSpaceShip(initialState) {
            const existing = document.querySelector('.spaceShip');
            if (existing) existing.remove();

            const ship = document.createElement('div');
            ship.classList.add('spaceShip');
            ship.style.width = initialState.width + 'px';
            ship.style.height = initialState.height + 'px';
            ship.style.left = initialState.posX + 'px';
            ship.style.bottom = initialState.posY + 'px';
            ship.style.position = 'absolute';
            gameScreen.appendChild(ship);
            this.spaceShipElement = ship;
            return ship;
        },
        createChickens(stats) {
            const ch = document.createElement('div');
            ch.classList.add('chicken');
            ch.style.width = stats.width + 'px';
            ch.style.height = stats.height + 'px';
            ch.style.position = 'absolute';
            ch.style.top = '0px'; // start at top
            ch.style.left = Math.floor(Math.random() * (gameScreen.offsetWidth - stats.width)) + 'px';
            gameScreen.appendChild(ch);
        },

        createMissile(spaceShip, missile) {
            const m = document.createElement('div');
            m.classList.add('missile');
            m.style.width = missile.width + 'px';
            m.style.height = missile.height + 'px';
            m.style.position = 'absolute';

            // Use ship's current offsetLeft and offsetTop relative to gameScreen
            const gameRect = this.gameScreen.getBoundingClientRect();
            const shipRect = spaceShip.getBoundingClientRect();

            // bottom relative to gameScreen
            const bottom = gameRect.bottom - shipRect.top + spaceShip.offsetHeight;
            m.style.bottom = bottom + 'px';

            // center horizontally
            m.style.left = spaceShip.offsetLeft + spaceShip.offsetWidth / 2 - missile.width / 2 + 'px';

            this.gameScreen.appendChild(m);
        }
    };
}
