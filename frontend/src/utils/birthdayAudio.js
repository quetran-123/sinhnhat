// Rich, warm Grand Piano + Harp Arpeggio "Happy Birthday" Waltz
// iOS / Zalo WebView / Chrome safe: unlocks synchronously on touchstart/click,
// and uses sessionId guard so music NEVER overlaps across scenes.

let audioCtx = null;
let masterGain = null;
let lowpassFilter = null;
let isPlaying = false;
let isLoopActive = false;
let activeMode = 'waltz'; // 'waltz' | 'gala'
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
    lowpassFilter.frequency.setValueAtTime(3800, audioCtx.currentTime);
    lowpassFilter.Q.setValueAtTime(0.6, audioCtx.currentTime);

    const compressor = audioCtx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-16, audioCtx.currentTime);
    compressor.knee.setValueAtTime(18, audioCtx.currentTime);
    compressor.ratio.setValueAtTime(5, audioCtx.currentTime);

    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(1.0, audioCtx.currentTime);

    lowpassFilter.connect(masterGain);
    masterGain.connect(compressor);
    compressor.connect(audioCtx.destination);
  }
  return { ctx: audioCtx, dest: lowpassFilter };
}

function unlockIOSHardware(ctx) {
  try {
    const silentBuffer = ctx.createBuffer(1, 1, 22050);
    const src = ctx.createBufferSource();
    src.buffer = silentBuffer;
    src.connect(ctx.destination);
    src.start(0);
  } catch {
    // Ignore
  }
}

function stopAllScheduledNodes() {
  isLoopActive = false;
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

function playPianoNote(ctx, dest, freq, startTime, duration, volume = 0.42) {
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const gain = ctx.createGain();

  osc1.type = 'triangle';
  osc1.frequency.setValueAtTime(freq, startTime);

  osc2.type = 'sine';
  osc2.frequency.setValueAtTime(freq * 2, startTime);
  osc2.detune.setValueAtTime(2.5, startTime);

  const h2Gain = ctx.createGain();
  h2Gain.gain.setValueAtTime(0.22, startTime);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(volume, startTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(volume * 0.52, startTime + duration * 0.45);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.32);

  osc1.connect(gain);
  osc2.connect(h2Gain);
  h2Gain.connect(gain);
  gain.connect(dest);

  osc1.start(startTime);
  osc2.start(startTime);
  osc1.stop(startTime + duration + 0.36);
  osc2.stop(startTime + duration + 0.36);

  activeNodes.push(osc1, osc2);
}

function playHarpNote(ctx, dest, freq, startTime, duration, volume = 0.16) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, startTime);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(volume, startTime + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.4);

  osc.connect(gain);
  gain.connect(dest);

  osc.start(startTime);
  osc.stop(startTime + duration + 0.45);

  activeNodes.push(osc);
}

function schedulePassNow(sessionId) {
  const engine = getAudioEngine();
  if (!engine || !isPlaying || sessionId !== currentSessionId) return;

  const { ctx, dest } = engine;
  isLoopActive = true;

  const beatSec = 0.42;
  let cursor = ctx.currentTime + 0.05;

  for (const [melodyKey, beats, arpKeys] of WALTZ_SCORE) {
    const dur = beats * beatSec;
    const freq = NOTE[melodyKey];
    if (freq) {
      playPianoNote(ctx, dest, freq, cursor, dur, 0.42);
    }

    if (arpKeys) {
      arpKeys.forEach((key, idx) => {
        const arpFreq = NOTE[key];
        if (arpFreq) {
          playHarpNote(ctx, dest, arpFreq, cursor + idx * 0.065, dur * 1.35, idx === 0 ? 0.18 : 0.13);
        }
      });
    }

    cursor += dur;
  }

  const waitMs = Math.max(1200, (cursor - ctx.currentTime + 1.0) * 1000);
  loopTimer = window.setTimeout(() => {
    if (isPlaying && sessionId === currentSessionId) {
      activeNodes = [];
      schedulePassNow(sessionId);
    }
  }, waitMs);
}

