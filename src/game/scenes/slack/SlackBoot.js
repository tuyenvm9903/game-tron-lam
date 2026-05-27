import { Scene } from 'phaser';

export class SlackBoot extends Scene
{
    constructor()
    {
        super('SlackBoot');
    }

    create()
    {
        this.scene.start('SlackPreloader');
    }
}
