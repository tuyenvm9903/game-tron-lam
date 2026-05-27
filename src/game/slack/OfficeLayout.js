/** Layout — nền office-bg 1024×576, căn đáy game 1024×768 */
export const OFFICE_LAYOUT = {
    monitor: { x: 378, y: 442, w: 172, h: 96 },
    boss: { x: 512, y: 200 },
    employee: {
        x: 272,
        y: 628,
        scale: 0.8,
    },
    /** Đồng nghiệp xa — nhỏ, mờ, không trùng bàn chính */
    coworkers: [
        { x: 668, y: 398, scale: 0.28, frame: 6, flipX: false },
        { x: 858, y: 408, scale: 0.26, frame: 4, flipX: true },
    ],
    hud: {
        phase: { x: 118, y: 40 },
        progressY: 718,
        actionPill: { x: 24, y: 108 },
    },
};

export function createScreenTextures(scene)
{
    const w = OFFICE_LAYOUT.monitor.w;
    const h = OFFICE_LAYOUT.monitor.h;

    ['screen-excel', 'screen-tiktok'].forEach((key) => {
        if (scene.textures.exists(key)) {
            scene.textures.remove(key);
        }
    });

    const bezel = scene.textures.createCanvas('screen-excel', w, h);
    const ex = bezel.getContext();
    ex.fillStyle = '#0f172a';
    ex.fillRect(0, 0, w, h);
    ex.fillStyle = '#dcfce7';
    ex.fillRect(4, 4, w - 8, h - 8);
    ex.strokeStyle = '#86efac';
    ex.lineWidth = 1;
    for (let x = 8; x < w - 8; x += 22) {
        ex.beginPath();
        ex.moveTo(x, 8);
        ex.lineTo(x, h - 8);
        ex.stroke();
    }
    for (let y = 8; y < h - 8; y += 18) {
        ex.beginPath();
        ex.moveTo(8, y);
        ex.lineTo(w - 8, y);
        ex.stroke();
    }
    ex.fillStyle = '#14532d';
    ex.font = `bold ${Math.max(9, Math.floor(w * 0.05))}px Segoe UI, sans-serif`;
    ex.fillText('Báo cáo.xlsx', 12, 20);
    ex.fillStyle = '#166534';
    ex.font = `${Math.max(8, Math.floor(w * 0.04))}px Segoe UI, sans-serif`;
    for (let r = 0; r < 3; r++) {
        ex.fillText(`D${r + 1} ██████░░`, 12, 36 + r * 16);
    }
    bezel.refresh();

    const tiktok = scene.textures.createCanvas('screen-tiktok', w, h);
    const tx = tiktok.getContext();
    tx.fillStyle = '#0f172a';
    tx.fillRect(0, 0, w, h);
    const grad = tx.createLinearGradient(4, 4, w - 4, h - 4);
    grad.addColorStop(0, '#0a0a0a');
    grad.addColorStop(1, '#2d1b4e');
    tx.fillStyle = grad;
    tx.fillRect(4, 4, w - 8, h - 8);
    const barColors = ['#fe2c55', '#25f4ee', '#fbbf24', '#a78bfa'];
    const barW = Math.floor((w - 36) / 4);
    barColors.forEach((c, i) => {
        const bh = 28 + Math.random() * (h * 0.4);
        tx.fillStyle = c;
        tx.fillRect(10 + i * (barW + 5), h - bh - 12, barW - 3, bh);
    });
    tx.fillStyle = '#fff';
    tx.font = `bold ${Math.max(11, Math.floor(w * 0.065))}px system-ui`;
    tx.fillText('For You', 10, 22);
    tiktok.refresh();
}
