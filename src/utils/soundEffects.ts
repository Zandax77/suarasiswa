let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function playTone(
  ctx: AudioContext,
  freq: number,
  startTime: number,
  duration: number,
  volume = 0.14,
  type: OscillatorType = 'sine'
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

/**
 * Suara notifikasi elegan saat Admin / Pembina berhasil login.
 */
export function playSuccessLoginSound() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Ascending crisp chime: E5 -> G#5 -> B5
    playTone(ctx, 659.25, now, 0.18, 0.12, 'triangle');
    playTone(ctx, 830.61, now + 0.09, 0.22, 0.14, 'sine');
    playTone(ctx, 987.77, now + 0.18, 0.38, 0.15, 'sine');
  } catch {
    // Ignore audio errors on restricted devices
  }
}

/**
 * Suara notifikasi ceria saat siswa berhasil memposting aspirasi.
 */
export function playPostAspirationSound() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Celebratory arpeggio: C5 -> E5 -> G5 -> C6
    playTone(ctx, 523.25, now, 0.16, 0.12, 'sine');
    playTone(ctx, 659.25, now + 0.08, 0.16, 0.13, 'sine');
    playTone(ctx, 783.99, now + 0.16, 0.2, 0.14, 'triangle');
    playTone(ctx, 1046.5, now + 0.25, 0.45, 0.16, 'sine');
  } catch {
    // Ignore audio errors on restricted devices
  }
}
