// Rich, silky-smooth Grand Piano + Harp Arpeggio + Warm Pad "Happy Birthday" Waltz
// Strictly single-instance playback (sessionId guarded) so music NEVER overlaps across scenes.

let audioCtx = null;
let masterGain = null;
let lowpassFilter = null;
let isPlaying = false;
let loopTimer = null;
let currentSessionId = 0;
let activeNodes = [];

const NOTE = {
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
};

// Celebratory Happy Birthday in C Major (3/4 Waltz with flowing harp arpeggios)
// [melodyNote, beats, arpeggioNotesOrNull]
const WALTZ_SCORE = [
  ['G4', 0.75, null],
  ['G4', 0.25, null],
  ['A4', 1.0, ['C3', 'G3', 'E4']],
  ['G4', 1.0, null],
  ['C5', 1.0, ['C3', 'G3', 'E4']],
  ['B4', 2.0, ['G3', 'D4', 'G4']],

  ['G4', 0.75, null],
  ['G4', 0.25, null],
  ['A4', 1.0, ['G3', 'D4', 'F4']],
  ['G4', 1.0, null],
  ['D5', 1.0, ['G3', 'B3', 'F4']],
  ['C5', 2.0, ['C3', 'G3', 'E4']],

  ['G4', 0.75, null],
  ['G4', 0.25, null],
  ['G5', 1.0, ['C3', 'G3', 'E4']],
  ['E5', 1.0, ['E3', 'C4', 'G4']],
  ['C5', 1.0, ['F3', 'C4', 'A4']],
  ['B4', 1.0, null],
  ['A4', 1.5, ['F3', 'C4', 'A4']],

  ['F5', 0.75, null],
  ['F5', 0.25, null],
  ['E5', 1.0, ['C3', 'G3', 'E4']],
  ['C5', 1.0, ['G3', 'C4', 'E4']],
  ['D5', 1.0, ['G3', 'B3', 'F4']],
  ['C5', 2.5, ['C3', 'G3', 'C4', 'E4']],
];

function getAudioEngine() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();

    lowpassFilter = audioCtx.createBiquadFilter();
    lowpassFilter.type = 'lowpass';
    lowpassFilter.frequency.setValueAtTime(2600, audioCtx.currentTime);
    lowpassFilter.Q.setValueAtTime(0.7, audioCtx.currentTime);

    const compressor = audioCtx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-18, audioCtx.currentTime);
    compressor.knee.setValueAtTime(20, audioCtx.currentTime);
    compressor.ratio.setValueAtTime(5, audioCtx.currentTime);

    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0.85, audioCtx.currentTime);

    lowpassFilter.connect(masterGain);
    masterGain.connect(compressor);
    compressor.connect(audioCtx.destination);
  }
  return { ctx: audioCtx, dest: lowpassFilter };
}

function stopAllScheduledNodes() {
  if (loopTimer) {
    clearTimeout(loopTimer);
    loopTimer = null;
  }
  for (const node of activeNodes) {
    try {
      node.stop();
      node.disconnect();
    } catch {
      // Ignore already stopped nodes
    }
  }
  activeNodes = [];
}

// Warm silky piano / Rhodes-style note
function playPianoNote(ctx, dest, freq, startTime, duration, volume = 0.28) {
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const gain = ctx.createGain();

  osc1.type = 'sine';
  osc1.frequency.setValueAtTime(freq, startTime);

  // Soft warm 2nd harmonic slightly detuned for rich acoustic piano shimmer
  osc2.type = 'triangle';
  osc2.frequency.setValueAtTime(freq * 2, startTime);
  osc2.detune.setValueAtTime(3, startTime);

  const h2Gain = ctx.createGain();
  h2Gain.gain.setValueAtTime(0.16, startTime);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(volume, startTime + 0.025);
  gain.gain.exponentialRampToValueAtTime(volume * 0.48, startTime + duration * 0.45);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.35);

  osc1.connect(gain);
  osc2.connect(h2Gain);
  h2Gain.connect(gain);
  gain.connect(dest);

  osc1.start(startTime);
  osc2.start(startTime);
  osc1.stop(startTime + duration + 0.4);
  osc2.stop(startTime + duration + 0.4);

  activeNodes.push(osc1, osc2);
}

