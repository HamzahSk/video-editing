// MoviRo color palette & deterministic 120 BPM motion helpers

export const COL = {
  // MoviRo Light Theme
  bgMint: '#eef5f0',
  bgMintSoft: '#f6faf7',
  surface: '#ffffff',
  surfaceMuted: '#e1ebe4',
  chipBg: '#e4ede7',
  emerald: '#0d6e52',
  emeraldBright: '#15946f',
  emeraldSoft: '#cce8dc',
  ink: '#111a16',
  inkMuted: '#54665d',
  gold: '#f4b942',

  // Dark Player
  playerBg: '#090c0b',
  playerPill: '#1a221f',
  playerText: '#f2f7f4',

  // Desk & Cat
  deskWood: '#c89d74',
  deskGrain: '#b4845a',
  sunWarm: '#ffdcb4',
  skyCool: '#a8c2d8',
  catBody: '#e89b54',
  catBelly: '#faebd7',
  catNose: '#d97a7a',
  catDark: '#261c17',
  phoneBody: '#161b19',
};

export const BPM = 120;
export const BEAT = 60 / BPM; // 0.5s per beat

export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);

// Smoothstep & easings
export const ss = (t) => {
  const x = clamp(t);
  return x * x * (3 - 2 * x);
};
export const eo = (t) => 1 - Math.pow(1 - clamp(t), 3);
export const ei = (t) => Math.pow(clamp(t), 3);
export const eio = (t) => {
  const x = clamp(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
export const backOut = (t, s = 1.7) => {
  const x = clamp(t) - 1;
  return 1 + x * x * ((s + 1) * x + s);
};

// Beat pulse (1.0 right on each beat, decaying fast)
export function beatPulse(t, period = BEAT) {
  const phase = (t % period) / period;
  return Math.exp(-phase * 6.0);
}
