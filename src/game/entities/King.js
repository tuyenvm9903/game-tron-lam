import { LAYOUT, PHASE } from '../config/constants';

export class King
{
    constructor(scene)
    {
        this.scene = scene;
        const { x, y } = LAYOUT.king;

        this.group = scene.add.container(x, y).setDepth(30);
        this.shadow = scene.add.ellipse(0, 72, 70, 18, 0x000000, 0.35);
        this.bodyBack = scene.add.rectangle(0, 24, 62, 84, 0x2f2520, 0.9).setStrokeStyle(2, 0x8a6f4d, 0.8);
        this.bodyFront = scene.add.rectangle(0, 24, 64, 86, 0x6c2b23, 0.95).setStrokeStyle(2, 0xc98b66, 0.9).setVisible(false);
        this.sprite = scene.add.sprite(0, 10, 'actor-sheet', 0).setOrigin(0.5, 1).setScale(0.56).setTint(0xd6b58b);
        this.alert = scene.add.text(x, y - 56, '!', {
            fontFamily: 'Segoe UI, system-ui, sans-serif',
            fontSize: 72,
            fontStyle: 'bold',
            color: '#ef4444',
            stroke: '#3f0a0a',
            strokeThickness: 6,
        }).setOrigin(0.5).setDepth(40).setVisible(false);

        this.group.add([this.shadow, this.bodyBack, this.bodyFront, this.sprite]);
        this.setPhase(PHASE.SAFE);
    }

    setPhase(phase)
    {
        const watching = phase === PHASE.WATCHING;
        const warning = phase === PHASE.WARNING;

        this.alert.setVisible(watching);
        this.bodyFront.setVisible(watching);
        this.bodyBack.setVisible(!watching);
        this.sprite.play(watching ? 'king-front-idle' : 'king-back-idle', true);
        this.group.setScale(watching ? 1.06 : 1);

        this.scene.tweens.killTweensOf(this.group);
        if (warning) {
            this.scene.tweens.add({
                targets: this.group,
                x: LAYOUT.king.x - 8,
                yoyo: true,
                duration: 130,
                repeat: 2,
                ease: 'Sine.easeInOut',
            });
        }
    }
}