// Heroic Brass + Timpani + Orchestral Bells "Happy Birthday Gala Anthem"
const GALA_FANFARE = [
  ['C5', 0.45, ['C3', 'G3', 'C4', 'E4'], true],
  ['G4', 0.3, null, false],
  ['C5', 0.45, ['C3', 'G3', 'E4'], true],
  ['E5', 0.5, ['C3', 'G3', 'C4', 'G4'], true],
  ['G5', 1.1, ['C3', 'G3', 'C4', 'E4', 'G4'], true],
];

const GALA_ANTHEM = [
  ['G4', 0.55, null, false],
  ['G4', 0.25, null, false],
  ['A4', 0.8, ['C3', 'G3', 'C4', 'E4'], true],
  ['G4', 0.8, ['C3', 'G3', 'E4'], false],
  ['C5', 0.8, ['C3', 'G3', 'C4', 'E4'], true],
  ['B4', 1.5, ['G3', 'B3', 'D4', 'G4'], true],

  ['G4', 0.55, null, false],
  ['G4', 0.25, null, false],
  ['A4', 0.8, ['G3', 'B3', 'D4', 'F4'], true],
  ['G4', 0.8, ['G3', 'D4', 'F4'], false],
  ['D5', 0.8, ['G3', 'B3', 'D4', 'G4'], true],
  ['C5', 1.5, ['C3', 'G3', 'C4', 'E4'], true],

  ['G4', 0.55, null, false],
  ['G4', 0.25, null, false],
  ['G5', 0.8, ['C3', 'G3', 'C4', 'E4'], true],
  ['E5', 0.8, ['E3', 'G3', 'C4', 'E4'], true],
  ['C5', 0.8, ['F3', 'A3', 'C4', 'F4'], true],
  ['B4', 0.8, ['F3', 'A3', 'D4'], false],
  ['A4', 1.2, ['F3', 'A3', 'C4', 'F4'], true],

  ['F5', 0.55, null, false],
  ['F5', 0.25, null, false],
  ['E5', 0.8, ['C3', 'G3', 'C4', 'E4'], true],
  ['C5', 0.8, ['G3', 'C4', 'E4'], false],
  ['D5', 0.8, ['G3', 'B3', 'D4', 'G4'], true],
  ['C5', 1.8, ['C3', 'G3', 'C4', 'E4', 'G4'], true],
];

function playBrassNote(ctx, dest, freq, startTime, duration, volume = 0.24) {
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc1.type = 'sawtooth';
  osc1.frequency.setValueAtTime(freq, startTime);

  osc2.type = 'triangle';
  osc2.frequency.setValueAtTime(freq, startTime);
  osc2.detune.setValueAtTime(6, startTime);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(900, startTime);
  filter.frequency.linearRampToValueAtTime(2800, startTime + 0.08);
  filter.frequency.exponentialRampToValueAtTime(1400, startTime + duration);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(volume, startTime + 0.035);
  gain.gain.setValueAtTime(volume * 0.85, startTime + duration * 0.72);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.14);

  osc1.connect(filter);
  osc2.connect(filter);
  filter.connect(gain);
  gain.connect(dest);

  osc1.start(startTime);
  osc2.start(startTime);
  osc1.stop(startTime + duration + 0.18);
  osc2.stop(startTime + duration + 0.18);

  activeNodes.push(osc1, osc2);
}

function playTimpaniHit(ctx, dest, startTime, pitch = 110, volume = 0.34) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(pitch * 1.4, startTime);
  osc.frequency.exponentialRampToValueAtTime(pitch * 0.65, startTime + 0.22);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(volume, startTime + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.32);

  osc.connect(gain);
  gain.connect(dest);
  osc.start(startTime);
  osc.stop(startTime + 0.36);

  activeNodes.push(osc);
}

