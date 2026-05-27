import { forwardRef, useEffect, useLayoutEffect, useRef } from 'react';
import StartSlackGame from './game/slackMain';
import { EventBus } from './game/EventBus';

export const SlackPhaserGame = forwardRef(function SlackPhaserGame(
    { currentActiveScene },
    ref,
) {
    const game = useRef();

    useLayoutEffect(() => {
        if (game.current === undefined) {
            game.current = StartSlackGame('game-container');

            if (ref !== null) {
                ref.current = { game: game.current, scene: null };
            }
        }

        return () => {
            if (game.current) {
                game.current.destroy(true);
                game.current = undefined;
            }
        };
    }, [ref]);

    useEffect(() => {
        const onReady = (currentScene) => {
            if (currentActiveScene instanceof Function) {
                currentActiveScene(currentScene);
            }
            if (ref?.current) {
                ref.current.scene = currentScene;
            }
        };

        EventBus.on('current-scene-ready', onReady);

        return () => {
            EventBus.removeListener('current-scene-ready', onReady);
        };
    }, [currentActiveScene, ref]);

    return (
        <div
            id="game-container"
            className="slack-phaser-host"
            onPointerDown={(e) => e.currentTarget.querySelector('canvas')?.focus()}
        />
    );
});
