// Warm music-box / electric-piano Happy Birthday melody synthesized with Web Audio API
// Works 100% offline with zero broken external audio links.

let audioCtx = null;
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

// Happy Birthday in F major (warm, bright register)
// [note, durationInBeats, optionalChord]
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

function ensureContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function playBellNote(ctx, freq, startTime, duration, volume = 0.14) {
  const oscMain = ctx.createOscillator();
  const oscOver = ctx.createOscillator();
  const gain = ctx.createGain();

  oscMain.type = 'triangle';
  oscMain.frequency.setValueAtTime(freq, startTime);

  oscOver.type = 'sine';
  oscOver.frequency.setValueAtTime(freq * 2, startTime);

  const overGain = ctx.createGain();
  overGain.gain.setValueAtTime(0.22, startTime);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(volume, startTime + 0.025);
  gain.gain.exponentialRampToValueAtTime(volume * 0.45, startTime + duration * 0.5);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.18);

  oscMain.connect(gain);
  oscOver.connect(overGain);
  overGain.connect(gain);
  gain.connect(ctx.destination);

  oscMain.start(startTime);
  oscOver.start(startTime);
  oscMain.stop(startTime + duration + 0.22);
  oscOver.stop(startTime + duration + 0.22);

  scheduledNodes.push(oscMain, oscOver);
}

function scheduleMelodyPass() {
  if (!isPlaying) return;
  const ctx = ensureContext();
  const beatSeconds = 0.42;
  let currentTime = ctx.currentTime + 0.08;

  for (const [note, beats, chord] of MELODY) {
    const dur = beats * beatSeconds;
    const freq = NOTE_FREQ[note];
    if (freq) {
      playBellNote(ctx, freq, currentTime, dur, 0.15);
    }
    if (chord) {
      for (const chordNote of chord) {
        const cFreq = NOTE_FREQ[chordNote];
        if (cFreq) {
          playBellNote(ctx, cFreq * 0.5, currentTime, dur * 1.4, 0.055);
        }
      }
    }
    currentTime += dur;
  }

  const totalMs = (currentTime - ctx.currentTime + 1.1) * 1000;
  loopTimer = window.setTimeout(() => {
    if (isPlaying) {
      scheduledNodes = [];
      scheduleMelodyPass();
    }
  }, totalMs);
}

export function startBirthdayMusic() {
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
  try {
    const ctx = ensureContext();
    const now = ctx.currentTime;
    const bufferSize = ctx.sampleRate * 0.18;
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
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
  } catch {
    // Ignore audio errors
  }
}

export function playSuccessChime() {
  try {
    const ctx = ensureContext();
    const now = ctx.currentTime;
    playBellNote(ctx, NOTE_FREQ.C5, now, 0.25, 0.12);
    playBellNote(ctx, NOTE_FREQ.E5, now + 0.11, 0.35, 0.12);
  } catch {
    // Ignore audio errors
  }
}
