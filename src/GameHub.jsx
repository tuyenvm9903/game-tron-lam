const GAMES = [
    {
        id: 'slack',
        title: 'Sếp Đang Tới',
        description: 'Giữ để lưới web, thả khi sếp quay lại — kiểu Ám sát nhà vua / Murder.',
        tag: 'main',
    },
    {
        id: 'phaser',
        title: 'Phaser + React',
        description: 'Template demo — Phaser 4, React 19, EventBus.',
        tag: 'demo',
    },
    {
        id: 'reaction',
        title: 'Reaction Timer',
        description: 'Three.js — đo phản xạ, state WAITING → READY, phát hiện false start.',
        tag: 'reference',
        src: './references/reaction-game/index.html',
    },
    {
        id: 'shadow',
        title: 'Shadow Maze',
        description: 'Phaser 3 — stealth horror, AI pathfinding, raycast vision.',
        tag: 'reference',
        src: './references/shadow-maze/index.html',
    },
];

export function GameHub({ onSelect })
{
    return (
        <div className="hub">
            <header className="hub-header">
                <h1>START-UP Game Studio</h1>
                <p>Ám sát nhà vua · văn phòng · Phaser + React</p>
            </header>
            <div className="hub-grid">
                {GAMES.map((game) => (
                    <button
                        key={game.id}
                        type="button"
                        className="hub-card"
                        onClick={() => onSelect(game.id)}
                    >
                        <span className={`hub-tag hub-tag--${game.tag}`}>{game.tag}</span>
                        <h2>{game.title}</h2>
                        <p>{game.description}</p>
                    </button>
                ))}
            </div>
        </div>
    );
}

export function getGameFrameSrc(gameId)
{
    return GAMES.find((g) => g.id === gameId)?.src ?? null;
}
