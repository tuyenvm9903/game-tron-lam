import { PHASE, ROUND_TIMINGS } from '../config/constants';

const randomBetween = (min, max) => min + Math.random() * (max - min);

export class PhaseSystem
{
    constructor(scene, { getRound, onPhase })
    {
        this.scene = scene;
        this.getRound = getRound;
        this.onPhase = onPhase;
        this.phase = PHASE.SAFE;
        this.timer = null;
        this.enterSafe();
    }

    profile()
    {
        const roundIndex = Math.max(1, this.getRound()) - 1;
        return ROUND_TIMINGS[Math.min(roundIndex, ROUND_TIMINGS.length - 1)];
    }

    setPhase(phase)
    {
        this.phase = phase;
        this.onPhase?.(phase);
    }

    schedule(ms, fn)
    {
        this.clear();
        this.timer = this.scene.time.delayedCall(ms, fn);
    }

    enterSafe()
    {
        const cfg = this.profile();
        this.setPhase(PHASE.SAFE);
        this.schedule(randomBetween(cfg.safeMin, cfg.safeMax), () => this.enterWarning());
    }

    enterWarning()
    {
        const cfg = this.profile();
        this.setPhase(PHASE.WARNING);
        this.schedule(randomBetween(cfg.warningMin, cfg.warningMax), () => this.enterWatching());
    }

    enterWatching()
    {
        const cfg = this.profile();
        this.setPhase(PHASE.WATCHING);
        this.schedule(randomBetween(cfg.watchMin, cfg.watchMax), () => this.enterSafe());
    }

    clear()
    {
        if (this.timer) {
            this.timer.remove(false);
            this.timer = null;
        }
    }

    destroy()
    {
        this.clear();
    }
}
