import { Scene } from 'phaser';
import { EMPLOYEE_SHEET, registerEmployeeAnims } from '../../slack/employeeAnimations';

export class SlackPreloader extends Scene
{
    constructor()
    {
        super('SlackPreloader');
    }

    preload()
    {
        this.load.setPath('assets');
        this.load.image('office-bg', 'office-bg.png');
        this.load.spritesheet(EMPLOYEE_SHEET.key, EMPLOYEE_SHEET.path, {
            frameWidth: EMPLOYEE_SHEET.frameWidth,
            frameHeight: EMPLOYEE_SHEET.frameHeight,
        });

        const { width, height } = this.scale;
        const barW = Math.min(400, width - 80);
        const bar = this.add.rectangle(width / 2, height / 2, barW, 6, 0x334155);
        const fill = this.add.rectangle(width / 2 - barW / 2, height / 2, 4, 6, 0x22d3ee).setOrigin(0, 0.5);

        this.load.on('progress', (p) => {
            fill.width = 4 + (barW - 8) * p;
        });
    }

    create()
    {
        registerEmployeeAnims(this);
        this.scene.start('SlackMenu');
    }
}
