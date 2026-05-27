import { BlendModes, Scene } from 'phaser';
import { EventBus } from '../../EventBus';
import { BossController } from '../../slack/BossController';
import { BossPhase, SLACK_CONFIG } from '../../slack/constants';
import { createScreenTextures, OFFICE_LAYOUT } from '../../slack/OfficeLayout';

export class SlackOffice extends Scene
{
    constructor()
    {
        super('SlackOffice');
    }

    create()
    {
        const { width, height } = this.scale;

        this.isHolding = false;
        this.isGameOver = false;
        this.progress = 0;
        this.round = 0;
        this.score = 0;

        createScreenTextures(this);

        this.drawOffice(width, height);
        this.createHud(width, height);
        this.createMonitor();
        this.createBoss();
        this.bindInput();

        this.bossCtrl = new BossController(this, {
            onPhaseChange: (phase) => this.onBossPhase(phase),
        });

        this.setStatus('Giữ chuột / SPACE để lưới web', '#e2e8f0');
        EventBus.emit('current-scene-ready', this);
    }

    drawOffice(width, height)
    {
        const bg = this.add.image(width / 2, height / 2, 'office-bg').setDepth(0);
        const scale = Math.max(width / bg.width, height / bg.height);
        bg.setScale(scale);

        this.add.rectangle(width / 2, height / 2, width, height, 0x000000, 0.08).setDepth(1);

        this.dangerVignette = this.add.rectangle(width / 2, height / 2, width, height, 0x7f1d1d, 0)
            .setDepth(2)
            .setBlendMode(BlendModes.MULTIPLY);

        this.add.rectangle(width / 2, 52, width, 120, 0x000000, 0.25).setDepth(3);
        this.add.rectangle(width / 2, height - 90, width, 180, 0x000000, 0.2).setDepth(3);
    }

    createBoss()
    {
        const { x, y } = OFFICE_LAYOUT.boss;

        this.bossGroup = this.add.container(x, y).setDepth(8);

        this.bossShadow = this.add.ellipse(0, 88, 70, 18, 0x000000, 0.45);
        this.bossBody = this.add.rectangle(0, 42, 56, 88, 0x1e293b);
        this.bossShoulders = this.add.rectangle(0, 8, 68, 32, 0x334155);
        this.bossHead = this.add.circle(0, -32, 24, 0xf5d0b5);
        this.bossHair = this.add.rectangle(0, -52, 50, 22, 0x1f2937);
        this.bossEyeL = this.add.circle(-11, -34, 5, 0xffffff);
        this.bossEyeR = this.add.circle(11, -34, 5, 0xffffff);
        this.bossPupilL = this.add.circle(-11, -34, 2.5, 0x111827);
        this.bossPupilR = this.add.circle(11, -34, 2.5, 0x111827);
        this.bossBrowL = this.add.rectangle(-11, -42, 14, 4, 0x1f2937);
        this.bossBrowR = this.add.rectangle(11, -42, 14, 4, 0x1f2937);
        this.bossTie = this.add.rectangle(0, 28, 14, 36, 0xb91c1c);

        this.bossBack = this.add.rectangle(0, 38, 62, 92, 0x0f172a, 0.92);
        this.bossBackLabel = this.add.text(0, 38, 'SẾP', {
            fontFamily: 'Segoe UI, system-ui, sans-serif',
            fontSize: 14,
            fontStyle: 'bold',
            color: '#64748b',
        }).setOrigin(0.5);

        this.bossFaceParts = [
            this.bossHead,
            this.bossHair,
            this.bossEyeL,
            this.bossEyeR,
            this.bossPupilL,
            this.bossPupilR,
            this.bossBrowL,
            this.bossBrowR,
            this.bossTie,
        ];

        this.bossGroup.add([
            this.bossShadow,
            this.bossBody,
            this.bossShoulders,
            this.bossBack,
            this.bossBackLabel,
            this.bossHead,
            this.bossHair,
            this.bossTie,
            this.bossEyeL,
            this.bossEyeR,
            this.bossPupilL,
            this.bossPupilR,
            this.bossBrowL,
            this.bossBrowR,
        ]);

        this.bossLabel = this.add.text(x, y + 108, '', {
            fontFamily: 'Segoe UI, system-ui, sans-serif',
            fontSize: 15,
            fontStyle: 'bold',
            color: '#f1f5f9',
            backgroundColor: '#00000088',
            padding: { x: 10, y: 4 },
        }).setOrigin(0.5).setDepth(9);

        this.bossAlert = this.add.text(x, y - 55, '!', {
            fontFamily: 'Segoe UI, system-ui, sans-serif',
            fontSize: 72,
            fontStyle: 'bold',
            color: '#ef4444',
            stroke: '#450a0a',
            strokeThickness: 6,
        }).setOrigin(0.5).setVisible(false).setDepth(12);

        this.setBossFacing(false);
    }