function scheduleGalaPassNow(sessionId, includeFanfare) {
  const engine = getAudioEngine();
  if (!engine || !isPlaying || sessionId !== currentSessionId) return;

  const { ctx, dest } = engine;
  isLoopActive = true;

  const beatSec = 0.36; // Upbeat, exciting Gala tempo!
  let cursor = ctx.currentTime + 0.05;

  const sequence = includeFanfare ? [...GALA_FANFARE, ...GALA_ANTHEM] : GALA_ANTHEM;

  for (const [melodyKey, beats, chordKeys, hasDrum] of sequence) {
    const dur = beats * beatSec;
    const freq = NOTE[melodyKey];
    if (freq) {
      playBrassNote(ctx, dest, freq, cursor, dur, 0.24);
      // Bright celebratory bell shimmer on top
      playHarpNote(ctx, dest, freq * 2, cursor, dur * 0.8, 0.07);
    }

    if (chordKeys) {
      chordKeys.forEach((key) => {
        const cFreq = NOTE[key];
        if (cFreq) {
          playPianoNote(ctx, dest, cFreq, cursor, dur * 1.05, 0.11);
        }
      });
    }

    if (hasDrum) {
      playTimpaniHit(ctx, dest, cursor, 108, 0.32);
    }

    cursor += dur;
  }

  const waitMs = Math.max(1200, (cursor - ctx.currentTime + 0.85) * 1000);
  loopTimer = window.setTimeout(() => {
    if (isPlaying && sessionId === currentSessionId) {
      activeNodes = [];
      scheduleGalaPassNow(sessionId, false);
    }
  }, waitMs);
}

export function startGalaAnthem() {
  const engine = getAudioEngine();
  if (!engine) return false;

  const { ctx } = engine;
  if (isPlaying && isLoopActive && activeMode === 'gala' && ctx.state === 'running') {
    return true;
  }

  stopAllScheduledNodes();
  activeMode = 'gala';
  isPlaying = true;
  currentSessionId += 1;
  const mySession = currentSessionId;

  unlockIOSHardware(ctx);

  if (ctx.state === 'suspended') {
    ctx
      .resume()
      .then(() => {
        if (isPlaying && mySession === currentSessionId && ctx.state === 'running') {
          scheduleGalaPassNow(mySession, true);
        }
      })
      .catch(() => {});
    return false;
  }

  scheduleGalaPassNow(mySession, true);
  return true;
}

export function toggleGalaAnthem() {
  if (isPlaying && isAudioActuallyRunning()) {
    stopBirthdayMusic();
    return false;
  }
  startGalaAnthem();
  return true;
}

export function startBirthdayMusic() {
  const engine = getAudioEngine();
  if (!engine) return false;

  const { ctx } = engine;

  // Already running and actively looping -> never duplicate!
  if (isPlaying && isLoopActive && activeMode === 'waltz' && ctx.state === 'running') {
    return true;
  }

  stopAllScheduledNodes();
  activeMode = 'waltz';
  isPlaying = true;
  currentSessionId += 1;
  const mySession = currentSessionId;

  unlockIOSHardware(ctx);

  if (ctx.state === 'suspended') {
    ctx
      .resume()
      .then(() => {
        if (isPlaying && mySession === currentSessionId && ctx.state === 'running') {
          schedulePassNow(mySession);
        }
      })
      .catch(() => {});
    return false;
  }

  schedulePassNow(mySession);
  return true;
}

export function isAudioActuallyRunning() {
  return Boolean(audioCtx && audioCtx.state === 'running' && isPlaying && isLoopActive);
}

export function stopBirthdayMusic() {
  isPlaying = false;
  currentSessionId += 1;
  stopAllScheduledNodes();
}

export function toggleBirthdayMusic() {
  if (isPlaying && isAudioActuallyRunning()) {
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
      gain.gain.setValueAtTime(0.28, now);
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
  const engine = getAudioEngine();
  if (!engine || engine.ctx.state !== 'running') return;
  const { ctx, dest } = engine;
  try {
    const now = ctx.currentTime + 0.01;
    playHarpNote(ctx, dest, NOTE.E5, now, 0.2, 0.1);
    playHarpNote(ctx, dest, NOTE.G5, now + 0.08, 0.28, 0.1);
  } catch {
    // Ignore audio errors
  }
}
