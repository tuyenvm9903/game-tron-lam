import { BlendModes, Scene } from 'phaser';
import { EventBus } from '../../EventBus';
import { BossController } from '../../slack/BossController';
import { BossPhase, SLACK_CONFIG } from '../../slack/constants';
import { EMP_FRAMES } from '../../slack/employeeAnimations';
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
        this.createCoworkers();
        this.createHud(width, height);
        this.createMonitor();
        this.createPlayerCharacter();
        this.createBoss();
        this.bindInput();

        this.bossCtrl = new BossController(this, {
            onPhaseChange: (phase) => this.onBossPhase(phase),
        });

        this.setEmployeeAction('typing');
        this.setStatus('Không bấm: nhân viên đang gõ máy tính', '#e2e8f0');
        EventBus.emit('current-scene-ready', this);
    }

    drawOffice(width, height)
    {
        this.bgImage = this.add.image(width / 2, height, 'office-bg')
            .setOrigin(0.5, 1)
            .setDepth(0);
        const scale = width / this.bgImage.width;
        this.bgImage.setScale(scale);

        this.add.rectangle(width / 2, height / 2, width, height, 0x000000, 0.06).setDepth(1);

        this.dangerVignette = this.add.rectangle(width / 2, height / 2, width, height, 0x7f1d1d, 0)
            .setDepth(2)
            .setBlendMode(BlendModes.MULTIPLY);

        this.add.rectangle(width / 2, 52, width, 120, 0x000000, 0.25).setDepth(3);
        this.add.rectangle(width / 2, height - 90, width, 180, 0x000000, 0.2).setDepth(3);
    }

    createCoworkers()
    {
        this.coworkers = OFFICE_LAYOUT.coworkers.map((spot) => {
            const sprite = this.add.sprite(spot.x, spot.y, 'employee-sheet', spot.frame)
                .setOrigin(0.5, 1)
                .setScale(spot.scale)
                .setDepth(5)
                .setAlpha(0.72)
                .setTint(0xc8d6e8)
                .setFlipX(spot.flipX ?? false);

            if (this.anims.exists('emp-coworker')) {
                sprite.play('emp-coworker');
                sprite.anims.setProgress(Math.random());
            }

            return sprite;
        });
    }

    createBoss()
    {
        const { x, y } = OFFICE_LAYOUT.boss;

        this.bossGroup = this.add.container(x, y).setDepth(8);

        this.bossShadow = this.add.ellipse(0, 72, 64, 16, 0x000000, 0.35);

        this.bossSprite = this.add.sprite(0, 8, 'employee-sheet', EMP_FRAMES.standIdle)
            .setOrigin(0.5, 1)
            .setScale(0.52)
            .setTint(0x94a3b8);

        this.bossFaceSprite = this.add.sprite(0, 8, 'employee-sheet', EMP_FRAMES.standPhoneNervous)
            .setOrigin(0.5, 1)
            .setScale(0.52)
            .setTint(0xf1f5f9)
            .setVisible(false);

        this.bossBack = this.add.rectangle(0, 24, 54, 78, 0x1e293b, 0.88)
            .setStrokeStyle(2, 0x475569, 0.9);
        this.bossBackLabel = this.add.text(0, 24, 'SẾP', {
            fontFamily: 'Segoe UI, system-ui, sans-serif',
            fontSize: 13,
            fontStyle: 'bold',
            color: '#94a3b8',
        }).setOrigin(0.5);

        this.bossFaceParts = [this.bossFaceSprite];

        this.bossGroup.add([
            this.bossShadow,
            this.bossBack,
            this.bossBackLabel,
            this.bossSprite,
            this.bossFaceSprite,
        ]);

        this.bossLabel = this.add.text(x, y + 92, '', {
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
        this.bossFaceSprite.setVisible(watching);
        this.bossSprite.setVisible(!watching);
        this.bossBack.setVisible(!watching);
        this.bossBackLabel.setVisible(!watching);

        if (watching) {
            this.bossGroup.setScale(1.06);
        }
        else {
            this.bossGroup.setScale(1);
        }
    }

    createMonitor()
    {
        const { x, y, w, h } = OFFICE_LAYOUT.monitor;

        this.monitorGlow = this.add.rectangle(x, y, w + 8, h + 8, 0x000000, 0)
            .setStrokeStyle(1, 0x64748b, 0.5)
            .setDepth(10);

        this.screenSprite = this.add.image(x, y, 'screen-excel').setDepth(11);
        this.screenSprite.setDisplaySize(w, h);

        this.screenScanline = this.add.rectangle(x, y, w, h, 0xffffff, 0.02)
            .setDepth(12)
            .setBlendMode(BlendModes.ADD);

        // Scanline nhấp nháy để cảm giác monitor có "đang chạy".
        this.tweens.add({
            targets: this.screenScanline,
            alpha: { from: 0.015, to: 0.065 },
            duration: 1200,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut',
        });
    }

    createPlayerCharacter()
    {
        const { employee } = OFFICE_LAYOUT;

        this.employeeBase = { x: employee.x, y: employee.y };
        this.employeeScale = employee.scale;

        this.player = this.add.sprite(employee.x, employee.y, 'employee-sheet', EMP_FRAMES.deskTyping)
            .setOrigin(0.5, 1)
            .setScale(employee.scale)
            .setDepth(15);

        this.player.play('emp-typing');

        const pill = OFFICE_LAYOUT.hud.actionPill;
        this.actionPillBg = this.add.rectangle(pill.x + 90, pill.y, 180, 32, 0x0f172a, 0.82)
            .setOrigin(0, 0.5)
            .setStrokeStyle(1, 0x475569, 0.8)
            .setDepth(100);
        this.actionPillText = this.add.text(pill.x + 98, pill.y, '', {
            fontFamily: 'Segoe UI, system-ui, sans-serif',
            fontSize: 14,
            color: '#e2e8f0',
        }).setOrigin(0, 0.5).setDepth(101);

        this.employeeAction = 'typing';
    }

    syncEmployeeVisual()
    {
        if (!this.player || this.isGameOver) return;

        const phase = this.bossCtrl?.phase;
        const holding = this.isHolding;
        const action = this.employeeAction;

        let animKey = 'emp-typing';
        if (phase === BossPhase.WARNING && holding) {
            animKey = 'emp-nervous';
        }
        else if (phase === BossPhase.WARNING) {
            animKey = 'emp-typing';
        }
        else if (holding) {
            animKey = action === 'phone' ? 'emp-phone' : 'emp-slack-desk';
        }

        const current = this.player.anims.currentAnim?.key;
        if (current !== animKey) {
            this.player.play(animKey, true);
        }
    }

    setEmployeeAction(action)
    {
        const prev = this.employeeAction;
        this.employeeAction = action;

        const map = {
            typing: { text: '⌨️ Đang gõ máy', color: '#bfdbfe' },
            phone: { text: '📱 Lén điện thoại', color: '#fbcfe8' },
            eat: { text: '🥪 Lén ăn bánh mì', color: '#fde68a' },
        };
        const cfg = map[action] ?? map.typing;

        this.actionPillText?.setText(cfg.text);
        this.actionPillText?.setColor(cfg.color);

        this.syncEmployeeVisual();

        if (prev !== action && this.player)
        {
            this.tweens.killTweensOf(this.player);
            const s = this.employeeScale;
            this.player.setScale(s);
            this.tweens.add({
                targets: this.player,
                scaleX: s * 1.06,
                scaleY: s * 1.06,
                duration: 140,
                yoyo: true,
                ease: 'Back.easeOut',
            });
        }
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

        this.add.text(width / 2, py - 72, 'Giữ chuột / Space = lười  ·  Thả = làm việc', {
            fontFamily: 'Segoe UI, system-ui, sans-serif',
            fontSize: 13,
            color: '#94a3b8',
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
        const wasHolding = this.isHolding;
        this.isHolding = value;

        if (!value)
        {
            this.setEmployeeAction('typing');
        }
        else if (!wasHolding)
        {
            // Mỗi lần bắt đầu giữ sẽ ngẫu nhiên lén điện thoại hoặc ăn bánh mì.
            const action = Math.random() > 0.5 ? 'phone' : 'eat';
            this.setEmployeeAction(action);
        }

        this.updateScreen();
        this.syncEmployeeVisual();
    }

    onBossPhase(phase)
    {
        if (!this.phaseBadge || !this.bossLabel) return;

        const colors = {
            [BossPhase.SAFE]: {
                fill: 0x22c55e,
                text: 'AN TOÀN',
                label: 'Sếp quay lưng',
                msg: 'Được phép lười, giữ để tăng tiến độ',
                glow: 0x38bdf8,
            },
            [BossPhase.WARNING]: {
                fill: 0xf59e0b,
                text: 'CHÚ Ý!',
                label: 'Sếp sắp quay lại...',
                msg: 'Chuẩn bị THẢ ngay',
                glow: 0xfbbf24,
            },
            [BossPhase.WATCHING]: {
                fill: 0xef4444,
                text: 'NHÌN ĐÂY!',
                label: 'Sếp đang nhìn',
                msg: 'Không bấm để giả vờ làm việc',
                glow: 0xef4444,
            },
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
                x: OFFICE_LAYOUT.boss.x + 10,
                angle: 3,
                duration: 180,
                yoyo: true,
                repeat: 3,
                ease: 'Sine.easeInOut',
            });
        }

        this.syncEmployeeVisual();

        if (watching && this.isHolding) {
            this.gameOver('Bạn vẫn giữ khi sếp quay lại nhìn!');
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

        this.cameras.main.flash(400, 220, 38, 38);
        this.actionPillText?.setVisible(false);
        this.actionPillBg?.setVisible(false);

        if (this.player?.anims) {
            this.player.play('emp-caught');
        }

        this.time.delayedCall(1100, () => {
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
            this.gameOver('Bạn vẫn giữ khi sếp quay lại nhìn!');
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

        if (!this.isHolding && phase === BossPhase.WATCHING) {
            this.setStatus('Giữ nguyên, nhân viên đang giả vờ làm việc', '#bfdbfe');
        }
    }

    shutdown()
    {
        this.bossCtrl?.destroy();
        this.input.keyboard.off('keydown-SPACE');
        this.input.keyboard.off('keyup-SPACE');

        this.bgImage = null;
    }
}
