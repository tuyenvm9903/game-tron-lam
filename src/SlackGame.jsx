import { SlackPhaserGame } from './SlackPhaserGame';

export function SlackGame({ onBack })
{
    return (
        <div className="game-shell game-shell--play">
            <div className="game-toolbar">
                <button type="button" className="button" onClick={onBack}>← Hub</button>
                <span className="game-toolbar__title">Sếp Đang Tới</span>
            </div>
            <SlackPhaserGame />
        </div>
    );
}
