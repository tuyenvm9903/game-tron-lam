import { BossPhase, SLACK_CONFIG } from './constants';

export class BossController
{
    constructor(scene, { onPhaseChange })
    {
        this.scene = scene;
        this.onPhaseChange = onPhaseChange;
        this.phase = BossPhase.SAFE;
        this.timer = null;
        this.enterSafe();
    }

    setPhase(phase)
    {
        this.phase = phase;
        this.onPhaseChange?.(phase);
    }

    clearTimer()
    {
        if (this.timer)
        {
            this.timer.remove(false);
            this.timer = null;
        }
    }

    schedule(ms, fn)
    {
        this.clearTimer();
        this.timer = this.scene.time.delayedCall(ms, fn);
    }

    enterSafe()
    {
        this.setPhase(BossPhase.SAFE);
        const delay = SLACK_CONFIG.safeMinMs
            + Math.random() * (SLACK_CONFIG.safeMaxMs - SLACK_CONFIG.safeMinMs);
        this.schedule(delay, () => this.enterWarning());
    }

    enterWarning()
    {
        this.setPhase(BossPhase.WARNING);
        const delay = SLACK_CONFIG.warningMinMs
            + Math.random() * (SLACK_CONFIG.warningMaxMs - SLACK_CONFIG.warningMinMs);
        this.schedule(delay, () => this.enterWatching());
    }

    enterWatching()
    {
        this.setPhase(BossPhase.WATCHING);
        const delay = SLACK_CONFIG.watchMinMs
            + Math.random() * (SLACK_CONFIG.watchMaxMs - SLACK_CONFIG.watchMinMs);
        this.schedule(delay, () => this.enterSafe());
    }

    destroy()
    {
        this.clearTimer();
    }
}
