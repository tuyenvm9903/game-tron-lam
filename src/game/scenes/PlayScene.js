import { BlendModes, Scene } from 'phaser';
import { GAMEPLAY, LAYOUT, PHASE, WORK_DAY } from '../config/constants';
import { EventBus } from '../core/EventBus';
import { PhaseSystem } from '../systems/PhaseSystem';
import { King } from '../entities/King';
import { Assassin } from '../entities/Assassin';
import { HUD } from '../entities/HUD';

export class PlayScene extends Scene
{
    constructor()
    {
        super('PlayScene');
    }

    create()
    {
        const { width, height } = this.scale;
        this.score = 0;
        this.progress = 0;
        this.holding = false;
        this.gameOverState = false;
        this.inLunchBreak = false;
        this.currentMinute = WORK_DAY.startMinute;
        this.minuteAccumulator = 0;
        this.combo = 1;
        this.comboHoldMs = 0;
        this.comboReleaseMs = 0;
        this.comboDropDelayMs = 2200;
        this.warningStartedAt = 0;

        this.drawBackdrop(width, height);
        this.createMonitor();
        this.king = new King(this);
        this.assassin = new Assassin(this);
        this.hud = new HUD(this);
        this.bindInput();

        this.phaseSystem = new PhaseSystem(this, {
            getRound: () => this.getDifficultyTier(),
            onPhase: (phase) => this.onPhaseChange(phase),
        });

        this.hud.setScore(this.score);
        this.hud.setCombo(this.combo);
        this.hud.setProgress(this.progress, this.holding);
        this.hud.setClock(this.currentMinute);
        this.hud.setShiftLabel('Ca sáng');
        EventBus.emit('current-scene-ready', this);
    }

    drawBackdrop(width, height)
    {
        if (this.textures.exists('office-bg')) {
            const bg = this.add.image(width / 2, height / 2, 'office-bg').setOrigin(0.5).setDepth(0);
            const coverScale = Math.max(width / bg.width, height / bg.height);
            bg.setScale(coverScale);
        } else {
            this.add.rectangle(width / 2, height / 2, width, height, 0x0f172a).setDepth(0);
        }
        this.add.rectangle(width / 2, height / 2, width, height, 0x020617, 0.46).setDepth(1);
        this.vignette = this.add.rectangle(width / 2, height / 2, width, height, 0x4a1f18, 0.14)
            .setDepth(20)
            .setBlendMode(BlendModes.MULTIPLY);
    }

    createMonitor()
    {
        const { x, y, width, height } = LAYOUT.monitor;
        this.monitorGlow = this.add.rectangle(x, y, width + 10, height + 10, 0x000000, 0)
            .setStrokeStyle(2, 0x64748b, 0.4)
            .setDepth(15);
        this.screen = this.add.image(x, y, this.textures.exists('screen-work') ? 'screen-work' : '__WHITE')
            .setDisplaySize(width, height)
            .setDepth(16);
        if (!this.textures.exists('screen-work')) {
            this.screen.setTint(0x111827);
        }
    }

    bindInput()
    {
        this.input.mouse?.disableContextMenu();
        this.input.on('pointerdown', () => this.setHolding(true));
        this.input.on('pointerup', () => this.setHolding(false));
        this.input.keyboard.on('keydown-SPACE', (event) => {
            event.preventDefault();
            this.setHolding(true);
        });
        this.input.keyboard.on('keyup-SPACE', () => this.setHolding(false));
    }

    setHolding(holding)
    {
        if (this.gameOverState) return;
        if (this.holding === holding) return;
        const wasHolding = this.holding;
        this.holding = holding;
        this.assassin.setHolding(holding);
        this.hud.setProgress(this.progress, this.holding);
        this.updateScreen();

        if (!holding && wasHolding && !this.inLunchBreak && this.phaseSystem?.phase === PHASE.WARNING) {
            const reactionMs = this.time.now - this.warningStartedAt;
            if (reactionMs > 0 && reactionMs <= 260) {
                const bonus = 120 * this.combo;
                this.score += bonus;
                this.hud.setScore(this.score);
                this.hud.setStatus(`Né chuẩn! +${bonus} điểm`, '#fef08a');
            }
        }

    }

    updateScreen()
    {
        if (!this.textures.exists('screen-work') || !this.textures.exists('screen-kill')) return;
        this.screen.setTexture(this.holding ? 'screen-kill' : 'screen-work');
    }

    onPhaseChange(phase)
    {
        if (this.inLunchBreak) return;
        this.hud.setPhase(phase);
        this.king.setPhase(phase);

        if (phase === PHASE.SAFE) {
            this.hud.setStatus('Giữ để ám sát khi sếp quay lưng', '#bbf7d0');
            this.monitorGlow.setStrokeStyle(2, 0x22d3ee, 0.35);
            this.vignette.setFillStyle(0x4a1f18, 0.14);
        } else if (phase === PHASE.WARNING) {
            this.warningStartedAt = this.time.now;
            this.hud.setStatus('CẢNH BÁO! THẢ TAY NGAY', '#fde047');
            this.monitorGlow.setStrokeStyle(3, 0xf59e0b, 0.8);
            this.vignette.setFillStyle(0x6b3413, 0.26);
            if (!this.holding) this.assassin.panicRelease();
        } else {
            this.resetCombo();
            this.hud.setStatus('ĐỨNG YÊN! SẾP ĐANG NHÌN', '#fecaca');
            this.monitorGlow.setStrokeStyle(3, 0xef4444, 0.9);
            this.vignette.setFillStyle(0x7f1d1d, 0.38);
            if (this.holding) this.endGame(false, 'Bạn không kịp dừng tay khi sếp quay lại.');
        }
    }