    setBossFacing(watching)
    {
        this.bossFaceParts.forEach((p) => p.setVisible(watching));
        this.bossBack.setVisible(!watching);
        this.bossBackLabel.setVisible(!watching);
        this.bossShoulders.setVisible(watching);
        this.bossBody.setFillStyle(watching ? 0x1e3a5f : 0x0f172a);

        if (watching) {
            this.bossGroup.setScale(1.08);
        }
        else {
            this.bossGroup.setScale(1);
        }
    }

    createMonitor()
    {
        const { x, y, w, h } = OFFICE_LAYOUT.monitor;

        this.monitorGlow = this.add.rectangle(x, y, w + 14, h + 14, 0x000000, 0)
            .setStrokeStyle(2, 0x38bdf8, 0.35)
            .setDepth(10);

        this.screenSprite = this.add.image(x, y, 'screen-excel').setDepth(11);
        this.screenSprite.setDisplaySize(w, h);

        this.screenScanline = this.add.rectangle(x, y, w, h, 0xffffff, 0.03)
            .setDepth(12)
            .setBlendMode(BlendModes.OVERLAY);
    }

    createHud(width, height)
    {
        const py = OFFICE_LAYOUT.hud.progressY;

        this.phaseBadge = this.add.rectangle(
            OFFICE_LAYOUT.hud.phase.x,
            OFFICE_LAYOUT.hud.phase.y,
            200,
            40,
            0x22c55e,
            0.92,
        )
            .setStrokeStyle(2, 0xffffff, 0.35)
            .setDepth(100);

        this.phaseText = this.add.text(OFFICE_LAYOUT.hud.phase.x, OFFICE_LAYOUT.hud.phase.y, 'AN TOÀN', {
            fontFamily: 'Segoe UI, system-ui, sans-serif',
            fontSize: 17,
            fontStyle: 'bold',
            color: '#052e16',
        }).setOrigin(0.5).setDepth(101);

        this.add.text(width - 20, 22, `Vòng ${this.round}/${SLACK_CONFIG.roundsToWin}`, {
            fontFamily: 'Segoe UI, system-ui, sans-serif',
            fontSize: 17,
            color: '#f8fafc',
            backgroundColor: '#00000099',
            padding: { x: 10, y: 6 },
        }).setOrigin(1, 0).setName('roundText').setDepth(100);

        this.add.text(20, 22, `Điểm: ${this.score}`, {
            fontFamily: 'Segoe UI, system-ui, sans-serif',
            fontSize: 17,
            color: '#f8fafc',
            backgroundColor: '#00000099',
            padding: { x: 10, y: 6 },
        }).setName('scoreText').setDepth(100);

        this.add.rectangle(width / 2, py, width - 64, 22, 0x000000, 0.55)
            .setStrokeStyle(1, 0xffffff, 0.2)
            .setDepth(100);
        this.progressFill = this.add.rectangle(44, py, 4, 14, 0x22d3ee)
            .setOrigin(0, 0.5)
            .setDepth(101);

        this.statusText = this.add.text(width / 2, py - 42, '', {
            fontFamily: 'Segoe UI, system-ui, sans-serif',
            fontSize: 19,
            fontStyle: 'bold',
            color: '#f1f5f9',
            backgroundColor: '#000000aa',
            padding: { x: 16, y: 8 },
        }).setOrigin(0.5).setDepth(101);

        this.add.text(width / 2, py - 78, 'Giữ = TikTok  ·  Thả = Excel', {
            fontFamily: 'Segoe UI, system-ui, sans-serif',
            fontSize: 14,
            color: '#cbd5e1',
            backgroundColor: '#00000077',
            padding: { x: 12, y: 5 },
        }).setOrigin(0.5).setDepth(100);
    }

    bindInput()
    {
        this.input.mouse?.disableContextMenu();

        this.input.on('pointerdown', () => {
            this.game.canvas?.focus?.();
            this.setHolding(true);
        });
        this.input.on('pointerup', () => this.setHolding(false));

        this.input.keyboard.on('keydown-SPACE', (e) => {
            e.preventDefault();
            this.setHolding(true);
        });
        this.input.keyboard.on('keyup-SPACE', () => this.setHolding(false));
    }

    setHolding(value)
    {
        this.isHolding = value;
        this.updateScreen();
    }

