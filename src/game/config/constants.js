export const GAME_SIZE = {
    width: 1024,
    height: 768,
};

export const PHASE = {
    SAFE: 'safe',
    WARNING: 'warning',
    WATCHING: 'watching',
};

export const GAMEPLAY = {
    progressPerMs: 0.03,
    scorePerMs: 0.05,
    minuteTickMs: 250,
};

export const WORK_DAY = {
    startMinute: 8 * 60 + 30,
    lunchStartMinute: 12 * 60,
    lunchEndMinute: 13 * 60,
    endMinute: 17 * 60 + 30,
};

export const ROUND_TIMINGS = [
    { safeMin: 2500, safeMax: 5200, warningMin: 520, warningMax: 920, watchMin: 1200, watchMax: 2000 },
    { safeMin: 2000, safeMax: 4400, warningMin: 420, warningMax: 760, watchMin: 1500, watchMax: 2300 },
    { safeMin: 1600, safeMax: 3400, warningMin: 300, warningMax: 620, watchMin: 1800, watchMax: 2600 },
];

export const LAYOUT = {
    king: { x: 760, y: 286 },
    player: { x: 498, y: 572, scale: 0.86 },
    monitor: { x: 500, y: 474, width: 264, height: 164 },
};
