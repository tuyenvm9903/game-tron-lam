/** Spritesheet 1024×768 — lưới 4×4, mỗi ô 256×192 */
export const EMPLOYEE_SHEET = {
    key: 'employee-sheet',
    path: 'employee-sheet.png',
    frameWidth: 256,
    frameHeight: 192,
    cols: 4,
};

export const EMP_FRAMES = {
    standIdle: 0,
    standPhone: 1,
    standPhoneNervous: 2,
    standScheming: 3,
    deskTyping: 4,
    deskSmirk: 5,
    deskNervous: 6,
    deskSlack: 7,
    deskStartle: 8,
    deskPanic: 9,
    deskCaught: 10,
    deskFall: 11,
    standSad: 12,
    standDefeat: 13,
};

function frames(scene, indices)
{
    return indices.map((frame) => ({ key: EMPLOYEE_SHEET.key, frame }));
}

export function registerEmployeeAnims(scene)
{
    const remove = (key) => {
        if (scene.anims.exists(key)) {
            scene.anims.remove(key);
        }
    };

    const create = (key, indices, frameRate = 5, repeat = -1) => {
        remove(key);
        scene.anims.create({
            key,
            frames: frames(scene, indices),
            frameRate,
            repeat,
        });
    };

    create('emp-typing', [EMP_FRAMES.deskTyping, EMP_FRAMES.deskSmirk], 3);
    create('emp-phone', [EMP_FRAMES.deskSlack, EMP_FRAMES.standPhone], 4);
    create('emp-slack-desk', [EMP_FRAMES.deskSlack, EMP_FRAMES.deskSmirk], 3);
    create('emp-nervous', [EMP_FRAMES.deskNervous, EMP_FRAMES.deskStartle], 5);
    create('emp-caught', [EMP_FRAMES.deskPanic, EMP_FRAMES.deskCaught, EMP_FRAMES.deskFall], 7, 0);
    create('emp-coworker', [EMP_FRAMES.deskTyping, EMP_FRAMES.deskSmirk], 3);
}
