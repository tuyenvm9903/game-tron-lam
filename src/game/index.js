import { AUTO, Game as PhaserGame, Scale } from 'phaser';
import { GAME_SIZE } from './config/constants';
import { BootScene } from './scenes/BootScene';
import { PreloadScene } from './scenes/PreloadScene';
import { MenuScene } from './scenes/MenuScene';
import { PlayScene } from './scenes/PlayScene';
import { GameOverScene } from './scenes/GameOverScene';

const phaserConfig = {
    type: AUTO,
    width: GAME_SIZE.width,
    height: GAME_SIZE.height,
    parent: 'game-container',
    backgroundColor: '#0f172a',
    scale: {
        mode: Scale.FIT,
        autoCenter: Scale.CENTER_BOTH,
    },
    scene: [BootScene, PreloadScene, MenuScene, PlayScene, GameOverScene],
};

export function startGame(parent)
{
    const game = new PhaserGame({ ...phaserConfig, parent });
    game.canvas?.setAttribute?.('tabindex', '0');
    return game;
}
