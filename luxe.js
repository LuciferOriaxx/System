/* Finishing touches: typeface, icons, trophy room, rank card, ambience, launch */
(() => {
const R = document.documentElement, app = document.getElementById('app'), ap = () => state.appearance ||= {};
// launch moment, once per cold start
try { if (!sessionStorage.getItem('sp')){ sessionStorage.setItem('sp','1'); const s = document.createElement('div'); s.className = 'splash'; s.innerHTML = '<div><img src="splash-crest.png" alt=""></div>'; document.body.appendChild(s); setTimeout(() => s.remove(), 1900); } } catch(e){}
// emoji swapped for drawn icons
const D = { '🎯':'M12 3a9 9 0 100 18 9 9 0 000-18zM12 8a4 4 0 100 8 4 4 0 000-8z', '🔥':'M12 3c1 4 6 6 6 11a6 6 0 01-12 0c0-3 2-4 3-6 1 1 1 2 1 3 2-2 3-5 2-8z', '⚡':'M13 3L5 14h6l-1 7 8-11h-6z',
  '📊':'M5 20v-7M12 20V4M19 20v-10', '🏆':'M8 4h8v6a4 4 0 01-8 0zM8 6H4c0 3 2 4 4 4M16 6h4c0 3-2 4-4 4M12 14v4M8 20h8', '🗓':'M4 6h16v15H4zM4 10h16M8 3v5M16 3v5', '🌱':'M12 21v-9M12 12C8 12 5 9 5 5c4 0 7 3 7 7zM12 12c0-4 3-7 7-7 0 4-3 7-7 7z', '✨':'M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z', '🔒':'M6 11h12v10H6zM8 11V7a4 4 0 018 0v4', '🔓':'M6 11h12v10H6zM8 11V7a4 4 0 017.5-2' };
const RX = new RegExp(Object.keys(D).join('|'), 'u');
function swap(root){
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = [];
  while (w.nextNode()) if (RX.test(w.currentNode.data) && !w.currentNode.parentElement.closest('option,textarea,script')) list.push(w.currentNode);
  list.forEach(n => { let node = n, m; while ((m = node.data.match(RX))){ const rest = node.splitText(m.index); rest.data = rest.data.slice(m[0].length).replace(/^\uFE0F/, '');
    const s = document.createElement('span'); s.innerHTML = `<svg viewBox="0 0 24 24" style="width:1.15em;height:1.15em;vertical-align:-.2em;fill:none;stroke:var(--accent);stroke-width:1.7;stroke-linejoin:round"><path d="${D[m[0]]}"/></svg>`; rest.before(s); node = rest; } });
}
new MutationObserver(() => swap(app)).observe(app, { childList:true, subtree:true });
// shareable rank card
async function shareCard(rank){
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1350; const x = c.getContext('2d');
  const g = x.createRadialGradient(540,560,60,540,600,900); g.addColorStop(0,'#2a3f7a'); g.addColorStop(1,'#070b1a'); x.fillStyle = g; x.fillRect(0,0,1080,1350);
  x.strokeStyle = '#d9b45a'; x.lineWidth = 4; x.strokeRect(40,40,1000,1270);
  const img = new Image(); img.src = `art/rank-${rank.toLowerCase()}.png`; await img.decode(); await document.fonts.load('600 80px SysCinzel');
  x.drawImage(img,190,210,700,700); x.fillStyle = '#f3d98b'; x.textAlign = 'center';
  x.font = '600 80px SysCinzel, serif'; x.fillText(`RANK ${rank}`,540,1040); x.fillStyle = '#fff'; x.font = '600 48px SysCinzel, serif'; x.fillText(state.name || 'The System',540,1130);
  x.font = '34px sans-serif'; x.fillText(`Level ${levelFromXP(state.totalXP || 0)}${state.name ? " · The System" : ""}`,540,1210);
  c.toBlob(async b => {
    const file = new File([b], `rank-${rank}.png`, { type:'image/png' });
    try { if (navigator.canShare?.({ files:[file] })) return await navigator.share({ files:[file] }); } catch(e){ if (e.name === 'AbortError') return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = file.name; a.click();
  });
}
// ambience, made in code, plays while the focus timer runs
let amb = null, ambKey = '';
const AMB = { off:'Off', auto:'Match season', rain:'Rain', fire:'Fireplace', night:'Night' };
function ambience(){
  let k = ap().ambient || 'off';
  if (k === 'auto') k = ({ christmas:'fire', halloween:'night', autumn:'fire', easter:'night', stpatrick:'rain', valentine:'night', newyear:'fire' })[R.dataset.season] || 'rain';
  if (!focusTimer.running || k === 'off') k = '';
  if (k === ambKey || (k && !audioCtx)) return;
  amb?.(); amb = null; ambKey = k; if (!k) return;
  const n = audioCtx.sampleRate * 3, buf = audioCtx.createBuffer(1, n, audioCtx.sampleRate), d = buf.getChannelData(0);
  let low = 0;
  for (let i = 0; i < n; i++){ const white = Math.random()*2 - 1; low = (low + .02*white)/1.02;
    d[i] = k === 'rain' ? white*.35 : k === 'fire' ? low*2.2 + (Math.random() < .0004 ? white : 0) : low*.6 + Math.sin(i*2*Math.PI*4200/audioCtx.sampleRate) * .05 * (Math.sin(i/audioCtx.sampleRate*2*Math.PI*9) > .6 && i % (audioCtx.sampleRate*1.5) < audioCtx.sampleRate*.5); }
  const s = audioCtx.createBufferSource(), f = audioCtx.createBiquadFilter(), v = audioCtx.createGain();
  s.buffer = buf; s.loop = true; f.type = 'lowpass'; f.frequency.value = k === 'rain' ? 2600 : 6000; v.gain.value = .18;
  s.connect(f); f.connect(v); v.connect(audioCtx.destination); s.start(); amb = () => s.stop();
}
setInterval(ambience, 700);
const wrap = (name, add) => { const base = window[name]; window[name] = () => base() + add(); };
wrap('viewFocus', () => `<div class="card"><h2>Ambience</h2><select data-lx="ambient" aria-label="Ambience">${Object.entries(AMB).map(([k,v]) => `<option value="${k}" ${(ap().ambient || 'off') === k ? 'selected' : ''}>${v}</option>`).join('')}</select><p class="small dim">Plays while your timer runs.</p></div>`);
wrap('viewProgress', () => { const lvl = levelFromXP(state.totalXP || 0); return `<div class="card"><h2>Trophy room</h2><div class="trophies">${RANK_LEVELS.map(r => { const got = lvl >= r.level; return `<button class="${got ? '' : 'locked'}" ${got ? `data-share="${r.rank}"` : 'disabled'}><img src="art/rank-${r.rank.toLowerCase()}.png" alt="Rank ${r.rank}"><span class="small">${got ? 'Share' : 'Level ' + r.level}</span></button>`; }).join('')}</div></div>`; });
{ const b = window.viewAppearanceSub; window.viewAppearanceSub = () => (h => h.replace(/<button[^>]*data-ap-reset/, m => `<h2>Heading typeface</h2><div style="display:flex;gap:8px">${[['premium','Premium'],['classic','Classic']].map(([k,l]) => `<button class="${(ap().headfont || 'premium') === k ? 'primary' : ''}" data-ap="headfont|${k}">${l}</button>`).join('')}</div>` + m))(b()); }
const head = () => R.dataset.head = ap().headfont || 'premium';
const base = render; render = (...a) => { const r = base(...a); head(); return r; };
document.addEventListener('click', e => { const t = e.target.closest('[data-share]'); if (t) shareCard(t.dataset.share).catch(() => showToast('Could not make the card')); });
document.addEventListener('change', e => { if (e.target.dataset.lx === 'ambient'){ ap().ambient = e.target.value; save(); } });
head(); render();
})();
