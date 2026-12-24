// Warm, clear music-box / chime Happy Birthday melody synthesized with Web Audio API
// Uses a compressor + proper async resume so audio plays reliably on desktop & mobile.

let audioCtx = null;
let masterGain = null;
let isPlaying = false;
let loopTimer = null;
let scheduledNodes = [];

const NOTE_FREQ = {
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
};

// Happy Birthday in F major (bright, cheerful register)
const MELODY = [
  ['C4', 0.75, null],
  ['C4', 0.25, null],
  ['D4', 1.0, ['F4', 'A4']],
  ['C4', 1.0, null],
  ['F4', 1.0, ['A4', 'C5']],
  ['E4', 2.0, ['G4', 'C5']],

  ['C4', 0.75, null],
  ['C4', 0.25, null],
  ['D4', 1.0, ['G4', 'Bb4']],
  ['C4', 1.0, null],
  ['G4', 1.0, ['Bb4', 'E5']],
  ['F4', 2.0, ['A4', 'C5']],

  ['C4', 0.75, null],
  ['C4', 0.25, null],
  ['C5', 1.0, ['F4', 'A4']],
  ['A4', 1.0, null],
  ['F4', 1.0, ['Bb4', 'D5']],
  ['E4', 1.0, null],
  ['D4', 1.5, ['Bb4', 'D5']],

  ['Bb4', 0.75, null],
  ['Bb4', 0.25, null],
  ['A4', 1.0, ['F4', 'C5']],
  ['F4', 1.0, null],
  ['G4', 1.0, ['E4', 'Bb4']],
  ['F4', 2.25, ['A4', 'C5']],
];

function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();

    const compressor = audioCtx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-16, audioCtx.currentTime);
    compressor.knee.setValueAtTime(18, audioCtx.currentTime);
    compressor.ratio.setValueAtTime(6, audioCtx.currentTime);

    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0.95, audioCtx.currentTime);

    masterGain.connect(compressor);
    compressor.connect(audioCtx.destination);
  }
  return audioCtx;
}

async function ensureUnlockedContext() {
  const ctx = getAudioContext();
  if (!ctx) return null;
  if (ctx.state === 'suspended') {
    try {
      await ctx.resume();
    } catch {
      // Ignore autoplay errors
    }
  }
  return ctx;
}

function playBellNote(ctx, freq, startTime, duration, volume = 0.36) {
  if (!ctx || !masterGain) return;

  const oscMain = ctx.createOscillator();
  const oscOver = ctx.createOscillator();
  const gain = ctx.createGain();

  oscMain.type = 'triangle';
  oscMain.frequency.setValueAtTime(freq, startTime);

  oscOver.type = 'sine';
  oscOver.frequency.setValueAtTime(freq * 2, startTime);

  const overGain = ctx.createGain();
  overGain.gain.setValueAtTime(0.28, startTime);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(volume, startTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(volume * 0.55, startTime + duration * 0.5);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.2);

  oscMain.connect(gain);
  oscOver.connect(overGain);
  overGain.connect(gain);
  gain.connect(masterGain);

  oscMain.start(startTime);
  oscOver.start(startTime);
  oscMain.stop(startTime + duration + 0.24);
  oscOver.stop(startTime + duration + 0.24);

  scheduledNodes.push(oscMain, oscOver);
}

async function scheduleMelodyPass() {
  if (!isPlaying) return;
  const ctx = await ensureUnlockedContext();
  if (!ctx || !isPlaying) return;

  const beatSeconds = 0.4;
  let currentTime = ctx.currentTime + 0.06;

  for (const [note, beats, chord] of MELODY) {
    const dur = beats * beatSeconds;
    const freq = NOTE_FREQ[note];
    if (freq) {
      playBellNote(ctx, freq, currentTime, dur, 0.38);
    }
    if (chord) {
      for (const chordNote of chord) {
        const cFreq = NOTE_FREQ[chordNote];
        if (cFreq) {
          playBellNote(ctx, cFreq * 0.5, currentTime, dur * 1.35, 0.14);
        }
      }
    }
    currentTime += dur;
  }

  const totalMs = Math.max(1000, (currentTime - ctx.currentTime + 1.0) * 1000);
  loopTimer = window.setTimeout(() => {
    if (isPlaying) {
      scheduledNodes = [];
      scheduleMelodyPass();
    }
  }, totalMs);
}

export function startBirthdayMusic() {
  // Synchronously kick off context creation/resume inside user gesture
  const ctx = getAudioContext();
  if (ctx && ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  if (isPlaying) return;
  isPlaying = true;
  scheduleMelodyPass();
}

export function stopBirthdayMusic() {
  isPlaying = false;
  if (loopTimer) {
    clearTimeout(loopTimer);
    loopTimer = null;
  }
  for (const node of scheduledNodes) {
    try {
      node.stop();
    } catch {
      // Ignore already-stopped nodes
    }
  }
  scheduledNodes = [];
}

export function toggleBirthdayMusic() {
  if (isPlaying) {
    stopBirthdayMusic();
    return false;
  }
  startBirthdayMusic();
  return true;
}

export function isMusicPlaying() {
  return isPlaying;
}

export function playBlowSound() {
  ensureUnlockedContext().then((ctx) => {
    if (!ctx || !masterGain) return;
    try {
      const now = ctx.currentTime;
      const bufferSize = Math.floor(ctx.sampleRate * 0.18);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(900, now);
      filter.Q.setValueAtTime(1.2, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.32, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(masterGain);
      noise.start(now);
    } catch {
      // Ignore audio errors
    }
  });
}

export function playSuccessChime() {
  ensureUnlockedContext().then((ctx) => {
    if (!ctx) return;
    try {
      const now = ctx.currentTime + 0.01;
      playBellNote(ctx, NOTE_FREQ.C5, now, 0.25, 0.28);
      playBellNote(ctx, NOTE_FREQ.E5, now + 0.11, 0.35, 0.28);
    } catch {
      // Ignore audio errors
    }
  });
}
