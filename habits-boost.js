/* Plans, progress and encouragement on the Status screen */
(() => {
const CUES = ['After I wake up','After breakfast','On my lunch break','As soon as I get home','After my evening meal','Before I go to bed'];
const IDS = ['I am someone who shows up','I am disciplined','I am getting stronger','I am always learning','I finish what I start'];
const KINDS = { focus:['Focus minutes',[60,120,240,480]], habits:['Habit check-ins',[5,10,20,35]], days:['Active days',[3,4,5,7]] };
const me = () => state.boost ||= { plans:[], identity:'', goal:'days', target:4, away:'' };
const opts = (list, cur, blank) => (blank ? `<option value="">${blank}</option>` : '') + list.map(v => { const [k,l] = Array.isArray(v) ? v : [v,v]; return `<option value="${esc(String(k))}" ${String(cur) === String(k) ? 'selected' : ''}>${esc(String(l))}</option>`; }).join('');
const bar = p => `<div class="bar"><i style="width:${Math.min(100, Math.round(p*100))}%"></i></div>`;
const activeDates = () => new Set(state.log.filter(e => e.xp > 0).map(e => e.date));
const iso = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
function week(back){
  const d = new Date(); d.setDate(d.getDate() - (d.getDay()+6)%7 - back*7);
  return Array.from({length:7}, (_, i) => { const x = new Date(d); x.setDate(d.getDate()+i); return iso(x); });
}
function score(kind, days){
  if (kind === 'focus') return (state.focusSessions || []).filter(s => days.includes(s.date)).reduce((n,s) => n + (s.minutes || 0), 0);
  if (kind === 'habits') return (state.habits || []).reduce((n,h) => n + days.filter(d => h.checks && h.checks[d]).length, 0);
  const a = activeDates(); return days.filter(d => a.has(d)).length;
}
function cards(){
  const b = me(), now = new Date(), t = today(), dates = [...activeDates()].sort();
  let html = '';
  const last = dates[dates.length-1], gap = last ? Math.round((new Date(t) - new Date(last))/864e5) : 0;
  if (gap >= 3 && b.away !== t) html += `<div class="card"><h2>Welcome back</h2><p>Good to see you. Your progress is still here, so start small today.</p><button class="primary" data-rt="easy">Do one short focus session</button> <button data-rt="dismiss">Not now</button></div>`;

  const xp = state.totalXP || 0, p = xpProgress(xp), next = RANK_LEVELS.find(r => r.level > p.level);
  if (!p.isMax) html += `<div class="card"><h2>Nearly there</h2><p><b>${p.xpForNext - p.xpIntoLevel} XP</b> to level ${p.level+1}</p>${bar(p.pct/100)}${next ? `<p class="small dim">${XP_CUMULATIVE[next.level] - xp} XP to ${next.rank} rank</p>` : ''}</div>`;

  const steps = [['Set up The System', true], ['Choose who you are becoming', !!b.identity], ['Make an if-then plan', b.plans.length > 0], ['Earn your first XP', dates.length > 0]];
  const done = steps.filter(s => s[1]).length;
  if (done < steps.length) html += `<div class="card"><h2>Getting started · ${done} of ${steps.length}</h2>${bar(done/steps.length)}${steps.map(s => `<p>${s[1] ? '✓' : '○'} ${s[0]}</p>`).join('')}</div>`;

  const fresh = now.getDate() === 1 ? 'A new month starts today. Clean slate.' : now.getDay() === 1 ? 'New week, fresh start.' : '';
  const month = dates.filter(d => d.startsWith(t.slice(0,7))).length, have = score(b.goal, week(0)), before = score(b.goal, week(1));
  html += `<div class="card"><h2>This week</h2>${fresh ? `<p><b>${fresh}</b></p>` : ''}
    <select data-rt="goal" aria-label="Weekly goal">${opts(Object.entries(KINDS).map(([k,v]) => [k,v[0]]), b.goal)}</select>
    <select data-rt="target" aria-label="Target">${opts(KINDS[b.goal][1], b.target)}</select>
    <p><b>${have}</b> of ${b.target}${have >= b.target ? ' · Goal reached' : ''}</p>${bar(have/b.target)}
    <p class="small dim">Last week: ${before} · Active days this month: ${month}</p></div>`;

  const habits = (state.habits || []).map(h => h.name);
  html += `<div class="card"><h2>If-then plans</h2>${b.plans.map((pl,i) => `<p>${esc(pl.cue)}, I will ${esc(pl.act)}. <button data-rt="del" data-i="${i}" aria-label="Remove plan">✕</button></p>`).join('')}
    <select id="rt-cue">${opts(CUES, '', 'When…')}<option value="custom">Write my own…</option></select>
    <input id="rt-own" placeholder="e.g. When I finish my shift" maxlength="60" style="display:none">
    <input id="rt-act" list="rt-habits" placeholder="I will… (e.g. read 10 pages)" maxlength="60"><datalist id="rt-habits">${opts(habits)}</datalist>
    <button class="primary" data-rt="add">Add plan</button></div>`;

  html += `<div class="card"><h2>Identity</h2><select data-rt="identity">${opts(IDS, b.identity, 'Choose one…')}</select>
    ${b.identity ? `<p><b>${esc(b.identity)}.</b></p><p class="small dim">Backed by ${dates.length} active day${dates.length === 1 ? '' : 's'}.</p>` : ''}</div>`;
  return html;
}
const base = viewStatus;
viewStatus = () => { const h = base(), c = cards(), m = h.match(/<h\d[^>]*>\s*Today\s*</i); return m ? h.slice(0, m.index) + c + h.slice(m.index) : h + c; };
document.addEventListener('change', e => {
  const el = e.target, k = el.dataset.rt, b = me();
  if (el.id === 'rt-cue'){ document.getElementById('rt-own').style.display = el.value === 'custom' ? '' : 'none'; return; }
  if (!k) return;
  b[k] = k === 'target' ? +el.value : el.value;
  if (k === 'goal') b.target = KINDS[el.value][1][1];
  save(); render();
});
document.addEventListener('click', e => {
  const el = e.target.closest('button[data-rt]'); if (!el) return;
  const b = me(), k = el.dataset.rt;
  if (k === 'easy'){ b.away = today(); save(); navTo('focus'); return; }
  if (k === 'dismiss') b.away = today();
  if (k === 'del') b.plans.splice(+el.dataset.i, 1);
  if (k === 'add'){
    const cueBox = document.getElementById('rt-cue'), cue = (cueBox.value === 'custom' ? document.getElementById('rt-own').value : cueBox.value).trim(), act = document.getElementById('rt-act').value.trim();
    if (!cue || !act){ showToast('Pick when, then say what you will do'); return; }
    b.plans.push({ cue, act });
  }
  save(); render();
});
render();
})();
