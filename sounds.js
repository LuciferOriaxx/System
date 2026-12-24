/* Sound packs, made in code (no audio files) */
(() => {
const PACKS = { system:'System', soft:'Soft click', wood:'Wood block', retro:'Arcade' };
// [frequency, start seconds, length, wave, volume, slide-to]
const TAP = {
  system:[[1320,0,.09,'sine',.14,1760],[2640,.03,.14,'sine',.07]], soft:[[620,0,.05,'sine',.18,420]],
  wood:[[880,0,.06,'triangle',.3,300]], retro:[[660,0,.04,'square',.07],[990,.04,.05,'square',.07]]
};
const seq = (notes, gap, len, wave, vol) => notes.map((f,i) => [f, i*gap, len, wave, vol]);
const ALARM = {
  chime:[0,.9,1.8].flatMap(s => [880,1175,1568].map((f,i) => [f, s+i*.18, .45, 'sine', .4])),
  system:[0,1.1,2.2].flatMap(s => [[1175,s,.5,'sine',.3],[1760,s+.14,.6,'sine',.25],[2349,s+.28,.8,'sine',.15]]),
  soft:seq([523,659,784,1047,784,1047], .35, .9, 'sine', .3),
  wood:[0,.8,1.6].flatMap(s => [0,.16,.32].map(d => [740, s+d, .12, 'triangle', .5, 370])),
  retro:seq([523,659,784,1047,784,1047,1319,1568], .13, .12, 'square', .1)
};
const ap = () => state.appearance || {};
function play(notes){
  unlockAudio(); if (!audioCtx) return;
  const go = () => notes.forEach(([f, at, len, wave, vol, to]) => {
    const o = audioCtx.createOscillator(), g = audioCtx.createGain(), t = audioCtx.currentTime + at;
    o.type = wave; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .008); g.gain.exponentialRampToValueAtTime(.001, t + len);
    o.connect(g); g.connect(audioCtx.destination); o.start(t); o.stop(t + len + .02);
  });
  if (audioCtx.state === 'running') go(); else audioCtx.resume().then(go).catch(() => {});
}
beep = () => { if (state.focusSettings.soundOn) play(ALARM[ap().alarmsound] || ALARM.chime); };
// a short flourish with level and rank ups, in the chosen tap style
const fanfare = () => { const p = ap().tapsound; if (PACKS[p]) play(seq([523,659,784,1047,1319], .1, .5, p === 'retro' ? 'square' : p === 'wood' ? 'triangle' : 'sine', p === 'retro' ? .08 : .22)); };
['showLevelUp','showRankUp'].forEach(n => { const f = window[n]; window[n] = (...a) => { fanfare(); f(...a); }; });
document.addEventListener('click', e => {
  const el = e.target.closest('button,[data-more],[data-tab],.menu-item,nav a'); if (!el) return;
  const [k, v] = (el.dataset.ap || '').split('|');
  if (k === 'tapsound'){ if (TAP[v]) play(TAP[v]); }
  else if (k === 'alarmsound') play(ALARM[v]);
  else if (TAP[ap().tapsound] && !el.dataset.cele) play(TAP[ap().tapsound]);
}, true);
window.audioSettings = () => {
  const group = (key, list, current) => `<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${Object.entries(list).map(([v,l]) => `<button class="${current === v ? 'primary' : ''}" data-ap="${key}|${v}">${l}</button>`).join('')}</div>`;
  return `<div class="card"><h2>Button sounds</h2>${group('tapsound', { off:'Off', ...PACKS }, ap().tapsound || 'off')}
  <h2>Timer alarm</h2>${group('alarmsound', { chime:'Chime', ...PACKS }, ap().alarmsound || 'chime')}
  <p class="small dim">Tap a sound to hear it. The alarm plays only when sound is on in the Focus settings.</p></div>`;
};
})();