    onBossPhase(phase)
    {
        if (!this.phaseBadge || !this.bossLabel) return;

        const colors = {
            [BossPhase.SAFE]: { fill: 0x22c55e, text: 'AN TOÀN', label: 'Sếp quay lưng', msg: 'Lưới web đi!', glow: 0x38bdf8 },
            [BossPhase.WARNING]: { fill: 0xf59e0b, text: 'CHÚ Ý!', label: 'Sếp sắp quay lại...', msg: 'Chuẩn bị THẢ!', glow: 0xfbbf24 },
            [BossPhase.WATCHING]: { fill: 0xef4444, text: 'NHÌN ĐÂY!', label: 'Sếp đang nhìn!', msg: 'ĐỪNG LƯỚI!', glow: 0xef4444 },
        };

        const cfg = colors[phase];
        this.phaseBadge.setFillStyle(cfg.fill, 0.95);
        this.phaseText.setText(cfg.text);
        this.bossLabel.setText(cfg.label);
        this.setStatus(cfg.msg, phase === BossPhase.WATCHING ? '#fecaca' : '#e2e8f0');

        this.bossAlert.setVisible(phase === BossPhase.WATCHING);
        this.monitorGlow.setStrokeStyle(3, cfg.glow, phase === BossPhase.WATCHING ? 0.9 : 0.35);

        const watching = phase === BossPhase.WATCHING;
        this.setBossFacing(watching);

        this.tweens.killTweensOf(this.dangerVignette);
        if (watching) {
            this.tweens.add({
                targets: this.dangerVignette,
                alpha: { from: 0, to: 0.45 },
                duration: 200,
            });
        }
        else {
            this.dangerVignette.setAlpha(0);
        }

        if (phase === BossPhase.SAFE) {
            this.tweens.add({
                targets: this.bossGroup,
                x: OFFICE_LAYOUT.boss.x + 6,
                duration: 140,
                yoyo: true,
                repeat: 2,
            });
        }

        if (watching && this.isHolding) {
            this.gameOver('Sếp bắt gặp bạn đang lưới TikTok!');
        }
    }

    updateScreen()
    {
        const slack = this.isHolding;
        const tex = slack ? 'screen-tiktok' : 'screen-excel';
        this.screenSprite.setTexture(tex);

        if (slack) {
            this.tweens.add({
                targets: this.screenSprite,
                scaleX: this.screenSprite.scaleX * 1.01,
                scaleY: this.screenSprite.scaleY * 1.01,
                duration: 120,
                yoyo: true,
            });
        }
    }

    setStatus(msg, color = '#e2e8f0')
    {
        if (!this.statusText) return;
        this.statusText.setText(msg);
        this.statusText.setColor(color);
    }

    updateHudTexts()
    {
        this.children.getByName('roundText')?.setText(
            `Vòng ${this.round}/${SLACK_CONFIG.roundsToWin}`,
        );
        this.children.getByName('scoreText')?.setText(`Điểm: ${this.score}`);
    }

    updateProgressBar()
    {
        const maxW = this.scale.width - 88;
        this.progressFill.width = 4 + maxW * (this.progress / 100);
        const color = this.isHolding ? 0xf472b6 : 0x22d3ee;
        this.progressFill.setFillStyle(color);
    }

    completeRound()
    {
        this.round += 1;
        this.score += 250 + Math.floor(this.progress);
        this.progress = 0;
        this.updateHudTexts();
        this.updateProgressBar();

        this.cameras.main.flash(200, 34, 211, 238);
        this.setStatus(`Xong phiên ${this.round}!`, '#a5f3fc');

        if (this.round >= SLACK_CONFIG.roundsToWin) {
            this.time.delayedCall(600, () => {
                this.scene.start('SlackGameOver', {
                    won: true,
                    score: this.score,
                    reason: 'Hoàn thành cả ngày lưới web!',
                });
            });
            return;
        }

        this.bossCtrl.destroy();
        this.bossCtrl = new BossController(this, {
            onPhaseChange: (phase) => this.onBossPhase(phase),
        });
    }

    gameOver(reason)
    {
        if (this.isGameOver) return;
        this.isGameOver = true;
        this.bossCtrl?.destroy();

        this.cameras.main.shake(300, 0.012);
        this.cameras.main.flash(400, 220, 38, 38);

        this.time.delayedCall(500, () => {
            this.scene.start('SlackGameOver', {
                won: false,
                score: this.score,
                reason,
            });
        });
    }

    update(_time, delta)
    {
        if (this.isGameOver) return;

        const phase = this.bossCtrl?.phase;

        if (this.isHolding && phase === BossPhase.WATCHING) {
            this.gameOver('Sếp bắt gặp bạn đang lưới TikTok!');
            return;
        }

        if (this.isHolding && phase === BossPhase.SAFE) {
            this.progress = Math.min(100, this.progress + delta * SLACK_CONFIG.progressPerMs);
            this.score += Math.floor(delta * 0.05);
            this.updateHudTexts();
            this.updateProgressBar();

            if (this.progress >= 100) {
                this.completeRound();
            }
        }

        if (this.isHolding && phase === BossPhase.WARNING) {
            this.setStatus('Sắp quay lại — THẢ TAY!', '#fde047');
        }
    }

    shutdown()
    {
        this.bossCtrl?.destroy();
        this.input.keyboard.off('keydown-SPACE');
        this.input.keyboard.off('keyup-SPACE');
    }
}
