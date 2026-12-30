/** Short procedural wing/call sounds for the letter intro (Web Audio API). */

let audioCtx = null;

function getCtx() {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
  return audioCtx;
}

function tone(ctx, { freq, gain, duration, type = "sine", when = 0 }) {
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, when);
  g.gain.setValueAtTime(0.0001, when);
  g.gain.exponentialRampToValueAtTime(gain, when + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, when + duration);
  osc.connect(g);
  g.connect(ctx.destination);
  osc.start(when);
  osc.stop(when + duration + 0.05);
}

/** Single soft wing whoosh (noise burst + low thump). */
export function playWingFlap(volume = 0.22) {
  const ctx = getCtx();
  if (!ctx) return;
  const t = ctx.currentTime;
  const bufferSize = Math.floor(ctx.sampleRate * 0.06);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    const env = 1 - i / bufferSize;
    data[i] = (Math.random() * 2 - 1) * env * env;
  }
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = 420;
  filter.Q.value = 0.6;
  const g = ctx.createGain();
  g.gain.value = volume * 0.35;
  src.connect(filter);
  filter.connect(g);
  g.connect(ctx.destination);
  src.start(t);
  tone(ctx, { freq: 95, gain: volume * 0.08, duration: 0.05, type: "triangle", when: t });
}

/** Brief ascending chirp (dove/crow hybrid, subtle). */
export function playBirdCall(volume = 0.18) {
  const ctx = getCtx();
  if (!ctx) return;
  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(720, t);
  osc.frequency.exponentialRampToValueAtTime(1180, t + 0.11);
  osc.frequency.exponentialRampToValueAtTime(940, t + 0.22);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(volume, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
  osc.connect(g);
  g.connect(ctx.destination);
  osc.start(t);
  osc.stop(t + 0.32);
}

/** Call once on user gesture so autoplay policies allow wing/call sounds. */
export function primeBirdAudio() {
  getCtx();
}

/** Start looping wing flaps while the bird flies; returns stop(). */
export function startBirdFlightSfx() {
  if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return () => {};
  }
  getCtx();
  const flapMs = 195;
  let stopped = false;
  let flapCount = 0;
  const flapId = window.setInterval(() => {
    if (stopped) return;
    playWingFlap(0.2 + (flapCount % 3 === 0 ? 0.04 : 0));
    flapCount += 1;
  }, flapMs);
  const callId = window.setTimeout(() => playBirdCall(0.16), 900);
  const callId2 = window.setTimeout(() => playBirdCall(0.12), 2100);
  return () => {
    stopped = true;
    window.clearInterval(flapId);
    window.clearTimeout(callId);
    window.clearTimeout(callId2);
  };
}