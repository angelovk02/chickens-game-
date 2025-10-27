function initState() {
    return {
        keys: { KeyA: false, KeyD: false, Space: false },
        score: 0,
        scoreRate: 1,
        gameOver: false,
        killScore: 10,
        spaceShip: { width: 60, height: 60, posX: 600, posY: 20, speed: 5 },
        missile: { width: 40, height: 20, speed: 10, fireRate: 300, nextSpawnTimestamp: 0 },
        chickenStats: { width: 50, height: 50, speed: 4, nextSpawnTimestamp: 0, maxSpawnInterval: 2000 }
    };
}
