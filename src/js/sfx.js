// Tiny synthesized sound effects (no audio files). Audio starts on the first tap.
let ctx = null, master = null, muted = false;
export function unlockAudio() {
  if (ctx) { if (ctx.state !== 'running') ctx.resume().catch(() => {}); return; }
  try { const AC = window.AudioContext || window.webkitAudioContext; ctx = new AC(); master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination); } catch (e) { ctx = null; }
}
export function setMuted(m) { muted = m; if (master) master.gain.value = m ? 0 : 0.9; }
export function isMuted() { return muted; }

function tone(freq, { type = 'sine', dur = 0.2, vol = 0.3, to = null, delay = 0, attack = 0.005 } = {}) {
  if (!ctx || muted) return; const t0 = ctx.currentTime + delay; const o = ctx.createOscillator(); const g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t0); if (to) o.frequency.exponentialRampToValueAtTime(to, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + attack); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + dur + 0.05);
}
function noise({ dur = 0.2, vol = 0.2, freq = 1200, q = 0.8, to = null, delay = 0, type = 'bandpass' } = {}) {
  if (!ctx || muted) return; const t0 = ctx.currentTime + delay; const len = Math.max(1, Math.floor(ctx.sampleRate * dur)); const buf = ctx.createBuffer(1, len, ctx.sampleRate); const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  const s = ctx.createBufferSource(); s.buffer = buf; const f = ctx.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t0); if (to) f.frequency.exponentialRampToValueAtTime(to, t0 + dur); f.Q.value = q;
  const g = ctx.createGain(); g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur); s.connect(f); f.connect(g); g.connect(master); s.start(t0);
}
const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.5, 1568, 1760];
export const sfx = {
  tap() { tone(660, { dur: 0.07, vol: 0.2, type: 'triangle' }); },
  pop() { tone(420, { to: 880, dur: 0.12, vol: 0.3, type: 'triangle' }); tone(1320, { dur: 0.18, vol: 0.12, delay: 0.08 }); },
  thump() { tone(150, { to: 60, dur: 0.22, vol: 0.5 }); noise({ dur: 0.12, vol: 0.18, freq: 300 }); },
  tok(i = 0) { tone(300 + (i % 5) * 28, { to: 180, dur: 0.07, vol: 0.32, type: 'triangle' }); noise({ dur: 0.03, vol: 0.1, freq: 2200 }); },
  ding(i = 0) { const f = scale[Math.min(i, scale.length - 1)]; tone(f, { dur: 0.7, vol: 0.22 }); tone(f * 2, { dur: 0.4, vol: 0.07 }); },
  chime() { [0, 2, 4, 5, 7].forEach((n, k) => { tone(scale[n], { dur: 0.6, vol: 0.18, delay: k * 0.09 }); }); },
  splash() { noise({ dur: 0.5, vol: 0.3, freq: 900, to: 300, q: 0.6 }); tone(220, { to: 90, dur: 0.3, vol: 0.25 }); },
  whoosh() { noise({ dur: 0.35, vol: 0.5, freq: 500, to: 2600, q: 1.2 }); },
  shutter() { noise({ dur: 0.05, vol: 0.45, freq: 3500, q: 0.5 }); noise({ dur: 0.07, vol: 0.34, freq: 1800, q: 0.5, delay: 0.09 }); },
  bell() { tone(1568, { dur: 0.9, vol: 0.2 }); tone(2093, { dur: 0.7, vol: 0.1, delay: 0.02 }); tone(1568, { dur: 0.9, vol: 0.16, delay: 0.28 }); },
  page() { noise({ dur: 0.28, vol: 0.38, freq: 2500, to: 700, q: 0.7 }); },
  horn() { tone(196, { dur: 0.45, vol: 0.3, type: 'sawtooth', attack: 0.05 }); tone(247, { dur: 0.5, vol: 0.22, type: 'sawtooth', delay: 0.3, attack: 0.05 }); },
};
