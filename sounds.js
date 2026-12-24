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
    o.connect(g); g.connect(audioCtx.destination);
    if (len > .2){ const d = audioCtx.createDelay(), e = audioCtx.createGain(); d.delayTime.value = .13; e.gain.value = .22; g.connect(d); d.connect(e); e.connect(audioCtx.destination); }
    o.start(t); o.stop(t + len + .02);
  });
  if (audioCtx.state === 'running') go(); else audioCtx.resume().then(go).catch(() => {});
}
beep = () => { if (state.focusSettings.soundOn) play(ALARM[ap().alarmsound] || ALARM.chime); };
// reward sounds: one recognisable cue per achievement, bigger for bigger effort
const WAVE = { system:['sine',.24], soft:['sine',.18], wood:['triangle',.32], retro:['square',.07] };
const HZ = n => 523.25 * Math.pow(2, n/12);   // semitones above C
let combo = 0, comboDay = '';
function cue(name, extra = 0){
  const p = ap().fxsound || 'system'; if (!WAVE[p]) return;
  const [wave, vol] = WAVE[p], line = (steps, gap, len, start = 0, v = 1) => steps.map((n,i) => [HZ(n + extra), start + i*gap, len, wave, vol*v]);
  const N = {
    quest: () => line([7,12,16], .08, .35),
    habit: () => [[HZ(extra), 0, .14, wave, vol, HZ(12 + extra)]],
    award: () => line([0,4,7,12], .09, .55),
    level: () => [...line([0,4,7,12,16], .1, .4), ...line([0,7,12], 0, .9, .52, .5)],
    start: () => line([0,7,12], .11, .4),
    pause: () => line([12,7], .12, .3),
    boot: () => [[HZ(-24), 0, .5, wave, vol*.8, HZ(0)], ...line([12,19,24], .09, .7, .42)]
  };
  if (N[name]) return play(N[name]());
  // rank fanfare: D is short, S is a full flourish
  const tier = { D:1, C:2, B:3, A:4, S:5 }[name] || 1, run = [0,4,7,12,16,19,24,28].slice(0, 3 + tier);
  const end = run.length*.09;
  play([...line(run, .09, .45), ...line([12,16,19], 0, .7 + tier*.2, end, .55), ...(tier > 3 ? line([-12,-5], 0, 1.4, end, .8) : []), ...(tier === 5 ? line([31,36,40,43,48], .07, .5, end + .35, .45) : [])]);
}
// each further completion today climbs a step, and now and then there is a bonus sparkle
function reward(name){
  if (comboDay !== today()){ comboDay = today(); combo = 0; }
  cue(name, [0,2,4,5,7,9,11,12][Math.min(combo++, 7)]);
  if (Math.random() < .15) setTimeout(() => play([[HZ(31),0,.3,'sine',.12],[HZ(36),.07,.4,'sine',.1]]), 320);
}
const after = (name, fn) => { const f = window[name]; window[name] = function(...a){ const r = f.apply(this, a); fn(...a); return r; }; };
after('toggleHabit', h => { if (h.checks && h.checks[today()]) reward('habit'); });
after('toggleQuest', q => { if (state.quests[today()] && state.quests[today()][q.id]) reward('quest'); });
after('showLevelUp', () => cue('level'));
after('showRankUp', rank => cue(rank));
after('showMilestoneCelebration', () => setTimeout(() => cue('award'), 250));
after('showGoalToast', () => setTimeout(() => cue('award'), 250));
const OWN = { 'start-go':'boot', 'timer-start':'start', 'timer-pause':'pause' };
document.addEventListener('click', e => {
  const el = e.target.closest('button,[data-more],[data-tab],.menu-item,nav a'); if (!el) return;
  const [k, v] = (el.dataset.ap || '').split('|');
  if (k === 'tapsound'){ if (TAP[v]) play(TAP[v]); }
  else if (k === 'alarmsound') play(ALARM[v]);
  else if (k === 'fxsound') setTimeout(() => cue('award'), 0);
  else if (OWN[el.id]) cue(OWN[el.id]);
  else if (TAP[ap().tapsound] && !el.dataset.cele && !el.dataset.habitCheck) play(TAP[ap().tapsound]);
}, true);
window.audioSettings = () => {
  const group = (key, list, current) => `<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${Object.entries(list).map(([v,l]) => `<button class="${current === v ? 'primary' : ''}" data-ap="${key}|${v}">${l}</button>`).join('')}</div>`;
  return `<div class="card"><h2>Button sounds</h2>${group('tapsound', { off:'Off', ...PACKS }, ap().tapsound || 'off')}
  <h2>Reward sounds</h2>${group('fxsound', { off:'Off', ...PACKS }, ap().fxsound || 'system')}
  <h2>Timer alarm</h2>${group('alarmsound', { chime:'Chime', ...PACKS }, ap().alarmsound || 'chime')}
  <p class="small dim">Tap a sound to hear it. The alarm plays only when sound is on in the Focus settings.</p></div>`;
};
})();
