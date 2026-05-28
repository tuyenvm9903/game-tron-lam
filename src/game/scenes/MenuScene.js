import { Scene } from 'phaser';
import { EventBus } from '../core/EventBus';

export class MenuScene extends Scene
{
    constructor()
    {
        super('MenuScene');
    }

    create()
    {
        const { width, height } = this.scale;
        const centerX = width / 2;
        const centerY = height / 2;

        if (this.textures.exists('office-bg')) {
            const bg = this.add.image(centerX, centerY, 'office-bg').setOrigin(0.5).setDepth(0);
            const coverScale = Math.max(width / bg.width, height / bg.height);
            bg.setScale(coverScale);
            this.add.rectangle(centerX, centerY, width, height, 0x0f172a, 0.66).setDepth(1);
        } else {
            this.add.rectangle(centerX, centerY, width, height, 0x0f172a).setDepth(0);
        }

        const panelW = Math.min(760, width - 80);
        const panelH = Math.min(460, height - 120);
        this.add.rectangle(centerX, centerY, panelW, panelH, 0x020617, 0.5)
            .setStrokeStyle(2, 0xfef08a, 0.3)
            .setDepth(2);

        this.add.text(centerX, centerY - 165, 'MURDER THE KING', {
            fontFamily: 'Georgia, "Times New Roman", serif',
            fontSize: 56,
            fontStyle: 'bold',
            color: '#fef08a',
            stroke: '#422006',
            strokeThickness: 8,
        }).setOrigin(0.5).setDepth(3);

        this.add.text(centerX, centerY - 112, 'Giữ để ám sát - Thả trước khi sếp quay lại', {
            fontFamily: 'Segoe UI, system-ui, sans-serif',
            fontSize: 20,
            color: '#cbd5e1',
        }).setOrigin(0.5).setDepth(3);

        const rules = [
            '1. GIỮ chuột hoặc SPACE để ám sát khi sếp quay lưng.',
            '2. WARNING xuất hiện: THẢ NGAY để giả vờ vô tội.',
            '3. Nếu sếp nhìn thấy bạn còn giữ, bạn bị xử tử.',
            '4. Đầy thanh tiến độ trong 3 màn để cướp ngôi.',
        ];
        rules.forEach((line, index) => {
            this.add.text(centerX, centerY - 36 + index * 38, line, {
                fontFamily: 'Segoe UI, system-ui, sans-serif',
                fontSize: 19,
                color: '#e2e8f0',
            }).setOrigin(0.5).setDepth(3);
        });

        const startBtn = this.add.text(centerX, centerY + 164, '[ BẮT ĐẦU ÁM SÁT ]', {
            fontFamily: 'Segoe UI, system-ui, sans-serif',
            fontSize: 34,
            fontStyle: 'bold',
            color: '#fca5a5',
            backgroundColor: '#450a0acc',
            padding: { x: 18, y: 10 },
        }).setOrigin(0.5).setDepth(3).setInteractive({ useHandCursor: true });

        this.start = () => this.scene.start('PlayScene');
        startBtn.on('pointerup', this.start);
        this.input.keyboard.on('keydown-SPACE', this.start);
        this.input.keyboard.on('keydown-ENTER', this.start);

        EventBus.emit('current-scene-ready', this);
    }

    shutdown()
    {
        this.input.keyboard.off('keydown-SPACE', this.start);
        this.input.keyboard.off('keydown-ENTER', this.start);
    }
}
