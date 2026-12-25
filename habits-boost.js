/* Plans, progress and encouragement, each on the tab it belongs to */
(() => {
const CUES = ['After I wake up','After breakfast','On my lunch break','As soon as I get home','After my evening meal','Before I go to bed'];
const IDS = ['I am someone who shows up','I am disciplined','I am getting stronger','I am always learning','I finish what I start'];
const KINDS = { focus:['Focus minutes',[60,120,240,480]], habits:['Habit check-ins',[5,10,20,35]], days:['Active days',[3,4,5,7]] };
const me = () => state.boost ||= { cues:{}, goalSet:false, identity:'', goal:'days', target:4, away:'' };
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
const wrap = (name, fn) => { const base = window[name]; window[name] = (...args) => fn(base(...args)); };
// Status: only the welcome back message, and rank distance under the level bar
function welcome(){
  const b = me(), t = today(), last = [...activeDates()].sort().pop();
  return last && b.away !== t && (new Date(t) - new Date(last))/864e5 >= 3 ? `<div class="card"><h2>Welcome back</h2><p>Good to see you. Your progress is still here, so start small today.</p><button class="primary" data-rt="easy">Do one short focus session</button> <button data-rt="dismiss">Not now</button></div>` : '';
}
window.rankLine = () => { const xp = state.totalXP || 0, next = RANK_LEVELS.find(r => r.level > levelFromXP(xp)); return next ? `<div class="small dim" style="margin-top:6px">${XP_CUMULATIVE[next.level] - xp} XP to ${next.rank} rank</div>` : ''; };
wrap('viewStatus', h => h.replace('</h1>', '</h1>' + welcome()));
// Quests: getting started. Tap a step to see how to do it and jump there
wrap('viewQuests', h => {
  const b = me(), steps = [
    ['Set up The System', true],
    ['Choose who you are becoming', !!b.identity, 'identity', 'Open Progress and pick the line under Identity that sounds like the person you want to be.'],
    ['Set a weekly goal', !!b.goalSet, 'goal', 'Open Week, choose what to count and a target, then tap Keep this goal.'],
    ['Earn your first XP', activeDates().size > 0, 'xp', 'Open Habits, add a habit if you have none, then tap Check in.']];
  const done = steps.filter(s => s[1]).length;
  if (done === steps.length) return h;
  return h + `<div class="card"><h2>Getting started · ${done} of ${steps.length}</h2>${bar(done/steps.length)}${steps.map(([name, ok, go, how]) => ok
    ? `<p>✓ ${name}</p>`
    : `<details style="margin:12px 0"><summary style="cursor:pointer;padding:6px 0">○ ${name}</summary><p class="small">${how}</p><button class="primary" data-rt="go" data-i="${go}">Take me there</button></details>`).join('')}</div>`;
});
// Habits: the if-then plan sits on each habit card
const writing = new Set();
window.planFor = h => {
  const cue = (me().cues ||= {})[h.id] || '', own = writing.has(h.id), list = cue && !CUES.includes(cue) ? [...CUES, cue] : CUES;
  return `<div style="margin:10px 0"><div class="small dim">If-then plan</div>
    <select data-cue="${h.id}" aria-label="When will you do this?">${opts(list, own ? '' : cue, 'When will you do this?')}<option value="custom" ${own ? 'selected' : ''}>Write my own…</option></select>
    ${own ? `<input id="own-${h.id}" placeholder="e.g. When I finish my shift" maxlength="60"><button data-rt="own" data-i="${h.id}">Save</button>` : cue ? `<p class="small">${esc(cue)}, I will do this.</p>` : ''}</div>`;
};
// Week: fresh start and weekly goal
wrap('viewWeeklyReview', h => {
  const b = me(), now = new Date(), t = today();
  const fresh = now.getDate() === 1 ? 'A new month starts today. Clean slate.' : now.getDay() === 1 ? 'New week, fresh start.' : '';
  const month = [...activeDates()].filter(d => d.startsWith(t.slice(0,7))).length, have = score(b.goal, week(0)), before = score(b.goal, week(1));
  return `<div class="card"><h2>Your weekly goal</h2>${fresh ? `<p><b>${fresh}</b></p>` : ''}
    <select data-rt="goal" aria-label="Weekly goal">${opts(Object.entries(KINDS).map(([k,v]) => [k,v[0]]), b.goal)}</select>
    <select data-rt="target" aria-label="Target">${opts(KINDS[b.goal][1], b.target)}</select>
    <p><b>${have}</b> of ${b.target}${have >= b.target ? ' · Goal reached' : ''}</p>${bar(have/b.target)}
    <p class="small dim">Last week: ${before} · Active days this month: ${month}</p>
    ${b.goalSet ? '' : '<button data-rt="keep">Keep this goal</button>'}</div>` + h;
});
// Progress: identity
wrap('viewProgress', h => {
  const b = me(), n = activeDates().size;
  return `<div class="card"><h2>Identity</h2><select data-rt="identity">${opts(IDS, b.identity, 'Choose one…')}</select>
    ${b.identity ? `<p><b>${esc(b.identity)}.</b></p><p class="small dim">Backed by ${n} active day${n === 1 ? '' : 's'}.</p>` : ''}</div>` + h;
});
document.addEventListener('change', e => {
  const el = e.target, k = el.dataset.rt, b = me();
  const id = el.dataset.cue;
  if (id){
    if (el.value === 'custom') writing.add(id); else { writing.delete(id); (b.cues ||= {})[id] = el.value; save(); }
    render(); return;
  }
  if (!k) return;
  b[k] = k === 'target' ? +el.value : el.value;
  if (k === 'goal') b.target = KINDS[el.value][1][1];
  if (k === 'goal' || k === 'target') b.goalSet = true;
  save(); render();
});
document.addEventListener('click', e => {
  const el = e.target.closest('button[data-rt]'); if (!el) return;
  const b = me(), k = el.dataset.rt;
  if (k === 'go'){
    const to = el.dataset.i;
    if (to === 'xp') navTo('habits');
    else { tab = 'status'; statusSub = to === 'goal' ? 'review' : 'progress'; render(); }
    window.scrollTo(0, 0); return;
  }
  if (k === 'easy'){ b.away = today(); save(); navTo('focus'); return; }
  if (k === 'dismiss') b.away = today();
  if (k === 'keep') b.goalSet = true;
  if (k === 'own'){
    const id = el.dataset.i, v = document.getElementById('own-' + id).value.trim();
    if (!v){ showToast('Type when you will do it'); return; }
    (b.cues ||= {})[id] = v; writing.delete(id);
  }
  save(); render();
});
render();
})();
