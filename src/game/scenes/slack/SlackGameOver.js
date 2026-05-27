import { Scene } from 'phaser';
import { EventBus } from '../../EventBus';

export class SlackGameOver extends Scene
{
    constructor()
    {
        super('SlackGameOver');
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
        const bg = this.won ? 0x064e3b : 0x450a0a;

        if (this.textures.exists('office-bg')) {
            const bgImg = this.add.image(width / 2, height, 'office-bg')
                .setOrigin(0.5, 1)
                .setDepth(0);
            bgImg.setScale(width / bgImg.width);
            this.add.rectangle(width / 2, height / 2, width, height, bg, 0.75).setDepth(1);

            if (!this.won && this.textures.exists('employee-sheet')) {
                this.add.sprite(width / 2, height - 40, 'employee-sheet', 13)
                    .setOrigin(0.5, 1)
                    .setScale(0.85)
                    .setDepth(2);
            }
        }
        else {
            this.add.rectangle(width / 2, height / 2, width, height, bg, 0.95);
        }

        this.add.text(width / 2, height * 0.28, this.won ? 'QUA MẶT SẾP!' : 'BỊ BẮT RỒI!', {
            fontFamily: 'system-ui, sans-serif',
            fontSize: 48,
            fontStyle: 'bold',
            color: this.won ? '#6ee7b7' : '#fca5a5',
        }).setOrigin(0.5);

        if (this.reason) {
            this.add.text(width / 2, height * 0.4, this.reason, {
                fontFamily: 'system-ui, sans-serif',
                fontSize: 22,
                color: '#fecaca',
                align: 'center',
                wordWrap: { width: width - 120 },
            }).setOrigin(0.5);
        }

        this.add.text(width / 2, height * 0.5, `Điểm: ${this.score}`, {
            fontFamily: 'system-ui, sans-serif',
            fontSize: 28,
            color: '#f1f5f9',
        }).setOrigin(0.5);

        const retry = this.add.text(width / 2, height * 0.68, '[ CHƠI LẠI ]', {
            fontFamily: 'system-ui, sans-serif',
            fontSize: 28,
            color: '#22d3ee',
        }).setOrigin(0.5).setInteractive({ useHandCursor: true });

        retry.on('pointerdown', () => this.scene.start('SlackOffice'));

        const menu = this.add.text(width / 2, height * 0.78, '[ MENU ]', {
            fontFamily: 'system-ui, sans-serif',
            fontSize: 22,
            color: '#94a3b8',
        }).setOrigin(0.5).setInteractive({ useHandCursor: true });

        menu.on('pointerdown', () => this.scene.start('SlackMenu'));

        EventBus.emit('current-scene-ready', this);
    }
}
