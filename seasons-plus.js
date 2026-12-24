/* Cinematic seasonal layer: one canvas, depth, light and motion */
(() => {
const R = document.documentElement, rnd = (a, b) => a + Math.random() * (b - a), TAU = Math.PI * 2;
// sky (shown while the painting loads), glow, particle colours, kind
const S = {
  christmas: { sky:['#030a1a','#0b2340','#24506a'], glow:'#7dffc8', col:['#fff','#dcefff'], kind:'snow', n:150 },
  newyear:   { sky:['#04041a','#141040','#3a1f55'], glow:'#ffd36b', col:['#f5c542','#ff7ab8','#6fd6ff','#b79cff'], kind:'fire', n:40 },
  halloween: { sky:['#0b0414','#2a0e38','#6b2a2a'], glow:'#ff8a1f', col:['#ffb04a','#c58bff'], kind:'mote', n:45 },
  autumn:    { sky:['#1a0d12','#5a2418','#c9682a'], glow:'#ffc267', col:['#ff8a2a','#d9480f','#ffbf3a','#a8340c'], kind:'leaf', n:34 },
  valentine: { sky:['#1c0716','#571436','#b83b6c'], glow:'#ff8fb8', col:['#ff5c95','#ffb3cf','#e0245e'], kind:'heart', n:30 },
  stpatrick: { sky:['#03130d','#0c3b25','#3d8050'], glow:'#ffe27a', col:['#ffe27a','#8dffac'], kind:'mote', n:60 },
  easter:    { sky:['#2b2350','#7a5a8c','#e8a48c'], glow:'#fff0b0', col:['#ffc2dd','#fff','#ffe6a0'], kind:'petal', n:40 }
};
let c, x, key, T, w, h, raf = 0, last = 0, t = 0, parts = [], rockets = [], sparks = [], next = .5, glowDot = {}, season;

const css = document.createElement('style');
css.textContent = `#sp-canvas{position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none}
.start-screen #sp-canvas{position:absolute;z-index:1}
html[data-season] .start-screen .start-inner{text-shadow:0 1px 3px #000,0 0 14px #000}
html[data-season] .start-screen .start-inner button{text-shadow:none}`;
document.head.appendChild(css);

const dot = col => glowDot[col] ||= (() => { const s = document.createElement('canvas'); s.width = s.height = 64; const g = s.getContext('2d'), r = g.createRadialGradient(32,32,0,32,32,32);
  r.addColorStop(0, col); r.addColorStop(.25, col); r.addColorStop(1, 'transparent'); g.fillStyle = r; g.fillRect(0,0,64,64); return s; })();
const glow = (px, py, r, col, a) => { x.globalAlpha = a; x.drawImage(dot(col), px - r, py - r, r*2, r*2); x.globalAlpha = 1; };

function build(){
  const d = Math.min(devicePixelRatio || 1, 2); w = c.clientWidth || innerWidth; h = c.clientHeight || innerHeight;
  if (c.tagName){ c.width = w*d; c.height = h*d; x.setTransform(d,0,0,d,0,0); }
  parts = T.kind === 'fire' ? [] : Array.from({length:T.n}, (_, i) => { const z = Math.pow(Math.random(), 1.6);
    return { x:rnd(0,w), y:rnd(0,h), z, p:rnd(0,TAU), col:T.col[i % T.col.length] }; });
  rockets = []; sparks = [];
}

function shape(k, s){
  x.beginPath();
  if (k === 'heart'){ x.moveTo(0,s*.8); x.bezierCurveTo(-s*1.6,-s*.2,-s*.6,-s*1.3,0,-s*.4); x.bezierCurveTo(s*.6,-s*1.3,s*1.6,-s*.2,0,s*.8); }
  else if (k === 'leaf'){ x.moveTo(0,-s); x.quadraticCurveTo(s,-s*.2,0,s); x.quadraticCurveTo(-s,-s*.2,0,-s); }
  else x.ellipse(0,0,s*.55,s,0,0,TAU);
  x.fill();
  if (k === 'leaf'){ x.strokeStyle = 'rgba(60,20,5,.55)'; x.lineWidth = .8; x.beginPath(); x.moveTo(0,-s*.8); x.lineTo(0,s*1.35); x.stroke(); }
}

function fireworks(dt){
  if ((next -= dt) < 0){ next = rnd(.5,1.5); rockets.push({ x:rnd(w*.1,w*.9), y:h*.7, top:rnd(h*.1,h*.4), col:T.col[Math.floor(rnd(0,4))] }); }
  x.globalCompositeOperation = 'lighter';
  rockets = rockets.filter(r => { r.y -= 320*dt; glow(r.x, r.y, 5, r.col, 1); if (r.y > r.top) return true;
    for (let i = 0; i < 70; i++){ const a = rnd(0,TAU), v = Math.sqrt(Math.random())*150; sparks.push({ x:r.x, y:r.y, vx:Math.cos(a)*v, vy:Math.sin(a)*v, life:1, col:r.col }); }
    return false; });
  sparks = sparks.filter(p => { p.life -= dt*.6; p.vx *= .98; p.vy = p.vy*.98 + 45*dt; p.x += p.vx*dt; p.y += p.vy*dt;
    if (p.life > 0) glow(p.x, p.y, 1.5 + p.life*3, p.col, p.life); return p.life > 0; });
  x.globalCompositeOperation = 'source-over';
}

function frame(dt){
  t += dt;
  const im = artFor(season);
  if (im) painting(im); else { const sky = x.createLinearGradient(0,0,0,h); T.sky.forEach((col,i) => sky.addColorStop(i/2, col)); x.fillStyle = sky; x.fillRect(0,0,w,h); }
  if (T.kind === 'fire') fireworks(dt);
  parts.forEach((p,n) => {
    if (im && n % 2) return;
    const s = 2 + p.z*9, up = T.kind === 'heart' || T.kind === 'mote';
    p.y += (up ? -1 : 1)*(12 + p.z*55)*dt; p.x += (Math.sin(t*.7 + p.p)*(8 + p.z*20) + Math.sin(t*.13)*14)*dt;
    if (p.y > h + 20) p.y = -20; if (p.y < -20) p.y = h + 20; p.x = (p.x + w) % w;
    if (T.kind === 'snow') glow(p.x, p.y, s*.7, p.col, p.z > .85 ? .45 : .9);
    else if (T.kind === 'mote') glow(p.x, p.y, s, p.col, .3 + .6*Math.abs(Math.sin(t + p.p)));
    else { x.save(); x.translate(p.x,p.y); x.rotate(Math.sin(t + p.p)*.9); x.scale(.25 + .75*Math.abs(Math.cos(t*1.3 + p.p)), 1); x.globalAlpha = .45 + p.z*.55; x.fillStyle = p.col; shape(T.kind, s); x.restore(); }
  });
  // soften behind text so the app stays readable
  const veil = x.createLinearGradient(0,0,0,h);
  if (im){ x.fillStyle = 'rgba(6,6,16,.18)'; x.fillRect(0,0,w,h); } veil.addColorStop(0,'rgba(0,0,0,.1)'); veil.addColorStop(.5,'rgba(0,0,0,.14)'); veil.addColorStop(1,'rgba(0,0,0,.2)');
  x.fillStyle = veil; x.fillRect(0,0,w,h);
}

const still = () => R.dataset.fx === 'static' || !!document.querySelector('.reduce-motion') || matchMedia('(prefers-reduced-motion: reduce)').matches;
function loop(now){ raf = requestAnimationFrame(loop); if (now - last < 32) return; const dt = Math.min(.05, (now - last)/1000); last = now; frame(dt * (R.dataset.fx === 'gentle' ? .5 : 1)); }
function sync(){
  const k = R.dataset.season, host = document.querySelector('.start-screen.seasonal') || document.body;
  if (!S[k]){ cancelAnimationFrame(raf); c?.remove(); c = key = null; return; }
  const mode = k + still() + R.dataset.fx;
  if (c && c.parentNode === host && mode === key) return;
  cancelAnimationFrame(raf);
  if (!c){ c = document.createElement('canvas'); c.id = 'sp-canvas'; c.setAttribute('aria-hidden','true'); x = c.getContext('2d'); }
  host.prepend(c); season = k; T = S[k]; build(); frame(0); key = mode;
  if (!still()) raf = requestAnimationFrame(loop);
}
// painted artwork: art/<season>.jpg takes over from the drawn scene when present
const art = {};
const LIGHTS = {
  christmas:[[.52,.81,.09],[.6,.82,.09],[.72,.82,.09],[.19,.7,.08],[.35,.59,.05],[.49,.59,.05],[.85,.59,.05],[.13,.47,.04]],
  halloween:[[.16,.86,.16],[.53,.82,.18],[.86,.8,.14],[.12,.69,.09],[.89,.65,.08],[.7,.655,.05],[.34,.42,.04],[.61,.42,.04],[.33,.5,.04]],
  valentine:[[.085,.37,.14],[.095,.49,.04],[.19,.52,.03],[.84,.51,.03]],
  autumn:[[.57,.56,.08],[.4,.12,.28]],
  newyear:[[.12,.86,.07],[.52,.86,.04],[.65,.92,.04],[.82,.96,.04],[.36,.74,.04],[.93,.76,.04]]
};
function artFor(k){
  if (k in art) return art[k];
  art[k] = null; const im = new Image();
  im.onload = () => { art[k] = im; key = null; document.querySelectorAll('canvas[data-thumb="'+k+'"]').forEach(e => delete e.dataset.done); later(); };
  im.src = 'art/' + k + '.jpg'; return null;
}
function painting(im){
  const z = Math.max(w/im.width, h/im.height) * (1.07 + .03*Math.sin(t*.09)), iw = im.width*z, ih = im.height*z;
  x.drawImage(im, (w-iw)/2 + Math.sin(t*.06)*w*.015, (h-ih)/2, iw, ih);
  x.globalCompositeOperation = 'lighter';
  const left = (w-iw)/2 + Math.sin(t*.06)*w*.015, top = (h-ih)/2;
  (LIGHTS[season] || []).forEach(([px,py,s],i) => glow(left + px*iw, top + py*ih, s*iw*(1 + .06*Math.sin(t*3.1 + i*2)), '#ff9d3c', .2 + .07*Math.sin(t*5 + i*1.9) + .05*Math.sin(t*11 + i)));
  if (season === 'christmas') for (let i = 0; i < 6; i++) glow(left + (.25 + i*.11 + .03*Math.sin(t*.3 + i))*iw, top + (.15 + .025*Math.sin(t*.5 + i*2))*ih, iw*.13, '#2cffb0', .045 + .035*Math.sin(t*.7 + i));
  for (let i = 0; i < 9; i++) glow((i*97 + t*(5 + i)) % (w+80) - 40, h*(.35 + (i%5)*.13) + Math.sin(t*.4 + i)*20, 18 + i%4*9, T.glow, .08 + .05*Math.sin(t + i*2));
  x.globalCompositeOperation = 'source-over';
}
// still previews for the theme picker, drawn by the same scene code
function thumbs(){
  document.querySelectorAll('canvas[data-thumb]:not([data-done])').forEach(el => {
    const saved = { c, x, T, w, h, t, parts, rockets, sparks, next, season };
    el.dataset.done = 1; season = el.dataset.thumb; T = S[season]; T = { ...T, n: Math.ceil(T.n / 3) };
    c = { clientWidth:344, clientHeight:200 }; x = el.getContext('2d'); t = 2; next = 0;
    build(); x.setTransform(.5,0,0,.5,0,0);
    for (let i = 0; i < (T.kind === 'fire' ? 18 : 1); i++) frame(.07);
    ({ c, x, T, w, h, t, parts, rockets, sparks, next, season } = saved);
  });
}
let queued = 0; const later = () => queued ||= requestAnimationFrame(() => { queued = 0; thumbs(); sync(); });
new MutationObserver(later).observe(R, { subtree:true, childList:true, attributes:true, attributeFilter:['data-season','data-fx','class'] });
addEventListener('resize', () => { if (c){ key = null; later(); } });
later();
})();
