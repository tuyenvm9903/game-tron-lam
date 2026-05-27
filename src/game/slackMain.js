import { AUTO, Game as PhaserGameClass, Scale } from 'phaser';
import { SLACK_CONFIG } from './slack/constants';
import { SlackBoot } from './scenes/slack/SlackBoot';
import { SlackPreloader } from './scenes/slack/SlackPreloader';
import { SlackMenu } from './scenes/slack/SlackMenu';
import { SlackOffice } from './scenes/slack/SlackOffice';
import { SlackGameOver } from './scenes/slack/SlackGameOver';

const config = {
    type: AUTO,
    width: SLACK_CONFIG.width,
    height: SLACK_CONFIG.height,
    parent: 'game-container',
    backgroundColor: '#0f172a',
    scale: {
        mode: Scale.FIT,
        autoCenter: Scale.CENTER_BOTH,
    },
    scene: [SlackBoot, SlackPreloader, SlackMenu, SlackOffice, SlackGameOver],
};

const StartSlackGame = (parent) => {
    const game = new PhaserGameClass({ ...config, parent });
    game.canvas?.setAttribute?.('tabindex', '0');
    return game;
};

export default StartSlackGame;
