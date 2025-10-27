document.addEventListener('DOMContentLoaded', () => {
    let state = initState();
    let game = initGameObject();

    // Start screen stars
    initStarfield('starsCanvasStart');

    const keys = ['KeyA','KeyD','Space'];
    document.addEventListener('keydown', e => { if(keys.includes(e.code)) state.keys[e.code]=true; });
    document.addEventListener('keyup', e => { if(keys.includes(e.code)) state.keys[e.code]=false; });

    // Start game
    game.startScreen.addEventListener('click', () => {
        game.startScreen.style.display = 'none';
        game.gameScreen.style.display = 'block';

        initStarfield('starsCanvasGame');

        game.spaceShipElement = game.createSpaceShip(state.spaceShip);

        window.requestAnimationFrame(gameLoop.bind(null,state,game));
    });

    // Restart
    document.querySelector('.restart-btn').addEventListener('click', () => {
        const gameOver = document.querySelector('.game-over');
        Object.assign(state, initState());
        document.querySelectorAll('.missile,.chicken').forEach(el=>el.remove());
        game.spaceShipElement = game.createSpaceShip(state.spaceShip);
        game.gameScreen.style.display = 'block';
        gameOver.style.display = 'none';
        window.requestAnimationFrame(gameLoop.bind(null,state,game));
    });
});
