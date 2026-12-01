import React from 'react';

interface SoundToggleProps {
  enabled: boolean;
  onToggle: () => void;
}

/**
 * Minimal architectural audio control (3 quiet vertical equalizer lines + hairline label).
 * Never autoplays before explicit user interaction.
 */
export const SoundToggle: React.FC<SoundToggleProps> = ({ enabled, onToggle }) => {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={enabled}
      aria-label={enabled ? 'Mute ambient soundscape' : 'Enable ambient soundscape'}
      className="group fixed bottom-[max(1.15rem,env(safe-area-inset-bottom))] left-5 z-40 inline-flex min-h-[40px] items-center gap-3 bg-[#050506]/75 px-3 py-1.5 text-[10px] tracking-[0.26em] text-[#f2ede4]/75 uppercase backdrop-blur-sm transition-colors duration-300 hover:text-[#f2ede4] sm:bottom-7 sm:left-10 sm:bg-transparent sm:px-0 sm:py-1 sm:backdrop-blur-none"
    >
      <span aria-hidden="true" className="flex h-3 items-end gap-[3px]">
        <span
          className={`w-px transition-all duration-300 ${
            enabled ? 'h-3 bg-[#d4a96a]' : 'h-1 bg-[#f2ede4]/40 group-hover:h-2'
          }`}
        />
        <span
          className={`w-px transition-all duration-500 ${
            enabled ? 'h-2 bg-[#d4a96a]' : 'h-1 bg-[#f2ede4]/40 group-hover:h-3'
          }`}
        />
        <span
          className={`w-px transition-all duration-300 ${
            enabled ? 'h-2.5 bg-[#d4a96a]' : 'h-1 bg-[#f2ede4]/40 group-hover:h-1.5'
          }`}
        />
      </span>
      <span className="font-mono-cue">{enabled ? 'Sound On' : 'Sound Off'}</span>
    </button>
  );
};
