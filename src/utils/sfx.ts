// Petits effets sonores générés en direct (aucun fichier audio à télécharger).
let ctx: AudioContext | null = null;

function tone(freq: number, start: number, duration: number, type: OscillatorType = 'sine', volume = 0.12) {
  try {
    ctx ??= new AudioContext();
    const t0 = ctx.currentTime + start;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(volume, t0);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + duration);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + duration);
  } catch {
    // audio indisponible : on ignore
  }
}

export const sfx = {
  correct: () => {
    tone(660, 0, 0.12);
    tone(990, 0.1, 0.2);
  },
  wrong: () => tone(196, 0, 0.3, 'triangle', 0.15),
  tap: () => tone(520, 0, 0.05, 'sine', 0.04),
  complete: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.12, 0.25)),
};
