import { useEffect, useState } from 'react';
import { soundEngine } from '../../utils/soundEngine';

export function SoundControl() {
  const [audioState, setAudioState] = useState({
    enabled: soundEngine.isEnabled(),
    unlocked: soundEngine.isUnlocked(),
  });

  useEffect(() => {
    return soundEngine.subscribe(setAudioState);
  }, []);

  const handleToggle = () => {
    soundEngine.toggle();
  };

  return (
    <div className="sound-control-wrap">
      <button
        id="sound-toggle-btn"
        type="button"
        className={`sound-toggle ${audioState.enabled ? 'is-on' : 'is-off'}`}
        onClick={handleToggle}
        aria-pressed={audioState.enabled}
        aria-label={audioState.enabled ? 'Turn sound effects off' : 'Turn sound effects on'}
        data-cursor={audioState.enabled ? 'MUTE' : 'UNMUTE'}
      >
        <span className="sound-dot" aria-hidden="true" />
        <span className="sound-label">
          {audioState.enabled ? 'SOUND: ON ♫' : 'SOUND: OFF'}
        </span>
      </button>
      {audioState.enabled && !audioState.unlocked && (
        <span className="sound-hint" aria-hidden="true">
          tap to wake audio
        </span>
      )}
    </div>
  );
}
