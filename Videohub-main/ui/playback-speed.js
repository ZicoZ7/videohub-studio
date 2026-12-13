export const PLAYBACK_SPEEDS = [0.1, 0.25, 0.5, ...Array.from({ length: 11 }, (_, i) => (10 + i) / 10)];

export const playbackSpeed = value => PLAYBACK_SPEEDS.includes(value) ? value : 1;

export const versionSpeed = (versions, file) => playbackSpeed(versions?.find(v => v.file === file)?.playbackSpeed);
