/** Layout tuned for office-bg.png at 1024×768 game resolution */
export const OFFICE_LAYOUT = {
    monitor: { x: 512, y: 358, w: 298, h: 168, radius: 6 },
    boss: { x: 512, y: 168 },
    hud: {
        phase: { x: 118, y: 40 },
        progressY: 718,
    },
};

export function createScreenTextures(scene)
{
    if (scene.textures.exists('screen-excel')) return;

    const w = 298;
    const h = 168;

    const excel = scene.textures.createCanvas('screen-excel', w, h);
    const ex = excel.getContext();
    ex.fillStyle = '#e8f5e9';
    ex.fillRect(0, 0, w, h);
    ex.strokeStyle = '#a5d6a7';
    ex.lineWidth = 1;
    for (let x = 0; x < w; x += 28) {
        ex.beginPath();
        ex.moveTo(x, 0);
        ex.lineTo(x, h);
        ex.stroke();
    }
    for (let y = 0; y < h; y += 22) {
        ex.beginPath();
        ex.moveTo(0, y);
        ex.lineTo(w, y);
        ex.stroke();
    }
    ex.fillStyle = '#2e7d32';
    ex.font = 'bold 13px Segoe UI, system-ui, sans-serif';
    ex.fillText('BÁO CÁO CÔNG VIỆC.xlsx', 14, 28);
    ex.fillStyle = '#1b5e20';
    ex.font = '11px Segoe UI, sans-serif';
    for (let r = 0; r < 5; r++) {
        ex.fillText(`Dòng ${r + 1}  |  ████████░░`, 14, 52 + r * 22);
    }
    excel.refresh();

    const tiktok = scene.textures.createCanvas('screen-tiktok', w, h);
    const tx = tiktok.getContext();
    const grad = tx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#0f0f0f');
    grad.addColorStop(0.5, '#1a1028');
    grad.addColorStop(1, '#2d1b4e');
    tx.fillStyle = grad;
    tx.fillRect(0, 0, w, h);
    const barColors = ['#fe2c55', '#25f4ee', '#fbbf24', '#a78bfa'];
    barColors.forEach((c, i) => {
        const bh = 40 + Math.random() * 90;
        tx.fillStyle = c;
        tx.fillRect(24 + i * 68, h - bh - 20, 48, bh);
    });
    tx.fillStyle = '#fff';
    tx.font = 'bold 22px system-ui';
    tx.fillText('♪ For You', 16, 32);
    tx.font = '12px system-ui';
    tx.fillStyle = '#fca5a5';
    tx.fillText('@clip_vui', 16, h - 14);
    tiktok.refresh();
}
