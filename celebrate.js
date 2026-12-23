/* Level ups, rank ups and awards, styled to the season */
(() => {
const R = document.documentElement, rnd = (a, b) => a + Math.random()*(b - a), TAU = Math.PI*2;
// name, main colour, second colour, backdrop, particle shape, motion
const S = {
  classic:  ['Aura', '#ffd36b', '#6fb6ff', '#0b1230', 'spark', 'burst'],
  christmas:['Christmas', '#fff1c1', '#7dffc8', '#06231f', 'snow', 'fall'],
  newyear:  ['New Year', '#ffd36b', '#ff7ab8', '#140c3a', 'spark', 'fire'],
  valentine:['Valentine’s', '#ff8fb8', '#ffd1e0', '#3a0a24', 'heart', 'rise'],
  stpatrick:['St Patrick’s', '#ffe27a', '#6dffa0', '#062616', 'spark', 'rise'],
  easter:   ['Easter', '#ffe6a0', '#ffc2dd', '#2b2350', 'petal', 'fall'],
  halloween:['Halloween', '#ff9a2f', '#c58bff', '#16061f', 'spark', 'rise'],
  autumn:   ['Autumn', '#ffbf3a', '#ff6a2a', '#2a0f0a', 'leaf', 'fall']
};
const choice = () => (state.appearance || {}).celebrate || 'auto';
const pick = () => { const c = choice(); return S[c] || S[R.dataset.season] || S.classic; };
const still = () => choice() === 'minimal' || (state.appearance || {}).motion === false || matchMedia('(prefers-reduced-motion: reduce)').matches;

const css = document.createElement('style');
css.textContent = `
.cl{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;background:radial-gradient(circle at 50% 45%,var(--bg2) 0%,rgba(0,0,0,.94) 75%);animation:clIn .35s ease both}
.cl canvas{position:absolute;inset:0;width:100%;height:100%}
.cl-card{position:relative;text-align:center;color:#fff;padding:24px;animation:clPop .7s cubic-bezier(.2,1.5,.4,1) both}
.cl-ring{width:210px;height:210px;margin:0 auto 22px;position:relative;display:grid;place-items:center}
.cl-ring::before{content:"";position:absolute;inset:0;border-radius:50%;background:conic-gradient(var(--a),transparent 30%,var(--b),transparent 75%,var(--a));-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 5px),#000 0);mask:radial-gradient(farthest-side,transparent calc(100% - 5px),#000 0);animation:clSpin 4s linear infinite}
.cl-ring b{font-size:78px;line-height:1;color:var(--a);text-shadow:0 0 30px var(--a)}
.cl-t{font-size:22px;letter-spacing:.4em;text-transform:uppercase;font-weight:700}
.cl-s{margin-top:8px;opacity:.75;font-size:14px}
.cl-ban{position:fixed;left:14px;right:14px;top:calc(env(safe-area-inset-top,0px) + 14px);z-index:9998;max-width:440px;margin:auto;display:flex;gap:12px;align-items:center;padding:14px 16px;border-radius:18px;color:#fff;background:linear-gradient(120deg,var(--bg2),#0b0b14);border:1px solid var(--a);box-shadow:0 10px 36px rgba(0,0,0,.5),0 0 22px -6px var(--a);overflow:hidden;animation:clDrop .55s cubic-bezier(.2,1.3,.4,1) both}
.cl-ban::after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent 35%,rgba(255,255,255,.16) 50%,transparent 65%);transform:translateX(-100%);animation:clShine 1s .5s ease forwards}
.cl-ban i{font-style:normal;font-size:22px;color:var(--a)} .cl-ban span{flex:1;font-size:14px;line-height:1.35} .cl-ban b{color:var(--a)}
.levelup-toast{border-radius:16px!important;backdrop-filter:blur(12px);box-shadow:0 10px 30px rgba(0,0,0,.45)}
@keyframes clIn{from{opacity:0}} @keyframes clPop{from{opacity:0;transform:scale(.6)}} @keyframes clSpin{to{transform:rotate(1turn)}}
@keyframes clDrop{from{opacity:0;transform:translateY(-130%)}} @keyframes clShine{to{transform:translateX(100%)}}
.cl.min,.cl.min *,.cl-ban.min,.cl-ban.min::after{animation:none!important}`;
document.head.appendChild(css);
const paint = (el, s) => { el.style.setProperty('--a', s[1]); el.style.setProperty('--b', s[2]); el.style.setProperty('--bg2', s[3]); };

function particles(cv, s){
  const x = cv.getContext('2d'), w = cv.width = innerWidth, h = cv.height = innerHeight, [, a, b, , shape, move] = s;
  let ps = [], last = performance.now(), next = 0;
  const add = (px, py, vx, vy) => ps.push({ x:px, y:py, vx, vy, r:rnd(3,8), c:Math.random() < .5 ? a : b, p:rnd(0,TAU), life:rnd(1.6,3) });
  const burst = (px, py, n) => { for (let i = 0; i < n; i++){ const d = rnd(0,TAU), v = rnd(40,330); add(px, py, Math.cos(d)*v, Math.sin(d)*v); } };
  burst(w/2, h*.4, 90);
  (function tick(now){
    if (!cv.isConnected) return;
    const dt = Math.max(0, Math.min(.05, (now - last)/1000)); last = now; x.clearRect(0,0,w,h);
    if ((next -= dt) < 0){
      if (move === 'fire'){ next = .45; burst(rnd(w*.15,w*.85), rnd(h*.12,h*.7), 45); }
      else if (move === 'burst') next = 9;
      else { next = .05; add(rnd(0,w), move === 'fall' ? -12 : h + 12, rnd(-25,25), (move === 'fall' ? 1 : -1)*rnd(70,170)); } }
    ps = ps.filter(p => (p.life -= dt) > 0);
    ps.forEach(p => {
      if (move === 'fire' || move === 'burst' || Math.abs(p.vx) > 40){ p.vx *= .97; p.vy = p.vy*.97 + 90*dt; }
      p.x += p.vx*dt; p.y += p.vy*dt;
      x.save(); x.translate(p.x,p.y); x.rotate(Math.sin(now/400 + p.p)); x.globalAlpha = Math.min(1, p.life); x.fillStyle = x.shadowColor = p.c; x.shadowBlur = 10; x.beginPath(); const r = p.r;
      if (shape === 'heart'){ x.moveTo(0,r); x.bezierCurveTo(-r*2,-r*.2,-r*.7,-r*1.6,0,-r*.5); x.bezierCurveTo(r*.7,-r*1.6,r*2,-r*.2,0,r); }
      else if (shape === 'leaf' || shape === 'petal') x.ellipse(0,0,r*.6,r*1.3,0,0,TAU);
      else x.arc(0,0,r*(shape === 'snow' ? .55 : .35),0,TAU);
      x.fill(); x.restore(); });
    requestAnimationFrame(tick);
  })(last);
}

const queue = []; let open = false;
function big(title, main, sub){ queue.push([title, main, sub]); if (!open) show(); }
function show(){
  const item = queue.shift(); if (!item){ open = false; return; }
  open = true;
  const s = pick(), el = document.createElement('div'), born = Date.now();
  el.className = 'cl' + (still() ? ' min' : ''); paint(el, s); el.setAttribute('role','alert');
  el.innerHTML = `<canvas></canvas><div class="cl-card"><div class="cl-ring"><b>${esc(String(item[1]))}</b></div><div class="cl-t">${item[0]}</div><div class="cl-s">${esc(item[2])}</div><div class="cl-s">Tap to continue</div></div>`;
  document.body.appendChild(el);
  if (!still()) particles(el.firstChild, s);
  const close = () => { if (!el.isConnected) return; el.remove(); show(); };
  el.onclick = () => { if (Date.now() - born > 500) close(); };
  setTimeout(close, 5000);
}
function banner(icon, html, ms){
  document.querySelectorAll('.cl-ban').forEach(e => e.remove());
  const el = document.createElement('div');
  el.className = 'cl-ban' + (still() ? ' min' : ''); paint(el, pick()); el.setAttribute('role','status');
  el.innerHTML = `<i>${icon}</i><span>${html}</span>`;
  el.onclick = () => el.remove(); document.body.appendChild(el); setTimeout(() => el.remove(), ms);
}
showLevelUp = level => big('Level up', level, 'Rank ' + rankOf(level));
showRankUp = (rank, level) => big('Rank up', rank, 'Level ' + level);
showMilestoneCelebration = (text, xp) => banner('✦', `${esc(text)} <b>+${xp} XP</b>`, 3200);
showGoalToast = (skill, goals) => { if (goals && goals.length) banner('◎', `<b>Goal achieved</b><br>${esc(skill)}: ${goals.map(esc).join(' · ')}`, 4500); };
document.addEventListener('click', e => {
  const t = e.target.closest('[data-cele]'); if (!t) return;
  const k = t.dataset.cele;
  if (k === 'level') showLevelUp(12); else if (k === 'rank') showRankUp('B', 30); else showMilestoneCelebration('Achievement: Preview', 10);
});
window.celebrationPicker = () => {
  const btn = (v, label) => `<button class="${choice() === v ? 'primary' : ''}" data-ap="celebrate|${v}">${label}</button>`;
  return `<h2>Celebrations</h2><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${btn('auto','Match theme')}${btn('minimal','Minimal')}${Object.entries(S).map(([k,s]) => btn(k,s[0])).join('')}</div>
  <p class="small dim">Preview</p><div style="display:flex;gap:8px"><button data-cele="level">Level up</button><button data-cele="rank">Rank up</button><button data-cele="award">Award</button></div>`;
};
})();
