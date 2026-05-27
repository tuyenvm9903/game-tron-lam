import { Scene } from 'phaser';
import { EventBus } from '../../EventBus';

export class SlackMenu extends Scene
{
    constructor()
    {
        super('SlackMenu');
    }

    create()
    {
        const { width, height } = this.scale;

        this.drawBackdrop(width, height);

        const panel = this.add.rectangle(width / 2, height / 2, 640, 520, 0x0f172a, 0.82)
            .setStrokeStyle(2, 0xffffff, 0.12)
            .setDepth(2);

        this.add.text(width / 2, height * 0.22, 'SẾP ĐANG TỚI', {
            fontFamily: 'Segoe UI, system-ui, sans-serif',
            fontSize: 48,
            fontStyle: 'bold',
            color: '#f8fafc',
        }).setOrigin(0.5).setDepth(3);

        this.add.text(width / 2, height * 0.31, 'Kiểu Ám sát nhà vua — phiên bản văn phòng', {
            fontFamily: 'Segoe UI, system-ui, sans-serif',
            fontSize: 18,
            color: '#94a3b8',
        }).setOrigin(0.5).setDepth(3);

        const lines = [
            'Giữ chuột hoặc SPACE = lưới TikTok',
            'Sếp quay lại → THẢ ngay (giả vờ Excel)',
            'Bị bắt khi đang lưới = Game Over',
            'Hoàn thành 3 phiên lưới để thắng',
        ];

        lines.forEach((line, i) => {
            this.add.text(width / 2, height * 0.42 + i * 34, `• ${line}`, {
                fontFamily: 'Segoe UI, system-ui, sans-serif',
                fontSize: 17,
                color: '#e2e8f0',
            }).setOrigin(0.5).setDepth(3);
        });

        const startY = height * 0.76;

        const startBtn = this.add.text(width / 2, startY, 'BẮT ĐẦU', {
            fontFamily: 'Segoe UI, system-ui, sans-serif',
            fontSize: 28,
            fontStyle: 'bold',
            color: '#0f172a',
            backgroundColor: '#22d3ee',
            padding: { x: 28, y: 12 },
        }).setOrigin(0.5).setDepth(3);

        const startZone = this.add
            .zone(width / 2, startY, 280, 64)
            .setInteractive({ useHandCursor: true })
            .setDepth(4);

        this.goPlay = () => {
            if (this.scene.isActive('SlackMenu')) {
                this.scene.start('SlackOffice');
            }
        };

        startZone.on('pointerover', () => startBtn.setBackgroundColor('#67e8f9'));
        startZone.on('pointerout', () => startBtn.setBackgroundColor('#22d3ee'));
        startZone.on('pointerup', this.goPlay);

        this.input.keyboard.on('keydown-SPACE', this.goPlay);
        this.input.keyboard.on('keydown-ENTER', this.goPlay);

        EventBus.emit('current-scene-ready', this);
    }

    drawBackdrop(width, height)
    {
        if (this.textures.exists('office-bg')) {
            const bg = this.add.image(width / 2, height / 2, 'office-bg').setDepth(0);
            const scale = Math.max(width / bg.width, height / bg.height);
            bg.setScale(scale * 1.05);
            this.add.rectangle(width / 2, height / 2, width, height, 0x0f172a, 0.55).setDepth(1);
        }
        else {
            this.add.rectangle(width / 2, height / 2, width, height, 0x0f172a).setDepth(0);
        }
    }

    shutdown()
    {
        if (this.goPlay) {
            this.input.keyboard.off('keydown-SPACE', this.goPlay);
            this.input.keyboard.off('keydown-ENTER', this.goPlay);
        }
    }
}
