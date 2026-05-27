import { Scene } from 'phaser';
import { EventBus } from '../../EventBus';

function drawRoundedPanel(g, x, y, w, h, r, fill, stroke, strokeAlpha = 1)
{
    g.clear();
    g.fillStyle(fill, 1);
    g.lineStyle(3, stroke, strokeAlpha);
    g.strokeRoundedRect(x - w / 2, y - h / 2, w, h, r);
    g.fillRoundedRect(x - w / 2, y - h / 2, w, h, r);
}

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

        const cardW = Math.min(480, width - 48);
        const cardH = 320;
        const cardX = width / 2;
        const cardY = height * 0.68;

        const paper = this.add.graphics().setDepth(2);
        drawRoundedPanel(paper, cardX, cardY, cardW, cardH, 16, 0xfdf6e3, 0x78350f, 0.85);
        this.add.rectangle(cardX, cardY - cardH * 0.42, cardW - 36, 3, 0xd4a574, 0.9).setDepth(3);

        const title = this.add.text(cardX, cardY - cardH * 0.38, 'SẾP ĐANG TỚI', {
            fontFamily: 'Georgia, "Times New Roman", serif',
            fontSize: 40,
            fontStyle: 'bold',
            color: '#7c2d12',
        }).setOrigin(0.5).setDepth(4);

        this.add.text(cardX, cardY - cardH * 0.22, 'Ám sát nhà vua — phiên bản công sở', {
            fontFamily: 'Segoe UI, system-ui, sans-serif',
            fontSize: 16,
            color: '#57534e',
        }).setOrigin(0.5).setDepth(4);

        const lines = [
            'Giữ chuột / SPACE → lưới TikTok',
            'Sếp quay lại → thả ngay (giả Excel)',
            'Bị bắt khi còn giữ = thua',
            'Hoàn thành 3 phiên để thắng',
        ];

        lines.forEach((line, i) => {
            this.add.text(cardX - cardW * 0.42, cardY - cardH * 0.06 + i * 28, line, {
                fontFamily: 'Segoe UI, system-ui, sans-serif',
                fontSize: 15,
                color: '#44403c',
            }).setOrigin(0, 0.5).setDepth(4);
        });

        const startY = cardY + cardH * 0.34;
        const startW = 220;
        const startH = 52;

        const startBg = this.add.graphics().setDepth(4);
        startBg.fillStyle(0x92400e, 1);
        startBg.fillRoundedRect(cardX - startW / 2, startY - startH / 2, startW, startH, 12);
        startBg.lineStyle(2, 0xfde68a, 0.9);
        startBg.strokeRoundedRect(cardX - startW / 2, startY - startH / 2, startW, startH, 12);

        const startBtn = this.add.text(cardX, startY, 'VÀO LÀM', {
            fontFamily: 'Segoe UI, system-ui, sans-serif',
            fontSize: 22,
            fontStyle: 'bold',
            color: '#fffbeb',
        }).setOrigin(0.5).setDepth(5);

        const startZone = this.add
            .zone(cardX, startY, startW + 20, startH + 16)
            .setInteractive({ useHandCursor: true })
            .setDepth(6);

        this.goPlay = () => {
            if (this.scene.isActive('SlackMenu')) {
                this.scene.start('SlackOffice');
            }
        };

        startZone.on('pointerover', () => {
            startBg.clear();
            startBg.fillStyle(0xb45309, 1);
            startBg.fillRoundedRect(cardX - startW / 2, startY - startH / 2, startW, startH, 12);
            startBg.lineStyle(2, 0xfde68a, 1);
            startBg.strokeRoundedRect(cardX - startW / 2, startY - startH / 2, startW, startH, 12);
            startBtn.setColor('#ffffff');
        });
        startZone.on('pointerout', () => {
            startBg.clear();
            startBg.fillStyle(0x92400e, 1);
            startBg.fillRoundedRect(cardX - startW / 2, startY - startH / 2, startW, startH, 12);
            startBg.lineStyle(2, 0xfde68a, 0.9);
            startBg.strokeRoundedRect(cardX - startW / 2, startY - startH / 2, startW, startH, 12);
            startBtn.setColor('#fffbeb');
        });
        startZone.on('pointerup', this.goPlay);

        this.add.text(cardX, startY + startH * 0.65, 'SPACE hoặc ENTER', {
            fontFamily: 'Segoe UI, system-ui, sans-serif',
            fontSize: 13,
            color: '#78716c',
        }).setOrigin(0.5).setDepth(4);

        this.input.keyboard.on('keydown-SPACE', this.goPlay);
        this.input.keyboard.on('keydown-ENTER', this.goPlay);

        this.tweens.add({
            targets: title,
            y: title.y - 4,
            duration: 1800,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut',
        });

        EventBus.emit('current-scene-ready', this);
    }

    drawBackdrop(width, height)
    {
        if (this.textures.exists('office-bg')) {
            this.bgImage = this.add.image(width / 2, height, 'office-bg')
                .setOrigin(0.5, 1)
                .setDepth(0);
            this.bgImage.setScale((width / this.bgImage.width) * 1.02);

            this.add.rectangle(width / 2, height / 2, width, height, 0x292524, 0.28).setDepth(1);
            this.add.rectangle(width / 2, 0, width, height * 0.35, 0x1c1917, 0.15).setOrigin(0.5, 0).setDepth(1);
        }
        else {
            this.add.rectangle(width / 2, height / 2, width, height, 0x292524).setDepth(0);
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
