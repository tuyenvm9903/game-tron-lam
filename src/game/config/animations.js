export const SHEET = {
    key: 'actor-sheet',
    file: 'employee-sheet.png',
    frameWidth: 256,
    frameHeight: 192,
};

const FRAMES = {
    kingBack: 0,
    kingFront: 2,
    assassinIdle: 4,
    assassinStab: 7,
    assassinPanic: 8,
    assassinCaught: 10,
    assassinFall: 11,
};

const buildFrames = (indices) => indices.map((frame) => ({ key: SHEET.key, frame }));

export function registerAnimations(scene)
{
    const recreate = (key, indices, frameRate, repeat = -1) => {
        if (scene.anims.exists(key)) scene.anims.remove(key);
        scene.anims.create({ key, frames: buildFrames(indices), frameRate, repeat });
    };

    recreate('king-back-idle', [FRAMES.kingBack, 1], 2);
    recreate('king-front-idle', [FRAMES.kingFront, 1], 3);
    recreate('assassin-idle', [FRAMES.assassinIdle, 5], 3);
    recreate('assassin-stab', [FRAMES.assassinStab, 5], 6);
    recreate('assassin-panic', [FRAMES.assassinPanic, FRAMES.assassinIdle], 8, 0);
    recreate('assassin-caught', [9, FRAMES.assassinCaught, FRAMES.assassinFall], 7, 0);
}
