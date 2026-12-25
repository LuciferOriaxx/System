/* One matching icon set */
(() => {
const P = {
  status:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z', quests:'M5 21V4h12l-2 4 2 4H5', focus:'M12 3a9 9 0 100 18 9 9 0 000-18zM12 8v4l3 2',
  habits:'M20 11a8 8 0 00-14-4M4 4v4h4M4 13a8 8 0 0014 4M20 20v-4h-4', reflect:'M4 19.5V5a2 2 0 012-2h14v15H6a2 2 0 100 4h14', more:'M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4',
  skills:'M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z', stats:'M5 20v-7M12 20V4M19 20v-10', log:'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',
  review:'M4 6h16v15H4zM4 10h16M8 3v5M16 3v5', progress:'M3 17l6-6 4 4 8-8M15 7h6v6'
};
window.icon = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
document.querySelectorAll('button[data-tab]').forEach(b => b.insertAdjacentHTML('afterbegin', icon(b.dataset.tab)));
})();
