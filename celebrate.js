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
.cl{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;background:radial-gradient(circle at 50% 45%,var(--bg2) 0%,#000 80%);animation:clIn .35s ease both}
.cl canvas{position:absolute;inset:0;width:100%;height:100%}
.cl-card{position:relative;text-align:center;color:#fff;padding:24px;animation:clPop .7s cubic-bezier(.2,1.5,.4,1) both}
.cl-em{width:180px;height:180px;object-fit:contain;filter:drop-shadow(0 0 24px var(--a))}
.cl-ring.has-art::before{display:none}
.cl-ring{width:210px;height:210px;margin:0 auto 22px;position:relative;display:grid;place-items:center}
.cl-ring::before{content:"";position:absolute;inset:0;border-radius:50%;background:conic-gradient(var(--a),transparent 30%,var(--b),transparent 75%,var(--a));-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 5px),#000 0);mask:radial-gradient(farthest-side,transparent calc(100% - 5px),#000 0);animation:clSpin 4s linear infinite}
.cl-ring b{font-size:78px;line-height:1;color:var(--a);text-shadow:0 0 30px var(--a)}
.cl-ring em{position:absolute;top:-34px;font-style:normal;font-size:54px;color:#ffd45c;text-shadow:0 0 24px #ffd45c}
.t2 .cl-ring,.t3 .cl-ring{filter:drop-shadow(0 0 14px var(--a))}
.t4 .cl-ring,.t5 .cl-ring{filter:drop-shadow(0 0 28px var(--a));transform:scale(1.12)}
.t3 .cl-card,.t4 .cl-card,.t5 .cl-card{animation:clSlam .8s cubic-bezier(.2,1.3,.4,1) both,clShake .5s .3s}
.t5 .cl-ring b,.t5 .cl-t{background:linear-gradient(90deg,#ffd45c,#ff5fa2,#5fd8ff,#ffd45c);background-size:300%;-webkit-background-clip:text;background-clip:text;color:transparent;text-shadow:none;animation:clHue 2s linear infinite}
@keyframes clSlam{from{opacity:0;transform:scale(3.2)}} @keyframes clShake{20%{translate:-9px 4px}40%{translate:8px -5px}60%{translate:-5px -3px}80%{translate:4px 3px}} @keyframes clHue{to{background-position:300%}}
.cl.min .cl-ring b,.cl.min .cl-t{animation:none}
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

// tier 0 is a level up; D to S ranks get bigger each step
const TIERS = { D:1, C:2, B:3, A:4, S:5 };
function particles(cv, s, tier){
  const x = cv.getContext('2d'), w = cv.width = innerWidth, h = cv.height = innerHeight, [, a, b, , shape] = s;
  const cx = w/2, cy = h*.4, cols = tier > 3 ? [a,b,'#fff','#ffd45c','#ff5fa2','#5fd8ff'] : [a,b,'#fff'];
  let ps = [], rings = [], t = 0, last = performance.now(), wave = 0;
  const times = [.25,.8,1.25,1.75,2.2,2.6,3].slice(0, [1,1,2,3,5,7][tier]);
  const boom = (px, py, n, power) => { rings.push({ x:px, y:py, t:0 }); for (let i = 0; i < n; i++){ const d = rnd(0,TAU), v = rnd(.15,1)*power;
    ps.push({ x:px, y:py, vx:Math.cos(d)*v, vy:Math.sin(d)*v - 80, r:rnd(3,7+tier), c:cols[i % cols.length], p:rnd(0,TAU), life:rnd(1.2,2.6), k:i % 3 }); } };
  (function tick(now){
    if (!cv.isConnected) return;
    const dt = Math.max(0, Math.min(.05, (now - last)/1000)); last = now; t += dt; x.clearRect(0,0,w,h);
    if (wave < times.length && t >= times[wave]){ const main = !wave; boom(main ? cx : rnd(w*.15,w*.85), main ? cy : rnd(h*.12,h*.65), main ? 50 + tier*35 : 50, 330 + tier*70); wave++; }
    x.globalCompositeOperation = 'lighter';
    if (tier > 1 && t > .25){ x.save(); x.translate(cx,cy); x.rotate(t*.35); const n = 6 + tier*3;
      for (let i = 0; i < n; i++){ x.rotate(TAU/n); x.fillStyle = tier === 5 ? `hsl(${(i*360/n + t*60)%360} 100% 65%)` : a; x.globalAlpha = .04 + tier*.012; x.beginPath(); x.moveTo(0,0); x.lineTo(-26,-h); x.lineTo(26,-h); x.fill(); } x.restore(); }
    rings = rings.filter(r => (r.t += dt) < .7);
    rings.forEach(r => { x.globalAlpha = 1 - r.t/.7; x.strokeStyle = a; x.lineWidth = (3 + tier*2)*(1 - r.t/.7); x.beginPath(); x.arc(r.x,r.y,r.t*(280 + tier*90),0,TAU); x.stroke(); });
    if (t > .25 && t < .45){ x.globalAlpha = (.45 - t)*(1 + tier*.5); x.fillStyle = '#fff'; x.fillRect(0,0,w,h); }
    x.globalCompositeOperation = 'source-over';
    ps = ps.filter(p => (p.life -= dt) > 0);
    ps.forEach(p => { p.vx *= .955; p.vy = p.vy*.955 + 260*dt*.9; p.x += p.vx*dt; p.y += p.vy*dt; const r = p.r;
      x.save(); x.translate(p.x,p.y); x.rotate(t*4 + p.p); x.globalAlpha = Math.min(1,p.life); x.fillStyle = p.c; x.beginPath();
      if (p.k === 0) x.rect(-r*.5,-r,r,r*2*Math.abs(Math.cos(t*7 + p.p)));
      else if (shape === 'heart'){ x.moveTo(0,r); x.bezierCurveTo(-r*2,-r*.2,-r*.7,-r*1.6,0,-r*.5); x.bezierCurveTo(r*.7,-r*1.6,r*2,-r*.2,0,r); }
      else if (p.k === 1){ for (let i = 0; i < 8; i++){ const q = i*TAU/8, m = i%2 ? r*.3 : r*1.3; x.lineTo(Math.cos(q)*m, Math.sin(q)*m); } }
      else if (shape === 'leaf' || shape === 'petal') x.ellipse(0,0,r*.6,r*1.3,0,0,TAU);
      else x.arc(0,0,r*.6,0,TAU);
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
  const tier = item[0] === 'Rank up' ? TIERS[item[1]] || 1 : 0;
  el.className = 'cl t' + tier + (still() ? ' min' : ''); paint(el, s); el.setAttribute('role','alert');
  el.innerHTML = `<canvas></canvas><div class="cl-card"><div class="cl-ring">${tier > 3 ? '<em>♛</em>' : ''}<b>${esc(String(item[1]))}</b></div><div class="cl-t">${item[0]}</div><div class="cl-s">${esc(item[2])}</div><div class="cl-s">Tap to continue your path</div></div>`;
  document.body.appendChild(el);
  if (tier){ const im = new Image(); im.alt = item[1] + ' rank'; im.className = 'cl-em'; im.onload = () => { const r = el.querySelector('.cl-ring'); r.classList.add('has-art'); r.replaceChildren(im); }; im.src = 'art/rank-' + String(item[1]).toLowerCase() + '.png'; }
  if (!still()) particles(el.firstChild, s, tier);
  const close = () => { if (!el.isConnected) return; el.remove(); show(); };
  el.onclick = () => { if (Date.now() - born > 500) close(); };
  setTimeout(close, 4500 + tier*600);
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
showGoalToast = (skill, goals) => { if (goals && goals.length) banner('◎', `<b>Goal complete</b><br>${esc(skill)}: ${goals.map(esc).join(' · ')}`, 4500); };
document.addEventListener('click', e => {
  const t = e.target.closest('[data-cele]'); if (!t) return;
  const k = t.dataset.cele;
  if (k === 'level') showLevelUp(12); else if ('DCBAS'.includes(k)) showRankUp(k, TIERS[k]*10); else showMilestoneCelebration('Achievement: Preview', 10);
});
window.celebrationPicker = () => {
  const btn = (v, label) => `<button class="${choice() === v ? 'primary' : ''}" data-ap="celebrate|${v}">${label}</button>`;
  return `<h2>Celebrations</h2><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${btn('auto','Match theme')}${btn('minimal','Minimal')}${Object.entries(S).map(([k,s]) => btn(k,s[0])).join('')}</div>
  <p class="small dim">Preview</p><div style="display:flex;flex-wrap:wrap;gap:8px"><button data-cele="level">Level up</button>${[...'DCBAS'].map(r => `<button data-cele="${r}">Rank ${r}</button>`).join('')}<button data-cele="award">Award</button></div>`;
};
})();
