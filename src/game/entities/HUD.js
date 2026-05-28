import { PHASE } from '../config/constants';

export class HUD
{
    constructor(scene)
    {
        this.scene = scene;
        this.lastStatus = '';
        this.lastColor = '';
        const { width, height } = scene.scale;
        const progressY = height - 40;

        this.phaseBadge = scene.add.rectangle(130, 90, 220, 44, 0x16a34a, 0.95)
            .setStrokeStyle(2, 0xffffff, 0.25)
            .setDepth(100);
        this.phaseText = scene.add.text(130, 90, 'SẾP QUAY LƯNG', {
            fontFamily: 'Segoe UI, system-ui, sans-serif',
            fontSize: 15,
            fontStyle: 'bold',
            color: '#052e16',
        }).setOrigin(0.5).setDepth(101);

        this.scoreText = scene.add.text(20, 20, 'Điểm: 0', {
            fontFamily: 'Segoe UI, system-ui, sans-serif',
            fontSize: 17,
            color: '#f8fafc',
            backgroundColor: '#00000099',
            padding: { x: 10, y: 6 },
        }).setDepth(100);

        this.comboText = scene.add.text(20, 58, 'Combo x1', {
            fontFamily: 'Segoe UI, system-ui, sans-serif',
            fontSize: 15,
            color: '#fcd34d',
            backgroundColor: '#00000088',
            padding: { x: 10, y: 5 },
        }).setDepth(100);

        this.clockText = scene.add.text(width - 20, 20, '08:30', {
            fontFamily: 'Segoe UI, system-ui, sans-serif',
            fontSize: 17,
            color: '#f8fafc',
            backgroundColor: '#00000099',
            padding: { x: 10, y: 6 },
        }).setOrigin(1, 0).setDepth(100);

        this.shiftText = scene.add.text(width - 20, 58, 'Ca sáng', {
            fontFamily: 'Segoe UI, system-ui, sans-serif',
            fontSize: 15,
            color: '#cbd5e1',
            backgroundColor: '#00000088',
            padding: { x: 10, y: 5 },
        }).setOrigin(1, 0).setDepth(100);

        scene.add.rectangle(width / 2, progressY, width - 64, 22, 0x000000, 0.56)
            .setStrokeStyle(1, 0xffffff, 0.2)
            .setDepth(100);
        this.progressFill = scene.add.rectangle(44, progressY, 4, 14, 0x22d3ee)
            .setOrigin(0, 0.5)
            .setDepth(101);

        this.statusText = scene.add.text(width / 2, progressY - 42, 'Giữ để ám sát khi sếp quay lưng', {
            fontFamily: 'Segoe UI, system-ui, sans-serif',
            fontSize: 19,
            fontStyle: 'bold',
            color: '#e2e8f0',
            backgroundColor: '#000000aa',
            padding: { x: 16, y: 8 },
        }).setOrigin(0.5).setDepth(101);
    }

    setPhase(phase)
    {
        const byPhase = {
            [PHASE.SAFE]: { fill: 0x16a34a, text: 'SẾP QUAY LƯNG', color: '#052e16' },
            [PHASE.WARNING]: { fill: 0xf59e0b, text: 'CHUẨN BỊ DỪNG', color: '#422006' },
            [PHASE.WATCHING]: { fill: 0xdc2626, text: 'SẾP ĐANG NHÌN', color: '#450a0a' },
        };
        const cfg = byPhase[phase];
        this.phaseBadge.setFillStyle(cfg.fill, 0.95);
        this.phaseText.setText(cfg.text);
        this.phaseText.setColor(cfg.color);
    }

    setLunchPhase()
    {
        this.phaseBadge.setFillStyle(0x64748b, 0.95);
        this.phaseText.setText('NGHỈ TRƯA');
        this.phaseText.setColor('#0f172a');
    }

    setStatus(text, color = '#e2e8f0')
    {
        if (this.lastStatus === text && this.lastColor === color) return;
        this.lastStatus = text;
        this.lastColor = color;
        this.statusText.setText(text);
        this.statusText.setColor(color);
    }

    setScore(score)
    {
        this.scoreText.setText(`Điểm: ${score}`);
    }

    setCombo(combo)
    {
        this.comboText.setText(`Combo x${combo}`);
        this.comboText.setColor(combo > 1 ? '#f59e0b' : '#fcd34d');
    }

    setClock(totalMinutes)
    {
        const hh = Math.floor(totalMinutes / 60);
        const mm = totalMinutes % 60;
        const paddedH = String(hh).padStart(2, '0');
        const paddedM = String(mm).padStart(2, '0');
        this.clockText.setText(`${paddedH}:${paddedM}`);
    }

    setShiftLabel(label)
    {
        this.shiftText.setText(label);
    }

    setProgress(progress, holding)
    {
        const maxWidth = this.scene.scale.width - 88;
        this.progressFill.width = 4 + maxWidth * (progress / 100);
        this.progressFill.setFillStyle(holding ? 0xf472b6 : 0x22d3ee);
    }
}
