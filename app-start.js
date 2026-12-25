
/* keep the focus timer through reloads and the phone closing the app */
(() => {
  const K = 'the-system-timer', F = ['mode', 'duration', 'remaining', 'running', 'startedAt', 'skillId'];
  const keep = () => { try { localStorage.setItem(K, JSON.stringify(Object.fromEntries(F.map(f => [f, focusTimer[f]])))); } catch(e){} };
  const wrap = fn => function(...a){ const r = fn.apply(this, a); keep(); return r; };
  let saved = null; try { saved = JSON.parse(localStorage.getItem(K)); } catch(e){}
  startTimer = wrap(startTimer); pauseTimer = wrap(pauseTimer); resetTimer = wrap(resetTimer);
  setFocusMode = wrap(setFocusMode); completeFocusSession = wrap(completeFocusSession);
  if (saved && saved.duration > 0){
    Object.assign(focusTimer, saved, { running:false, intervalId:null });
    if (saved.running){
      focusTimer.remaining = Math.max(0, saved.duration - Math.floor((Date.now() - saved.startedAt) / 1000));
      startTimer(); tickTimer();
    } else render();
  } else render();
})();
