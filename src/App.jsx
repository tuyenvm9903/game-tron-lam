import { useState } from 'react';
import { GameHub, getGameFrameSrc } from './GameHub';
import { PhaserDemo } from './PhaserDemo';
import { SlackGame } from './SlackGame';

function ReferenceFrame({ title, src, onBack })
{
    return (
        <div className="game-shell game-shell--frame">
            <div className="game-toolbar">
                <button type="button" className="button" onClick={onBack}>← Hub</button>
                <span className="game-toolbar__title">{title}</span>
            </div>
            <iframe
                className="reference-frame"
                title={title}
                src={src}
                allow="autoplay"
            />
        </div>
    );
}

function App()
{
    const [view, setView] = useState('hub');

    if (view === 'hub') {
        return <GameHub onSelect={setView} />;
    }

    if (view === 'slack') {
        return <SlackGame onBack={() => setView('hub')} />;
    }

    if (view === 'phaser') {
        return <PhaserDemo onBack={() => setView('hub')} />;
    }

    const frameSrc = getGameFrameSrc(view);
    if (frameSrc) {
        const title = view === 'reaction' ? 'Reaction Timer' : 'Shadow Maze';
        return (
            <ReferenceFrame
                title={title}
                src={frameSrc}
                onBack={() => setView('hub')}
            />
        );
    }

    return <GameHub onSelect={setView} />;
}

export default App;
