import { LAYOUT } from '../config/constants';

export class Assassin
{
    constructor(scene)
    {
        this.scene = scene;
        this.holding = false;
        this.caughtState = false;

        const { x, y, scale } = LAYOUT.player;
        this.shadow = scene.add.ellipse(x, y + 2, 88, 24, 0x000000, 0.3).setDepth(24);
        this.sprite = scene.add.sprite(x, y, 'actor-sheet', 4)
            .setOrigin(0.5, 1)
            .setScale(scale)
            .setDepth(26)
            .setTint(0xb79772);
        this.sprite.play('assassin-idle');
    }

    setHolding(active)
    {
        if (this.caughtState) return;
        if (this.holding === active) return;
        this.holding = active;
        this.sprite.play(active ? 'assassin-stab' : 'assassin-idle', true);
    }

    panicRelease()
    {
        if (this.caughtState || this.holding) return;
        this.sprite.play('assassin-panic', true);
    }

    caught()
    {
        if (this.caughtState) return;
        this.caughtState = true;
        this.sprite.play('assassin-caught', true);
    }
}
