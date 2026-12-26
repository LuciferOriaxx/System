/* Safety copy, Customise tabs, weekly recap and accessibility */
(() => {
const R = document.documentElement, app = document.getElementById('app'), ap = () => state.appearance ||= {};
// ---- second copy of the save, in a separate store on this device
const db = () => new Promise((ok, no) => { const q = indexedDB.open('the-system-mirror', 1); q.onupgradeneeded = () => q.result.createObjectStore('s'); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); });
const idb = async (mode, fn) => { const d = await db(); return new Promise((ok, no) => { const t = d.transaction('s', mode), q = fn(t.objectStore('s')); t.oncomplete = () => ok(q.result); t.onerror = () => no(t.error); }); };
const mirror = () => { const raw = localStorage.getItem(KEY); if (raw && state.onboarded) idb('readwrite', s => s.put(raw, 'save')).catch(() => {}); };
async function offerRestore(){
  if (state.onboarded) return mirror();
  const raw = await idb('readonly', s => s.get('save')).catch(() => null); if (!raw) return;
  const el = document.createElement('div'); el.className = 'intro'; el.setAttribute('role','alertdialog');
  el.innerHTML = '<h2>Progress found</h2><p>The System kept a copy of your progress on this device.</p><button class="primary" data-r="yes">Restore my progress</button><button data-r="no">Start again</button>';
  el.onclick = async e => { const r = e.target.dataset.r; if (!r) return; if (r === 'yes'){ localStorage.setItem(KEY, raw); location.reload(); } else { await idb('readwrite', s => s.delete('save')).catch(() => {}); el.remove(); } };
  document.body.appendChild(el);
}
offerRestore();
document.addEventListener('visibilitychange', () => { if (document.hidden) mirror(); });
setInterval(mirror, 30000);
// ---- one Customise area
const TABS = [['appearance','Look'],['audio','Sound'],['celebrate','Celebrations']];
const tabs = cur => `<div role="tablist" style="display:flex;gap:8px;margin-bottom:12px">${TABS.map(([k,l]) => `<button role="tab" aria-selected="${k === cur}" class="${k === cur ? 'primary' : ''}" style="flex:1;padding-inline:6px" data-tabview="${k}">${l}</button>`).join('')}</div>`;
const baseMore = viewMore;
viewMore = () => {
  const h = baseMore(); if (!TABS.some(t => t[0] === moreView)) return h;
  const body = moreView === 'celebrate' ? `<button class="back-btn" data-more="menu">‹ Back</button><div class="card">${celebrationPicker()}</div>` : h;
  return body.replace(/(<\/button>)/, '$1' + tabs(moreView));
};
// ---- weekly recap
function recap(){
  const days = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - i); return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`; });
  const log = state.log.filter(e => days.includes(e.date));
  return [['XP earned', log.reduce((n,e) => n + (e.xp || 0), 0)],
    ['Focus minutes', (state.focusSessions || []).filter(s => days.includes(s.date)).reduce((n,s) => n + s.minutes, 0)],
    ['Habit check-ins', (state.habits || []).reduce((n,h) => n + days.filter(d => h.checks?.[d]).length, 0)],
    ['Active days', new Set(log.filter(e => e.xp > 0).map(e => e.date)).size], ['Day streak', state.streak || 0]];
}
const baseWeek = viewWeeklyReview;
viewWeeklyReview = () => `<div class="card"><h2>Your last 7 days</h2>${recap().map(([l,v]) => `<div class="row between" style="padding:6px 0"><span>${l}</span><b class="mono">${v}</b></div>`).join('')}<button class="primary" data-recap="1" style="width:100%;margin-top:8px">Share recap</button></div>` + baseWeek();
async function shareRecap(){
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1350; const x = c.getContext('2d');
  const g = x.createLinearGradient(0,0,0,1350); g.addColorStop(0,'#1d3270'); g.addColorStop(1,'#070b1a'); x.fillStyle = g; x.fillRect(0,0,1080,1350);
  x.strokeStyle = '#d9b45a'; x.lineWidth = 4; x.strokeRect(40,40,1000,1270);
  await document.fonts.load('600 80px SysCinzel'); const crest = new Image(); crest.src = 'splash-crest.png'; await crest.decode(); x.drawImage(crest,400,90,280,280);
  x.textAlign = 'center'; x.fillStyle = '#f3d98b'; x.font = '600 68px SysCinzel, serif'; x.fillText('WEEKLY RECAP',540,470);
  recap().forEach(([l,v], i) => { x.fillStyle = '#fff'; x.textAlign = 'left'; x.font = '42px sans-serif'; x.fillText(l,150,610 + i*130); x.textAlign = 'right'; x.font = '600 72px SysCinzel, serif'; x.fillStyle = '#f3d98b'; x.fillText(v,930,620 + i*130); });
  c.toBlob(async b => {
    const file = new File([b], 'weekly-recap.png', { type:'image/png' });
    try { if (navigator.canShare?.({ files:[file] })) return await navigator.share({ files:[file] }); } catch(e){ if (e.name === 'AbortError') return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = file.name; a.click();
  });
}
// ---- accessibility
const baseLook = viewAppearanceSub;
viewAppearanceSub = () => (h => h.replace(/<button[^>]*data-ap-reset/, m => `<h2>High contrast</h2><div style="display:flex;gap:8px">${[['off','Off'],['on','On']].map(([k,l]) => `<button class="${(ap().contrast || 'off') === k ? 'primary' : ''}" aria-pressed="${(ap().contrast || 'off') === k}" data-ap="contrast|${k}">${l}</button>`).join('')}</div>` + m))(baseLook());
function label(){
  R.dataset.contrast = ap().contrast || 'off';
  app.querySelectorAll('.pill-btn').forEach(e => { e.setAttribute('role','button'); e.tabIndex = 0; });
  document.querySelectorAll('button[data-tab]').forEach(b => b.dataset.tab === tab ? b.setAttribute('aria-current','page') : b.removeAttribute('aria-current'));
}
const base = render; render = (...a) => { const r = base(...a); label(); return r; };
document.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.pill-btn')){ e.preventDefault(); e.target.click(); }
  if (e.key === 'Escape') document.querySelector('.cl')?.remove();
});
document.addEventListener('click', e => {
  const t = e.target.closest('[data-tabview],[data-recap]'); if (!t) return;
  if (t.dataset.recap) return void shareRecap().catch(() => showToast('The recap could not be made. Try again.'));
  moreView = t.dataset.tabview; render();
});
render();
})();
