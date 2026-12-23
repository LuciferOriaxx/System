/* Cinematic seasonal layer: one canvas, depth, light and motion */
(() => {
const R = document.documentElement, rnd = (a, b) => a + Math.random() * (b - a), TAU = Math.PI * 2;
// sky (3 stops), glow, ridges far→near, particle colours, kind, orb [x, y, radius]
const S = {
  christmas: { sky:['#030a1a','#0b2340','#24506a'], glow:'#7dffc8', land:['#24485f','#12293c','#07131f'], col:['#fff','#dcefff'], kind:'snow', n:150, orb:[.78,.14,22], aurora:1, trees:1, lights:1 },
  newyear:   { sky:['#04041a','#141040','#3a1f55'], glow:'#ffd36b', land:['#1b1645','#100d30','#07061a'], col:['#f5c542','#ff7ab8','#6fd6ff','#b79cff'], kind:'fire', n:40, lights:1, city:1 },
  halloween: { sky:['#0b0414','#2a0e38','#6b2a2a'], glow:'#ff8a1f', land:['#2c1233','#190a22','#08030c'], col:['#ffb04a','#c58bff'], kind:'mote', n:45, orb:[.72,.18,46], fog:1, trees:1 },
  autumn:    { sky:['#1a0d12','#5a2418','#c9682a'], glow:'#ffc267', land:['#6e2e17','#40190f','#1a0a07'], col:['#ff8a2a','#d9480f','#ffbf3a','#a8340c'], kind:'leaf', n:34, orb:[.3,.3,34], rays:1, fog:1, trees:1 },
  valentine: { sky:['#1c0716','#571436','#b83b6c'], glow:'#ff8fb8', land:['#78204c','#4a1232','#1e0614'], col:['#ff5c95','#ffb3cf','#e0245e'], kind:'heart', n:30, orb:[.5,.22,26], fog:1 },
  stpatrick: { sky:['#03130d','#0c3b25','#3d8050'], glow:'#ffe27a', land:['#1f603a','#103d25','#051a0f'], col:['#ffe27a','#8dffac'], kind:'mote', n:60, rays:1, fog:1, orb:[.8,.2,24] },
  easter:    { sky:['#2b2350','#7a5a8c','#e8a48c'], glow:'#fff0b0', land:['#6b8a78','#44685a','#1f3a30'], col:['#ffc2dd','#fff','#ffe6a0'], kind:'petal', n:40, orb:[.7,.24,32], rays:1 }
};
let c, x, key, T, w, h, raf = 0, last = 0, t = 0, parts = [], stars = [], ridges = [], rockets = [], sparks = [], next = .5, glowDot = {}, season;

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
  stars = Array.from({length:90}, () => ({ x:rnd(0,w), y:rnd(0,h*.55), r:rnd(.3,1.4), p:rnd(0,TAU) }));
  ridges = [.68,.76,.86].map((base, i) => {
    const pts = [], step = T.city ? 22 + i*8 : 14;
    for (let px = 0; px <= w + step; px += step) pts.push([px, h*base + (T.city ? -rnd(0,90 - i*20) : Math.sin(px*.011 + i*2.4)*24 + Math.sin(px*.027 + i)*9)]);
    const trees = T.trees && i ? pts.filter(() => Math.random() < .5).map(([a,b]) => [a, b, rnd(16,30)*i]) : [];
    const lamps = T.lights ? pts.filter(() => Math.random() < (T.city ? .9 : .3)).map(([a,b]) => [a + rnd(3,12), b + rnd(8,45), rnd(0,TAU)]) : [];
    return { pts, trees, lamps };
  });
  parts = T.kind === 'fire' ? [] : Array.from({length:T.n}, (_, i) => { const z = Math.pow(Math.random(), 1.6);
    return { x:rnd(0,w), y:rnd(0,h), z, p:rnd(0,TAU), col:T.col[i % T.col.length] }; });
  rockets = []; sparks = [];
}

function land(r, i){
  const col = T.land[i];
  x.fillStyle = col; x.beginPath(); x.moveTo(0,h);
  r.pts.forEach(([a,b], j) => { if (T.city){ x.lineTo(a,b); x.lineTo((r.pts[j+1]||[w])[0], b); } else x.lineTo(a,b); });
  x.lineTo(w,h); x.fill();
  r.trees.forEach(([a,b,s]) => {
    if (season === 'christmas') for (let k = 0; k < 3; k++){ const y = b - s*.55*k; x.beginPath(); x.moveTo(a, y - s); x.lineTo(a - s*(.5 - k*.1), y + 4); x.lineTo(a + s*(.5 - k*.1), y + 4); x.fill(); }
    else { x.fillRect(a-1.5, b - s, 3, s + 4); x.strokeStyle = col; x.lineWidth = 1.5;
      if (season === 'halloween') [-1,1,-1].forEach((m,k) => { x.beginPath(); x.moveTo(a, b - s*(.4 + k*.25)); x.quadraticCurveTo(a + m*s*.3, b - s*(.5 + k*.25), a + m*s*.45, b - s*(.8 + k*.25)); x.stroke(); });
      else { x.beginPath(); x.ellipse(a, b - s, s*.45, s*.6, 0, 0, TAU); x.fill(); } }
  });
  r.lamps.forEach(([a,b,p]) => { const f = .65 + .35*Math.sin(t*1.7 + p); glow(a, b, 8, '#ffcf6b', f*.55); x.fillStyle = '#ffe9a8'; x.fillRect(a-1, b-1.5, 2, 3); });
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

// foreground set pieces: glossy, shaded and always moving
function orbit(px,py,r,lit,dark){ const g = x.createRadialGradient(px-r*.35,py-r*.35,r*.1,px,py,r); g.addColorStop(0,lit); g.addColorStop(1,dark); x.fillStyle = g; x.beginPath(); x.arc(px,py,r,0,TAU); x.fill(); x.fillStyle = 'rgba(255,255,255,.55)'; x.beginPath(); x.ellipse(px-r*.35,py-r*.42,r*.22,r*.13,-.6,0,TAU); x.fill(); }
function box(px,py,a,b,col){ x.fillStyle = col; x.fillRect(px,py,a,b); const g = x.createLinearGradient(px,0,px+a,0); g.addColorStop(0,'rgba(255,255,255,.25)'); g.addColorStop(1,'rgba(0,0,0,.35)'); x.fillStyle = g; x.fillRect(px,py,a,b); }
function pumpkin(px,py,r){ glow(px,py,r*2.4,'#ff8a1f',.35 + .12*Math.sin(t*4+px)); [-.6,.6,-.3,.3,0].forEach(o => { const g = x.createRadialGradient(px+o*r-r*.2,py-r*.4,1,px+o*r,py,r); g.addColorStop(0,'#ffb347'); g.addColorStop(1,'#a53b05'); x.fillStyle = g; x.beginPath(); x.ellipse(px+o*r,py,r*.45,r*.8,0,0,TAU); x.fill(); }); box(px-2,py-r*1.05,4,r*.3,'#4a6b1f');
  x.fillStyle = '#fff2a0'; [[-.4,-.15],[.4,-.15]].forEach(([a,b]) => { x.beginPath(); x.moveTo(px+a*r,py+(b-.22)*r); x.lineTo(px+(a-.2)*r,py+b*r); x.lineTo(px+(a+.2)*r,py+b*r); x.fill(); }); x.beginPath(); x.moveTo(px-r*.55,py+r*.2); x.quadraticCurveTo(px,py+r*.75,px+r*.55,py+r*.2); x.quadraticCurveTo(px,py+r*.4,px-r*.55,py+r*.2); x.fill(); }
function hero(){
  const b = h - 78, L = w*.17, R2 = w*.84;
  if (season === 'christmas'){
    box(L-7,b-22,14,24,'#5a3418');
    [[0,62,70],[38,50,62],[72,38,54]].forEach(([u,s,hh]) => { const y = b-18-u, g = x.createLinearGradient(L-s,0,L+s,0); g.addColorStop(0,'#2f9a63'); g.addColorStop(1,'#0b4230'); x.fillStyle = g; x.beginPath(); x.moveTo(L,y-hh); x.quadraticCurveTo(L+s*.3,y-hh*.3,L+s,y); x.quadraticCurveTo(L,y+14,L-s,y); x.quadraticCurveTo(L-s*.3,y-hh*.3,L,y-hh); x.fill(); });
    [[-34,-30],[22,-26],[-8,-58],[24,-70],[-20,-88],[8,-108],[40,-22],[-2,-38]].forEach(([a,d],i) => { const col = [['#ff9a9a','#b3121f'],['#ffe9a0','#c98a00'],['#a9dcff','#1560b0']][i%3]; glow(L+a,b+d,13,col[0],.3+.3*Math.sin(t*3+i*1.7)); orbit(L+a,b+d,5.5,...col); });
    glow(L,b-160,30,'#ffe27a',.7+.3*Math.sin(t*2)); x.fillStyle = '#ffe98a'; x.beginPath(); for (let i=0;i<10;i++){ const a = i*TAU/10 - Math.PI/2, r = i%2 ? 5 : 12; x.lineTo(L+Math.cos(a)*r, b-160+Math.sin(a)*r); } x.fill();
    [[R2-34,30,26,'#c4243a'],[R2,44,38,'#1f7a5a'],[R2+22,26,22,'#2a5fb8']].forEach(([px,a,hh,col]) => { box(px-a/2,b-hh,a,hh,col); box(px-3,b-hh,6,hh,'#ffd45c'); box(px-a/2-2,b-hh,a+4,6,col); orbit(px-5,b-hh-3,5,'#fff0a8','#c98a00'); orbit(px+5,b-hh-3,5,'#fff0a8','#c98a00'); });
  } else if (season === 'halloween'){
    pumpkin(L,b-24,30); pumpkin(L+46,b-14,17); pumpkin(R2,b-20,25);
    x.fillStyle = '#0a0410'; for (let i=0;i<5;i++){ const px = (t*(30+i*9)+i*137)%(w+80)-40, py = h*(.14+i*.07)+Math.sin(t*2+i)*14, f = Math.sin(t*11+i)*7; x.beginPath(); x.moveTo(px,py); x.quadraticCurveTo(px-9,py-9-f,px-22,py-f); x.quadraticCurveTo(px-10,py,px,py+6); x.quadraticCurveTo(px+10,py,px+22,py-f); x.quadraticCurveTo(px+9,py-9-f,px,py); x.fill(); }
  } else if (season === 'valentine' || season === 'newyear'){
    const cols = season === 'valentine' ? [['#ffb0c8','#c4124f'],['#ff9a9a','#a80f2c'],['#ffd6ea','#e0569a']] : [['#fff0a8','#b57b00'],['#e2d4ff','#5b35c4'],['#bdeaff','#1666a8']];
    [[L-22,120],[L+14,170],[L+40,105],[R2-20,150],[R2+18,100]].forEach(([px,up],i) => { const py = b-up+Math.sin(t*1.3+i)*8, sx = px+Math.sin(t*.8+i)*6; x.strokeStyle = 'rgba(255,255,255,.45)'; x.lineWidth = 1; x.beginPath(); x.moveTo(sx,py+20); x.quadraticCurveTo(sx+10,py+60,px,b); x.stroke();
      if (season === 'valentine'){ x.save(); x.translate(sx,py); const g = x.createRadialGradient(-8,-10,2,0,0,28); g.addColorStop(0,cols[i%3][0]); g.addColorStop(1,cols[i%3][1]); x.fillStyle = g; shape('heart',22); x.restore(); } else orbit(sx,py,20,...cols[i%3]); });
  } else if (season === 'stpatrick'){
    x.lineWidth = 9; x.globalAlpha = .5 + .12*Math.sin(t); ['#ff5f5f','#ff9f43','#ffe45c','#5ee07a','#4cc3ff','#9a7bff'].forEach((col,i) => { x.strokeStyle = col; x.beginPath(); x.arc(w*.5,b,w*.46-i*9,Math.PI,TAU); x.stroke(); }); x.globalAlpha = 1;
    glow(R2,b-40,46,'#ffe27a',.6); x.fillStyle = '#15151c'; x.beginPath(); x.ellipse(R2,b-20,30,24,0,0,TAU); x.fill(); box(R2-34,b-44,68,8,'#24242e'); for (let i=0;i<9;i++) orbit(R2-24+i*6,b-46-(i%3)*5,7,'#fff3a0','#c48a00');
  } else if (season === 'easter'){
    [[L-24,22,'#ffd0e4','#d9548f'],[L+10,30,'#cdeaff','#3f86c9'],[L+44,19,'#fff0b0','#d99a1e'],[R2,26,'#dcccff','#7a55c4'],[R2+32,17,'#c8f5d4','#3a9e62']].forEach(([px,r,a,d],i) => { x.save(); x.translate(px,b); x.rotate(Math.sin(t*2+i*2)*.08); x.scale(1,1.3); orbit(0,-r,r,a,d); x.strokeStyle = 'rgba(255,255,255,.8)'; x.lineWidth = 3; x.beginPath(); for (let k=-r*.9;k<=r*.9;k+=r*.3) x.lineTo(k,-r+(Math.round(k/(r*.3))%2 ? -5 : 5)); x.stroke(); x.restore(); });
  } else if (season === 'autumn'){
    box(L-42,b-130,16,132,'#4a2410');
    [[-55,-140,38],[-20,-165,44],[18,-140,34],[-34,-122,32],[2,-118,26]].forEach(([a,d,r],i) => orbit(L+a+Math.sin(t+i)*3,b+d,r,['#ffc65c','#ff8a4a','#e8632a'][i%3],'#7a240a'));
    pumpkin(R2,b-20,25); pumpkin(R2-38,b-12,15);
  }
}
function frame(dt){
  t += dt;
  const im = artFor(season);
  if (im) painting(im); else {
  const sky = x.createLinearGradient(0,0,0,h*.85); T.sky.forEach((col,i) => sky.addColorStop(i/2, col));
  x.fillStyle = sky; x.fillRect(0,0,w,h);
  stars.forEach(s => { x.globalAlpha = .25 + .5*Math.abs(Math.sin(t*.8 + s.p)); x.fillStyle = '#fff'; x.fillRect(s.x, s.y, s.r, s.r); }); x.globalAlpha = 1;
  if (T.aurora){ x.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 3; k++) for (let px = 0; px < w; px += 9) glow(px, h*(.2 + k*.05) + Math.sin(px*.012 + t*.25 + k*2)*40, 26 + 16*Math.sin(px*.03 - t*.4 + k), ['#2cffb0','#3ab8ff','#8b6bff'][k], .045);
    x.globalCompositeOperation = 'source-over'; }
  if (T.orb){ const [ox,oy,or] = T.orb; glow(w*ox, h*oy, or*5, T.glow, .35 + .05*Math.sin(t)); x.fillStyle = '#fff3d6'; x.beginPath(); x.arc(w*ox, h*oy, or, 0, TAU); x.fill(); }
  if (T.rays && T.orb){ x.save(); x.translate(w*T.orb[0], h*T.orb[1]); x.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 6; i++){ const a = .4 + i*.45 + Math.sin(t*.15 + i)*.12; x.fillStyle = T.glow; x.globalAlpha = .035; x.beginPath(); x.moveTo(0,0);
      x.lineTo(Math.cos(a)*h, Math.sin(a)*h); x.lineTo(Math.cos(a+.14)*h, Math.sin(a+.14)*h); x.fill(); } x.restore(); }
  }
  if (T.kind === 'fire') fireworks(dt);
  if (!im) ridges.forEach((r,i) => { land(r,i); if (T.fog && i < 2) for (let k = 0; k < 4; k++) glow((k*w/3 + t*(8 + i*7)) % (w + 300) - 150, h*(.74 + i*.09), 130, T.glow, .09); });
  if (!im) hero();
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
    const saved = { c, x, T, w, h, t, parts, stars, ridges, rockets, sparks, next, season };
    el.dataset.done = 1; season = el.dataset.thumb; T = S[season]; T = { ...T, n: Math.ceil(T.n / 3) };
    c = { clientWidth:344, clientHeight:200 }; x = el.getContext('2d'); t = 2; next = 0;
    build(); x.setTransform(.5,0,0,.5,0,0);
    for (let i = 0; i < (T.kind === 'fire' ? 18 : 1); i++) frame(.07);
    ({ c, x, T, w, h, t, parts, stars, ridges, rockets, sparks, next, season } = saved);
  });
}
let queued = 0; const later = () => queued ||= requestAnimationFrame(() => { queued = 0; thumbs(); sync(); });
new MutationObserver(later).observe(R, { subtree:true, childList:true, attributes:true, attributeFilter:['data-season','data-fx','class'] });
addEventListener('resize', () => { if (c){ key = null; later(); } });
later();
})();
