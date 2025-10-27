function modifySpaceShipPosition(state, game) {
    const ship = game.spaceShipElement;
    if (!ship) return;

    if (state.keys.KeyA) {
        state.spaceShip.posX = Math.max(state.spaceShip.posX - state.spaceShip.speed, 0);
        ship.classList.add('move-left'); ship.classList.remove('move-right');
    } else if (state.keys.KeyD) {
        state.spaceShip.posX = Math.min(state.spaceShip.posX + state.spaceShip.speed, game.gameScreen.offsetWidth - state.spaceShip.width);
        ship.classList.add('move-right'); ship.classList.remove('move-left');
    } else ship.classList.remove('move-left', 'move-right');

    ship.style.left = state.spaceShip.posX + 'px';
    ship.style.bottom = state.spaceShip.posY + 'px';
}

function detectCollision(a, b) {
    const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
    return !(ra.top > rb.bottom || ra.bottom < rb.top || ra.left > rb.right || ra.right < rb.left);
}

function showGameOverScreen(state, game) {
    const gameOver = document.querySelector('.game-over');
    const finalScore = document.querySelector('.final-score');
    game.gameScreen.style.display = 'none';
    gameOver.style.display = 'flex';
    finalScore.textContent = `You had ${state.score} pts.`;
}
function gameLoop(state, game, timestamp = 0) {
    modifySpaceShipPosition(state, game);

    // Fire missiles
    if (state.keys.Space && timestamp >= state.missile.nextSpawnTimestamp) {
        game.createMissile(game.spaceShipElement, state.missile); // pass DOM element!
        state.missile.nextSpawnTimestamp = timestamp + state.missile.fireRate;
    }

    // Spawn chickens
    if (timestamp >= state.chickenStats.nextSpawnTimestamp) {
        game.createChickens(state.chickenStats);
        state.chickenStats.nextSpawnTimestamp = timestamp + Math.random() * state.chickenStats.maxSpawnInterval;
    }

    // Move chickens down
    document.querySelectorAll('.chicken').forEach(ch => {
        let y = parseFloat(ch.style.top);
        ch.style.top = (y + state.chickenStats.speed) + 'px';

        if (detectCollision(ch, game.spaceShipElement)) state.gameOver = true;
        if (y > game.gameScreen.offsetHeight) ch.remove();
    });

    // Move missiles up
    document.querySelectorAll('.missile').forEach(ms => {
        let y = parseFloat(ms.style.bottom);
        ms.style.bottom = (y + state.missile.speed) + 'px';

        // remove if offscreen
        if (y > game.gameScreen.offsetHeight) ms.remove();

        // check collision
        document.querySelectorAll('.chicken').forEach(ch => {
            if (detectCollision(ms, ch)) {
                state.score += state.killScore;
                ch.remove();
                ms.remove();
            }
        });
    });

    game.scoreElement.textContent = `${state.score} pts`;

    if (state.gameOver) showGameOverScreen(state, game);
    else {
        state.score += state.scoreRate;
        window.requestAnimationFrame(gameLoop.bind(null, state, game));
    }
}
