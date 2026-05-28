import { Scene } from 'phaser';
import { EventBus } from '../core/EventBus';

export class GameOverScene extends Scene
{
    constructor()
    {
        super('GameOverScene');
    }

    init(data)
    {
        this.won = data?.won ?? false;
        this.score = data?.score ?? 0;
        this.reason = data?.reason ?? '';
    }

    create()
    {
        const { width, height } = this.scale;
        const bgColor = this.won ? 0x064e3b : 0x450a0a;

        if (this.textures.exists('office-bg')) {
            const bg = this.add.image(width / 2, height / 2, 'office-bg').setOrigin(0.5);
            const coverScale = Math.max(width / bg.width, height / bg.height);
            bg.setScale(coverScale);
            this.add.rectangle(width / 2, height / 2, width, height, bgColor, 0.78);
        } else {
            this.add.rectangle(width / 2, height / 2, width, height, bgColor, 0.95);
        }

        this.add.text(width / 2, height * 0.28, this.won ? 'YOU TOOK THE THRONE' : 'EXECUTED', {
            fontFamily: 'Segoe UI, system-ui, sans-serif',
            fontSize: 46,
            fontStyle: 'bold',
            color: this.won ? '#86efac' : '#fca5a5',
        }).setOrigin(0.5);

        if (this.reason) {
            this.add.text(width / 2, height * 0.4, this.reason, {
                fontFamily: 'Segoe UI, system-ui, sans-serif',
                fontSize: 21,
                color: '#e2e8f0',
                align: 'center',
                wordWrap: { width: width - 120 },
            }).setOrigin(0.5);
        }

        this.add.text(width / 2, height * 0.5, `Điểm: ${this.score}`, {
            fontFamily: 'Segoe UI, system-ui, sans-serif',
            fontSize: 30,
            color: '#f8fafc',
        }).setOrigin(0.5);

        this.add.text(width / 2, height * 0.68, '[ CHƠI LẠI ]', {
            fontFamily: 'Segoe UI, system-ui, sans-serif',
            fontSize: 30,
            color: '#22d3ee',
            backgroundColor: '#00000066',
            padding: { x: 12, y: 8 },
        }).setOrigin(0.5).setInteractive({ useHandCursor: true }).on('pointerdown', () => {
            this.scene.start('PlayScene');
        });

        this.add.text(width / 2, height * 0.78, '[ MENU ]', {
            fontFamily: 'Segoe UI, system-ui, sans-serif',
            fontSize: 22,
            color: '#cbd5e1',
        }).setOrigin(0.5).setInteractive({ useHandCursor: true }).on('pointerdown', () => {
            this.scene.start('MenuScene');
        });

        EventBus.emit('current-scene-ready', this);
    }
}
