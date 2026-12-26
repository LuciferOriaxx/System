/* Calm background music. Uses music/<name>.mp3 when present, otherwise plays a gentle loop made in code */
(() => {
const ap = () => state.appearance ||= {};
// chords (semitones from A2), seconds per chord, voice, how busy the melody is
const SONGS = {
  default:  [[[0,3,7,10],[-4,0,3,7],[3,7,10,14],[-2,2,5,9]], 6, 'sine', .35],
  christmas:[[[3,7,10,14],[0,3,7,10],[8,12,15,19],[10,14,17,20]], 5.5, 'sine', .55],
  newyear:  [[[5,9,12,16],[7,11,14,17],[4,7,11,14],[9,12,16,19]], 5, 'triangle', .45],
  valentine:[[[8,12,15,19],[5,8,12,15],[1,5,8,12],[3,7,10,13]], 6.5, 'sine', .35],
  stpatrick:[[[5,9,12,14],[0,4,7,9],[7,11,14,16],[2,5,9,12]], 5, 'triangle', .6],
  easter:   [[[3,7,10,14],[8,12,15,19],[5,8,12,15],[10,14,17,22]], 5.5, 'sine', .5],
  halloween:[[[0,3,7,11],[-4,0,3,8],[-7,-4,0,5],[-5,-1,2,8]], 7, 'sine', .25],
  autumn:   [[[2,5,9,12],[-5,-1,2,5],[0,4,7,11],[-3,0,4,7]], 6, 'triangle', .3]
};
const hz = n => 110 * Math.pow(2, n/12);
let bus, synth, song, timer, playing = '', step = 0;
function note(freq, at, len, vol, wave){
  const o = audioCtx.createOscillator(), g = audioCtx.createGain();
  o.type = wave; o.frequency.value = freq; o.detune.value = Math.random()*6 - 3;
  g.gain.setValueAtTime(.0001, at); g.gain.exponentialRampToValueAtTime(vol, at + Math.min(1.2, len*.3)); g.gain.exponentialRampToValueAtTime(.0001, at + len);
  o.connect(g); g.connect(synth); o.start(at); o.stop(at + len + .05);
}
function bar(key){
  const [chords, secs, wave, busy] = SONGS[key], c = chords[step++ % chords.length], t = audioCtx.currentTime + .1;
  c.forEach(n => note(hz(n + 12), t, secs*1.25, .035, wave));
  note(hz(c[0]), t, secs, .07, 'sine');
  // the melody changes every time round, so the loop does not wear thin
  for (let i = 0; i < 8; i++) if (Math.random() < busy*.6) note(hz(c[Math.floor(Math.random()*c.length)] + 24), t + i*secs/8, 1.6, .028, 'sine');
}
function stop(){
  clearInterval(timer);
  if (song){ const s = song; setTimeout(() => s.stop(), 1800); song = null; }
  if (bus){ const old = bus; old.gain.setTargetAtTime(.0001, audioCtx.currentTime, .4); setTimeout(() => old.disconnect(), 2000); bus = null; }
  playing = '';
}
function start(key){
  stop(); playing = key; step = 0;
  unlockAudio(); if (!audioCtx){ playing = ''; return; }
  const out = bus = audioCtx.createGain(); out.gain.value = .0001; out.gain.setTargetAtTime(1, audioCtx.currentTime, 1.2); out.connect(audioCtx.destination);
  // a recorded track loops without a gap; if there is none, play the loop made in code
  fetch(`music/${key}.mp3`).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); })
    .then(d => new Promise((ok, no) => audioCtx.decodeAudioData(d, ok, no)))
    .then(buf => { if (bus !== out) return; const src = audioCtx.createBufferSource(); src.buffer = buf; src.loop = true; src.connect(out); src.start(); song = src; })
    .catch(() => {
      if (bus !== out) return;
      const low = audioCtx.createBiquadFilter(); low.type = 'lowpass'; low.frequency.value = 1800;
      const soft = audioCtx.createGain(); soft.gain.value = .8; soft.connect(low); low.connect(out);
      synth = soft; bar(key); timer = setInterval(() => bar(key), SONGS[key][1]*1000);
    });
}
let touched = false;
function sync(){
  const season = document.documentElement.dataset.season;
  const want = touched && !document.hidden && (ap().music || 'on') === 'on' ? (SONGS[season] ? season : 'default') : '';
  if (want === playing) return;
  if (want) start(want); else stop();
}
// phones only allow sound after a tap
document.addEventListener('click', () => { touched = true; setTimeout(sync, 0); });
document.addEventListener('visibilitychange', sync);
new MutationObserver(sync).observe(document.documentElement, { attributes:true, attributeFilter:['data-season'] });
const base = audioSettings;
window.audioSettings = () => `<div class="card"><h2>Background music</h2><div style="display:flex;gap:8px">${[['on','On'],['off','Off']].map(([k,l]) => `<button style="flex:1" class="${(ap().music || 'on') === k ? 'primary' : ''}" aria-pressed="${(ap().music || 'on') === k}" data-ap="music|${k}">${l}</button>`).join('')}</div><p class="small dim">The tune follows your seasonal theme.</p></div>` + base();
})();
