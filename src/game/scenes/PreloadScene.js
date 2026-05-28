import { Scene } from 'phaser';
import { SHEET, registerAnimations } from '../config/animations';

export class PreloadScene extends Scene
{
    constructor()
    {
        super('PreloadScene');
    }

    preload()
    {
        this.load.setPath('assets');
        this.load.image('office-bg', 'office-bg.png');
        this.load.image('screen-work', 'screen-excel.png');
        this.load.image('screen-kill', 'screen-tiktok.png');
        this.load.spritesheet(SHEET.key, SHEET.file, {
            frameWidth: SHEET.frameWidth,
            frameHeight: SHEET.frameHeight,
        });

        const { width, height } = this.scale;
        const barWidth = Math.min(420, width - 120);
        this.add.rectangle(width / 2, height / 2, barWidth, 8, 0x334155);
        const fill = this.add.rectangle(width / 2 - barWidth / 2, height / 2, 4, 8, 0x22d3ee).setOrigin(0, 0.5);
        this.load.on('progress', (value) => {
            fill.width = 4 + (barWidth - 8) * value;
        });
    }

    create()
    {
        registerAnimations(this);
        this.scene.start('MenuScene');
    }
}