// Gentle plucked harp arpeggio note
function playHarpNote(ctx, dest, freq, startTime, duration, volume = 0.1) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, startTime);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(volume, startTime + 0.018);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.45);

  osc.connect(gain);
  gain.connect(dest);

  osc.start(startTime);
  osc.stop(startTime + duration + 0.5);

  activeNodes.push(osc);
}

async function scheduleLoop(sessionId) {
  const engine = getAudioEngine();
  if (!engine) return;

  const { ctx, dest } = engine;
  if (ctx.state === 'suspended') {
    try {
      await ctx.resume();
    } catch {
      return;
    }
  }

  // Abort if stopped or superseded by a newer session (prevents ANY overlap!)
  if (!isPlaying || sessionId !== currentSessionId || ctx.state !== 'running') {
    return;
  }

  const beatSec = 0.44; // Relaxed, elegant celebratory waltz tempo
  let cursor = ctx.currentTime + 0.06;

  for (const [melodyKey, beats, arpKeys] of WALTZ_SCORE) {
    const dur = beats * beatSec;
    const freq = NOTE[melodyKey];
    if (freq) {
      playPianoNote(ctx, dest, freq, cursor, dur, 0.28);
    }

    if (arpKeys) {
      arpKeys.forEach((key, idx) => {
        const arpFreq = NOTE[key];
        if (arpFreq) {
          playHarpNote(ctx, dest, arpFreq, cursor + idx * 0.07, dur * 1.4, idx === 0 ? 0.13 : 0.09);
        }
      });
    }

    cursor += dur;
  }

  const waitMs = Math.max(1200, (cursor - ctx.currentTime + 1.1) * 1000);
  loopTimer = window.setTimeout(() => {
    if (isPlaying && sessionId === currentSessionId) {
      activeNodes = [];
      scheduleLoop(sessionId);
    }
  }, waitMs);
}

export function startBirthdayMusic() {
  const engine = getAudioEngine();
  if (!engine) return;

  // If already playing AND running smoothly, do NOT restart or overlap!
  if (isPlaying && engine.ctx.state === 'running' && activeNodes.length > 0) {
    return;
  }

  stopAllScheduledNodes();
  isPlaying = true;
  currentSessionId += 1;
  const mySession = currentSessionId;

  if (engine.ctx.state === 'suspended') {
    engine.ctx
      .resume()
      .then(() => {
        if (isPlaying && mySession === currentSessionId) {
          scheduleLoop(mySession);
        }
      })
      .catch(() => {});
  } else {
    scheduleLoop(mySession);
  }
}

export function stopBirthdayMusic() {
  isPlaying = false;
  currentSessionId += 1;
  stopAllScheduledNodes();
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
  const engine = getAudioEngine();
  if (!engine) return;
  const { ctx, dest } = engine;
  const run = () => {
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
      gain.gain.setValueAtTime(0.26, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(dest);
      noise.start(now);
    } catch {
      // Ignore audio errors
    }
  };

  if (ctx.state === 'suspended') {
    ctx.resume().then(run).catch(() => {});
  } else {
    run();
  }
}

export function playSuccessChime() {
  // Subtle sparkle note that blends softly without clashing with the melody
  const engine = getAudioEngine();
  if (!engine || engine.ctx.state !== 'running') return;
  const { ctx, dest } = engine;
  try {
    const now = ctx.currentTime + 0.01;
    playHarpNote(ctx, dest, NOTE.E5, now, 0.22, 0.08);
    playHarpNote(ctx, dest, NOTE.G5, now + 0.09, 0.32, 0.08);
  } catch {
    // Ignore audio errors
  }
}