    completeMilestone()
    {
        this.progress = 0;
        this.score += 350;
        this.hud.setScore(this.score);
        this.hud.setProgress(this.progress, this.holding);
        this.cameras.main.flash(220, 34, 211, 238);
        this.hud.setStatus('Hoàn thành một mốc tiến độ trong ngày!', '#a5f3fc');
    }

    beginLunchBreak()
    {
        this.inLunchBreak = true;
        this.phaseSystem?.destroy();
        this.phaseSystem = null;
        this.king.setPhase(PHASE.WARNING);
        this.hud.setLunchPhase();
        this.hud.setShiftLabel('Nghỉ trưa');
        this.hud.setStatus('12:00 - 13:00 nghỉ trưa: farm điểm thoải mái!', '#fde68a');
        this.monitorGlow.setStrokeStyle(2, 0xfbbf24, 0.6);
        this.vignette.setFillStyle(0x4a1f18, 0.1);
    }

    endLunchBreak()
    {
        this.inLunchBreak = false;
        this.hud.setShiftLabel('Ca chiều');
        this.hud.setStatus('13:00 vào làm lại. Cẩn thận sếp quay lại!', '#bfdbfe');
        this.phaseSystem = new PhaseSystem(this, {
            getRound: () => this.getDifficultyTier(),
            onPhase: (phase) => this.onPhaseChange(phase),
        });
        this.hud.setProgress(this.progress, this.holding);
    }

    getDifficultyTier()
    {
        if (this.currentMinute < 10 * 60 + 30) return 1;
        if (this.currentMinute < 15 * 60) return 2;
        return 3;
    }

    resetCombo()
    {
        if (this.combo === 1 && this.comboHoldMs === 0) return;
        this.combo = 1;
        this.comboHoldMs = 0;
        this.hud.setCombo(this.combo);
    }

    applyHoldGain(delta)
    {
        this.comboReleaseMs = 0;
        this.comboHoldMs += delta;
        const targetCombo = Math.min(4, 1 + Math.floor(this.comboHoldMs / 1800));
        if (targetCombo !== this.combo) {
            this.combo = targetCombo;
            this.hud.setCombo(this.combo);
            this.hud.setStatus(`Combo x${this.combo}!`, '#fcd34d');
        }

        const progressMul = 1 + (this.combo - 1) * 0.3;
        this.progress = Math.min(100, this.progress + delta * GAMEPLAY.progressPerMs * progressMul);
        this.score += Math.floor(delta * GAMEPLAY.scorePerMs * this.combo);
        this.hud.setProgress(this.progress, this.holding);
        this.hud.setScore(this.score);
        if (this.progress >= 100) this.completeMilestone();
    }

    advanceGameMinute()
    {
        this.currentMinute += 1;
        this.hud.setClock(this.currentMinute);

        if (this.currentMinute === WORK_DAY.lunchStartMinute) {
            this.beginLunchBreak();
            return;
        }

        if (this.currentMinute === WORK_DAY.lunchEndMinute) {
            this.endLunchBreak();
            return;
        }

        if (this.currentMinute >= WORK_DAY.endMinute) {
            this.endGame(true, '17:30 tan ca. Bạn đã sống sót hết ngày làm việc!');
        }
    }

    endGame(won, reason)
    {
        if (this.gameOverState) return;
        this.gameOverState = true;
        this.phaseSystem?.destroy();
        if (!won) this.assassin.caught();
        this.cameras.main.flash(380, won ? 34 : 220, won ? 197 : 38, won ? 94 : 38);
        this.time.delayedCall(1000, () => {
            this.scene.start('GameOverScene', { won, score: this.score, reason });
        });
    }

    update(_time, delta)
    {
        if (this.gameOverState) return;

        this.minuteAccumulator += delta;
        while (this.minuteAccumulator >= GAMEPLAY.minuteTickMs && !this.gameOverState) {
            this.minuteAccumulator -= GAMEPLAY.minuteTickMs;
            this.advanceGameMinute();
        }

        if (this.inLunchBreak) {
            if (this.holding) {
                this.applyHoldGain(delta);
            } else if (this.combo > 1) {
                this.comboReleaseMs += delta;
                if (this.comboReleaseMs >= this.comboDropDelayMs) {
                    this.resetCombo();
                }
            }
            return;
        }

        if (!this.phaseSystem) {
            return;
        }

        if (this.holding && this.phaseSystem.phase === PHASE.WATCHING) {
            this.endGame(false, 'Bạn không kịp dừng tay khi sếp quay lại.');
            return;
        }

        if (this.holding && this.phaseSystem.phase === PHASE.SAFE) {
            this.applyHoldGain(delta);
        } else if (!this.holding && this.combo > 1) {
            this.comboReleaseMs += delta;
            if (this.comboReleaseMs >= this.comboDropDelayMs) {
                this.resetCombo();
            }
        }
    }

    shutdown()
    {
        this.phaseSystem?.destroy();
        this.input.keyboard.off('keydown-SPACE');
        this.input.keyboard.off('keyup-SPACE');
    }
}
