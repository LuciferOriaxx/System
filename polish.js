/* Screen transitions, touch feedback and a short welcome */
(() => {
const app = document.getElementById('app'); let shown = '';
const base = render;
render = (...a) => {
  const r = base(...a), now = tab + '|' + statusSub + '|' + moreView;
  if (now !== shown && state.appearance?.motion !== false){ app.classList.remove('enter'); void app.offsetWidth; app.classList.add('enter'); setTimeout(() => app.classList.remove('enter'), 1200); }
  shown = now; return r;
};
// phones that support it give a light tick (iPhone Safari does not)
document.addEventListener('click', e => { if (e.target.closest('button,.pill-btn,input[type=checkbox]')) navigator.vibrate?.(8); }, true);
let seen = false; try { seen = localStorage.getItem('the-system-intro'); } catch(e){}
if (seen || state.onboarded) return;
const pages = [['status','Level up your real life','Every quest, habit and focus session earns XP.'],
  ['habits','Small steps, every day','Plan when you will do each habit. One missed day in seven is protected.'],
  ['quests','Earn your rank','Climb from E to S and unlock a badge at every step.']];
let i = 0; const el = document.createElement('div'); el.className = 'intro'; el.setAttribute('role','dialog');
const draw = () => { const [ic, title, text] = pages[i]; el.innerHTML = `${window.icon(ic)}<h2>${title}</h2><p>${text}</p><button class="primary">${i < 2 ? 'Next' : 'Begin'}</button>`; };
el.onclick = e => { if (!e.target.closest('button')) return; if (++i < pages.length) return draw(); el.remove(); try { localStorage.setItem('the-system-intro','1'); } catch(e){} };
draw(); document.body.appendChild(el);
})();
