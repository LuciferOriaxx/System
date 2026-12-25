
/* ═══ CONSTANTS ═══ */
const APP_VERSION = '1.0.0', SUPPORT_EMAIL = '';
const SNAP_KEY = 'the-system-snapshots', LOCK_KEY = 'the-system-lock';
const SOFT_FOCUS = 3, COMMIT_DAYS = 30, HABIT_TARGET = 66;
const RANK_TABLE = [[50,'S'],[40,'A'],[30,'B'],[20,'C'],[10,'D'],[1,'E']];
const RANK_LEVELS = [{ rank:'D', level:10 },{ rank:'C', level:20 },{ rank:'B', level:30 },{ rank:'A', level:40 },{ rank:'S', level:50 }];
const rankOf = lvl => RANK_TABLE.find(([m]) => lvl >= m)[1];
const skillXpForLevel = L => 10 * L;
const STREAK_TITLES = [
  { days: 7, title: 'Initiate' },{ days: 30, title: 'Dedicated' },
  { days: 90, title: 'Habit Maker' },{ days: 180, title: 'Disciplined' },{ days: 365, title: 'Year One' }
];
const REFLECT_PROMPTS = [
  'What did you do today that your future self will thank you for?',
  'What would make tomorrow 1% better?','Where did you feel most alive today?',
  'What did you avoid today, and why?','Who did you help today, and who helped you?',
  'What did you learn that you didn\u2019t know yesterday?','What felt heavy today? What made it lighter?',
  'What are you grateful for right now?','What is one small thing you can let go of?',
  'What did you say yes to? What did you say no to?','Where did you spend energy that didn\u2019t matter?',
  'What is one thing you\u2019re proud of this week?'
];
const MOODS = [
  { v:1, emoji:'\u{1F61E}', lbl:'Low' },{ v:2, emoji:'\u{1F615}', lbl:'Meh' },
  { v:3, emoji:'\u{1F610}', lbl:'OK' },{ v:4, emoji:'\u{1F642}', lbl:'Good' },{ v:5, emoji:'\u{1F929}', lbl:'Great' }
];
const HABIT_LIBRARY = [
  { name:'Read 10 pages', icon:'\u{1F4D6}', skill:'reading' },
  { name:'20-minute workout', icon:'\u{1F4AA}', skill:'fitness' },
  { name:'10 new words', icon:'\u{1F5E3}\uFE0F', skill:'language' },
  { name:'30 min deep work', icon:'\u{1F9E0}', skill:'mind' },
  { name:'Write 200 words', icon:'\u270D\uFE0F', skill:'writing' },
  { name:'Meditate 10 min', icon:'\u{1F9D8}', skill:'mind' },
  { name:'Stretch 5 min', icon:'\u{1F938}', skill:null },
  { name:'No doom-scrolling before noon', icon:'\u{1F4F5}', skill:null },
  { name:'Practice instrument 15 min', icon:'\u{1F3B8}', skill:'instrument' },
  { name:'Journal 5 min', icon:'\u{1F4DD}', skill:'mind' },
  { name:'Drink 2L water', icon:'\u{1F4A7}', skill:null },
  { name:'Sleep by 11pm', icon:'\u{1F634}', skill:null }
];

/* ═══ TITLE DESCRIPTIONS ═══ */
const TITLE_DESCRIPTIONS = {
  'Initiate': { desc: 'Seven days. Most people quit before this. You did not.', earned: 'Reached a 7-day streak' },
  'Dedicated': { desc: 'A full month of showing up. You are no longer a tourist.', earned: 'Reached a 30-day streak' },
  'Habit Maker': { desc: 'Ninety days in. The habit is part of who you are now.', earned: 'Reached a 90-day streak' },
  'Disciplined': { desc: 'Half a year of discipline. Few make it this far.', earned: 'Reached a 180-day streak' },
  'Year One': { desc: 'A full year. You know yourself better than most ever will.', earned: 'Reached a 365-day streak' }
};
const RANK_FLAVOUR = {
  D: 'You have begun. This is where most never even start.',
  C: 'Beyond the basics. The skill is real now.',
  B: 'Skilled. You can hold your own with anyone.',
  A: 'Advanced. Almost no one gets here.',
  S: 'Mastery. There is nothing further to give.'
};
const RANK_LEVELS_FOR_TITLES = { D: 10, C: 20, B: 30, A: 40, S: 50 };
const SUBTYPE_TITLE_NAMES = {
  language: 'a language', coding: 'coding', business: 'business',
  reading: 'reading', writing: 'writing', engineering: 'engineering',
  instrument: 'an instrument', art: 'art', mind: 'mind & focus',
  publicspeaking: 'public speaking', cooking: 'cooking', custom: 'a custom skill'
};
function lookupTitle(title){
  if (TITLE_DESCRIPTIONS[title]){
    return { ...TITLE_DESCRIPTIONS[title], category: 'streak' };
  }
  for (const [subtype, ranks] of Object.entries(SKILL_TITLES)){
    for (const [rank, name] of Object.entries(ranks)){
      if (name === title){
        const displayName = SUBTYPE_TITLE_NAMES[subtype] || subtype;
        return {
          desc: RANK_FLAVOUR[rank] + ` Awarded for reaching Rank ${rank} in ${displayName}.`,
          earned: `Reached Rank ${rank} in ${displayName} (Level ${RANK_LEVELS_FOR_TITLES[rank]}+)`,
          category: 'skill'
        };
      }
    }
  }
  for (const [detail, ranks] of Object.entries(FITNESS_TITLES)){
    for (const [rank, name] of Object.entries(ranks)){
      if (name === title){
        const displayName = detail === 'default' ? 'fitness' : detail;
        return {
          desc: RANK_FLAVOUR[rank] + ` Awarded for reaching Rank ${rank} in ${displayName}.`,
          earned: `Reached Rank ${rank} in ${displayName} (Level ${RANK_LEVELS_FOR_TITLES[rank]}+)`,
          category: 'fitness'
        };
      }
    }
  }
  return { desc: 'A title earned through achievement.', earned: 'Achievement unlocked.', category: 'unknown' };
}

/* ═══ THEMES ═══ */
const THEMES = {
  default: { name:'Midnight', desc:'The classic blue',
    bg:'#0a0e14', panel:'#111823', line:'#1d2836', btn:'#16202e', input:'#0a0e14',
    txt:'#c8d4e4', dim:'#738399',
    accent:'#4da6ff', gold:'#ffc857', danger:'#ff5c5c', ok:'#3ddc97', violet:'#a06eff' },
  sakura: { name:'Sakura', desc:'Soft pink',
    bg:'#1a0f14', panel:'#241620', line:'#3a2330', btn:'#2e1c28', input:'#1a0f14',
    txt:'#e8d8e0', dim:'#9b7f8a',
    accent:'#ff8ab8', gold:'#ffd166', danger:'#ff5c5c', ok:'#7ce8b0', violet:'#c59cf5' },
  forest: { name:'Forest', desc:'Earthy green',
    bg:'#0d1410', panel:'#152019', line:'#233730', btn:'#1c2a22', input:'#0d1410',
    txt:'#c8d8ce', dim:'#758c81',
    accent:'#5ec98f', gold:'#ffc857', danger:'#ff5c5c', ok:'#7ee8a7', violet:'#a06eff' },
  ocean: { name:'Ocean', desc:'Deep sea blue',
    bg:'#081018', panel:'#0f1a25', line:'#1c2e3d', btn:'#152433', input:'#081018',
    txt:'#c8d8e8', dim:'#718597',
    accent:'#5ec8ff', gold:'#ffc857', danger:'#ff5c5c', ok:'#5ee8c8', violet:'#a06eff' },
  sunset: { name:'Sunset', desc:'Warm amber',
    bg:'#1a0f0a', panel:'#251813', line:'#3a2620', btn:'#2e1e18', input:'#1a0f0a',
    txt:'#e8d8cc', dim:'#9b8577',
    accent:'#ff8f5e', gold:'#ffd166', danger:'#ff5c5c', ok:'#7ce8b0', violet:'#c59cf5' },
  neon: { name:'Neon', desc:'High contrast',
    bg:'#0a0a0f', panel:'#101018', line:'#1e1e2e', btn:'#161622', input:'#0a0a0f',
    txt:'#f0e8ff', dim:'#8278a0',
    accent:'#ff4dff', gold:'#ffe44d', danger:'#ff3355', ok:'#33ff99', violet:'#bf80ff' }
};
function applyThemeRaw(themeKey){
  const t = THEMES[themeKey] || THEMES.default;
  const root = document.documentElement.style;
  root.setProperty('--bg', t.bg);
  root.setProperty('--panel', t.panel);
  root.setProperty('--line', t.line);
  root.setProperty('--btn', t.btn);
  root.setProperty('--input', t.input);
  root.setProperty('--txt', t.txt);
  root.setProperty('--dim', t.dim);
  root.setProperty('--accent', t.accent);
  root.setProperty('--gold', t.gold);
  root.setProperty('--danger', t.danger);
  root.setProperty('--ok', t.ok);
  root.setProperty('--violet', t.violet);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', t.bg);
  if (typeof applyAppearance === 'function' && typeof state !== 'undefined') applyAppearance();
}


/* ═══ SEASONAL THEMES ═══ */
const SEASON_DEFS = {
  christmas: { name:'Christmas', desc:'Northern lights, pines and falling snow', dates:'Dec 1\u201328', win:[[12,1,12,28]], particle:'snow',
    sky:['#06121f','#18394d'], pal:{ bg:'#0a1913', panel:'#11261c', line:'#24432f', btn:'#173226', input:'#0a1913', txt:'#f3ecd9', dim:'#9db8a5', accent:'#ff5a5f', gold:'#ffd166', danger:'#ff8a65', ok:'#5be08a', violet:'#c8a2ff' } },
  newyear: { name:'New Year', desc:'Fireworks over the city', dates:'Dec 29 \u2013 Jan 3', win:[[12,29,1,3]], particle:'confetti',
    sky:['#05061a','#1b1f55'], pal:{ bg:'#090a1a', panel:'#12142b', line:'#25284d', btn:'#191c3a', input:'#090a1a', txt:'#f1efff', dim:'#8f93c4', accent:'#f5c542', gold:'#ffe08a', danger:'#ff6b81', ok:'#5ef2b0', violet:'#b79cff' } },
  valentine: { name:'Valentine\u2019s', desc:'Dusk sky and floating hearts', dates:'Feb 7\u201314', win:[[2,7,2,14]], particle:'hearts',
    sky:['#1d0a18','#5a1f45'], pal:{ bg:'#1b0b14', panel:'#2a1220', line:'#47203a', btn:'#34172a', input:'#1b0b14', txt:'#ffe8f0', dim:'#c898ad', accent:'#ff6fa5', gold:'#ffcf8b', danger:'#ff5c7a', ok:'#8be8b4', violet:'#d6a2ff' } },
  stpatrick: { name:'St Patrick\u2019s', desc:'Green hills and golden light', dates:'Mar 10\u201317', win:[[3,10,3,17]], particle:'clover',
    sky:['#06150d','#144c2b'], pal:{ bg:'#07140c', panel:'#0d2013', line:'#1c3d27', btn:'#12291a', input:'#07140c', txt:'#e8f6e8', dim:'#84ac8e', accent:'#3fd86b', gold:'#ffd23f', danger:'#ff6b6b', ok:'#7ef0a1', violet:'#b08cff' } },
  easter: { name:'Easter', desc:'Soft dawn and drifting petals', dates:'The week of Easter', win:[], particle:'petal',
    sky:['#1b1630','#4b3f7c'], pal:{ bg:'#16121f', panel:'#211b31', line:'#372f50', btn:'#2b2540', input:'#16121f', txt:'#f5f0fd', dim:'#aaa2c6', accent:'#ff9fcf', gold:'#ffe28a', danger:'#ff8aa0', ok:'#9ff0c4', violet:'#c5b3ff' } },
  halloween: { name:'Halloween', desc:'Full moon, bare trees and fog', dates:'Oct 18 \u2013 Nov 1', win:[[10,18,11,1]], particle:'ember',
    sky:['#080410','#2c1243'], pal:{ bg:'#0d0710', panel:'#1a0f1f', line:'#351d3d', btn:'#251429', input:'#0d0710', txt:'#f4e8da', dim:'#a891b1', accent:'#ff8a1f', gold:'#ffc14d', danger:'#ff4d4d', ok:'#8be04a', violet:'#b46bff' } },
  autumn: { name:'Autumn', desc:'Low sun and falling leaves', dates:'Sep 22 \u2013 Oct 17, Nov 2\u201330', win:[[9,22,10,17],[11,2,11,30]], particle:'leaf',
    sky:['#140a06','#5b2b13'], pal:{ bg:'#160d08', panel:'#22140d', line:'#3e2619', btn:'#2d1b12', input:'#160d08', txt:'#f5e5d3', dim:'#b39679', accent:'#ff9a3c', gold:'#ffd166', danger:'#ff6b57', ok:'#a8d86a', violet:'#d49cff' } }
};
Object.keys(SEASON_DEFS).forEach(k => { const s = SEASON_DEFS[k]; THEMES[k] = Object.assign({ name:s.name, desc:s.desc, season:true }, s.pal); });

function easterDate(y){
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(y, month - 1, day);
}
function activeSeason(dateStr){
  const ds = dateStr || today();
  const y = +ds.slice(0, 4), m = +ds.slice(5, 7), d = +ds.slice(8, 10);
  const here = m * 100 + d;
  const ed = easterDate(y), es = new Date(y, ed.getMonth(), ed.getDate() - 7), ee = new Date(y, ed.getMonth(), ed.getDate() + 1);
  const cur = new Date(y, m - 1, d);
  if (cur >= es && cur <= ee) return { key:'easter', year:y };
  const keys = Object.keys(SEASON_DEFS);
  for (const k of keys){
    for (const w of SEASON_DEFS[k].win){
      const a = w[0] * 100 + w[1], b = w[2] * 100 + w[3];
      if (a <= b){ if (here >= a && here <= b) return { key:k, year:y }; }
      else if (here >= a) return { key:k, year:y };
      else if (here <= b) return { key:k, year:y - 1 };
    }
  }
  return null;
}
function effectiveThemeKey(){
  const pinned = state.theme || 'default';
  if (((state.appearance || {}).seasonal) === false) return pinned;
  if (THEMES[pinned] && THEMES[pinned].season) return pinned;
  const s = activeSeason();
  if (!s) return pinned;
  if ((state.seasonOpt || {})[s.key + '-' + s.year]) return pinned;
  return s.key;
}

/* --- season rendering (artwork lives in seasons-plus.js) --- */
function deviceReducesMotion(){ try { return !!matchMedia('(prefers-reduced-motion: reduce)').matches; } catch(e){ return false; } }
function fxLevel(){
  const a = (typeof state !== 'undefined' && state && state.appearance) || {};
  if (a.motion === false) return 'static';
  if (['full', 'gentle', 'static'].includes(a.seasonfx)) return a.seasonfx;
  return deviceReducesMotion() ? 'static' : 'full';
}
function renderDeco(){
  const key = effectiveThemeKey(), root = document.documentElement;
  if (!SEASON_DEFS[key]){ root.removeAttribute('data-season'); root.removeAttribute('data-fx'); return; }
  const lvl = fxLevel();
  root.setAttribute('data-season', key); root.setAttribute('data-fx', lvl);
  if (lvl === 'static' && deviceReducesMotion() && !((state.appearance || {}).seasonfx)){
    state.seasonSeen = state.seasonSeen || {};
    if (!state.seasonSeen.fxNotice){ state.seasonSeen.fxNotice = true; window.__seasonNote2 = 'Your device has Reduce Motion on, so the effects are paused. Appearance, then Seasonal effects, then Full plays them.'; if (!document.getElementById('start-screen')) setTimeout(announceSeason, 1200); }
  }
}
function seasonThumb(key){ return `<canvas class="theme-thumb" data-thumb="${key}" width="172" height="100" aria-hidden="true"></canvas>`; }

let _curThemeKey = null;
function applyTheme(themeKey){
  const isState = (typeof state !== 'undefined' && state && themeKey === state.theme);
  const k = isState ? effectiveThemeKey() : themeKey;
  applyThemeRaw(k);
  try { renderDeco(); } catch(e){ console.error(e); }
  _curThemeKey = k;
  if (isState && k !== themeKey && SEASON_DEFS[k]){
    const s = activeSeason(); const id = k + '-' + (s ? s.year : '');
    state.seasonSeen = state.seasonSeen || {};
    if (!state.seasonSeen[id]){
      state.seasonSeen[id] = true;
      window.__seasonNote = SEASON_DEFS[k].name + ' theme is on for the season. You can change or turn it off in Appearance.';
      if (!document.getElementById('start-screen')) setTimeout(announceSeason, 900);
    }
  }
}
function announceSeason(){
  let delay = 0;
  if (window.__seasonNote){ const m = window.__seasonNote; window.__seasonNote = null; showToast(m, 'var(--accent)'); delay = 3400; }
  if (window.__seasonNote2){ const m2 = window.__seasonNote2; window.__seasonNote2 = null; setTimeout(() => showToast(m2, 'var(--accent)'), delay); }
}
function checkSeasonRollover(){ try { if (state && effectiveThemeKey() !== _curThemeKey) applyTheme(state.theme || 'default'); } catch(e){} }
setInterval(checkSeasonRollover, 600000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') checkSeasonRollover(); });
function seasonPick(key){
  const s = activeSeason();
  state.seasonOpt = state.seasonOpt || {};
  const isSeasonal = !!(THEMES[key] && THEMES[key].season);
  if (s && !isSeasonal && ((state.appearance || {}).seasonal) !== false){ state.seasonOpt[s.key + '-' + s.year] = true; showToast('Seasonal theme off until next time', 'var(--accent)'); }
  if (s && key === s.key) delete state.seasonOpt[s.key + '-' + s.year];
  state.theme = key;
  applyTheme(state.theme);
  save();
}

/* ═══ FITNESS GOALS ═══ */
const FITNESS_GOALS = {
  strength: { label:'Strength', short:'Strength',
    desc:'Low reps, high effort. 3\u20136 reps per set with 2\u20133 min rest. Finish each set feeling you could only do 1\u20132 more.',
    repRange:[3,6], sets:5, rest:'2\u20133 min', pct:0.4, holdSec:30, holdSets:3 },
  hypertrophy: { label:'Muscle growth', short:'Muscle',
    desc:'Moderate reps, moderate rest. 8\u201312 reps per set with 60\u201390 s rest. Stop 1\u20132 reps shy of failure.',
    repRange:[8,12], sets:4, rest:'60\u201390 s', pct:0.65, holdSec:45, holdSets:3 },
  endurance: { label:'Muscular endurance', short:'Endurance',
    desc:'High reps, short rest. 15\u201325 reps per set with 30\u201360 s rest. Builds fatigue resistance.',
    repRange:[15,25], sets:3, rest:'30\u201360 s', pct:0.85, holdSec:60, holdSets:3 },
  general: { label:'General fitness', short:'General',
    desc:'Balanced. 8\u201312 reps per set with about 60 s rest. A good default if you just want to feel stronger and healthier.',
    repRange:[8,12], sets:3, rest:'60 s', pct:0.6, holdSec:30, holdSets:3 }
};

/* ═══ STAT TESTS ═══ */
const STAT_TESTS = {
  STR: {
    label:'Strength', floor:5,
    note:'Bodyweight strength. Base tests set your starting tier. Advanced variations let you prove higher tiers directly \u2014 the system uses the highest tier per pattern (push, squat, pull, dip, core) and averages those for STR.',
    tests: [
      { id:'pushups', label:'Pushups (max reps)', unit:'reps', tiers:[[0,1],[5,5],[15,10],[25,20],[35,30],[45,40],[50,50],[60,60],[75,70],[90,80],[100,90],[120,100]] },
      { id:'squats', label:'Squats (max reps)', unit:'reps', tiers:[[0,1],[15,5],[25,10],[40,20],[50,30],[60,40],[80,50],[100,60],[120,70],[150,80],[200,90],[250,100]] },
      { id:'plank', label:'Plank (max secs)', unit:'sec', tiers:[[0,1],[20,5],[45,10],[60,20],[90,30],[120,40],[180,50],[240,60],[300,70],[360,80],[420,90],[480,100]] },
      { id:'pullups', label:'Pullups (max reps)', unit:'reps', tiers:[[0,1],[1,10],[3,20],[5,30],[8,40],[12,50],[15,60],[20,70],[25,80],[30,90],[35,100]] },
      { id:'dips', label:'Dips (max reps)', unit:'reps', tiers:[[0,1],[5,10],[10,20],[15,30],[20,40],[25,50],[30,60],[40,70],[50,80],[60,90],[70,100]] },
      { id:'pseudo_planche', label:'Pseudo planche pushups (max reps)', unit:'reps', variation:true, tiers:[[0,1],[1,48],[2,50],[3,52],[5,54],[8,56],[12,58]] },
      { id:'one_arm_pushup', label:'One-arm pushups (max reps)', unit:'reps', variation:true, tiers:[[0,1],[1,70],[2,75],[4,80],[6,85],[10,90]] },
      { id:'wall_hspu', label:'Wall handstand pushups (max reps)', unit:'reps', variation:true, tiers:[[0,1],[1,42],[2,44],[4,46],[6,48],[8,50],[12,54],[16,58]] },
      { id:'freestanding_hspu', label:'Freestanding handstand pushups (max reps)', unit:'reps', variation:true, tiers:[[0,1],[1,58],[2,60],[3,63],[5,66],[8,70],[12,75]] },
      { id:'pistol_squats', label:'Pistol squats (max reps)', unit:'reps', variation:true, tiers:[[0,1],[1,56],[2,58],[3,60],[5,62],[8,65],[12,68]] },
      { id:'shrimp_squats', label:'Shrimp squats (max reps)', unit:'reps', variation:true, tiers:[[0,1],[1,66],[2,68],[4,70],[6,74],[10,78]] },
      { id:'archer_pullups', label:'Archer pullups (max reps)', unit:'reps', variation:true, tiers:[[0,1],[1,52],[2,54],[3,56],[5,58],[8,61],[12,64]] },
      { id:'one_arm_pullup', label:'One-arm pullups (max reps)', unit:'reps', variation:true, tiers:[[0,1],[1,75],[2,78],[3,82],[5,86],[8,90]] },
      { id:'weighted_dip_kg', label:'Weighted dips (added kg, 5 reps)', unit:'kg', variation:true, tiers:[[0,1],[5,36],[10,42],[20,48],[30,54],[40,60],[50,66],[60,72]] },
      { id:'lsit', label:'L-sit hold (max secs)', unit:'sec', variation:true, tiers:[[0,1],[5,36],[10,40],[20,46],[30,50],[45,55],[60,60]] },
      { id:'dragon_flag', label:'Dragon flag (controlled reps)', unit:'reps', variation:true, tiers:[[0,1],[1,56],[2,58],[3,60],[5,63],[8,66],[12,70]] }
    ]
  },
  AGI: { label:'Agility', floor:5,
    note:'Flexibility, balance, mobility. Never bounce into a stretch. Leave blank tests you don\u2019t attempt.',
    tests: [
      { id:'sitreach', label:'Sit and reach (cm past toes)', unit:'cm', tiers:[[-20,1],[-10,1],[0,5],[5,10],[10,20],[15,30],[20,40],[25,50],[30,60],[35,70],[40,80]] },
      { id:'balance', label:'Single-leg balance, eyes open (secs)', unit:'sec', tiers:[[0,1],[5,5],[15,10],[30,20],[45,30],[60,40],[90,50],[120,60],[180,70]] },
      { id:'squathold', label:'Deep squat hold (secs)', unit:'sec', tiers:[[0,1],[15,5],[30,10],[60,20],[90,30],[120,40],[180,50],[240,60],[300,70]] },
      { id:'bridge', label:'Bridge hold (secs)', unit:'sec', tiers:[[0,1],[10,10],[20,20],[30,30],[45,40],[60,50],[90,60]] },
      { id:'splits', label:'Front splits progression', unit:'level', options:[
        { v:0, label:'None', tier:1 },{ v:1, label:'Halfway to floor', tier:20 },
        { v:2, label:'Nearly full', tier:40 },{ v:3, label:'Full splits', tier:60 }
      ]}
    ]
  },
  VIT: { label:'Vitality', floor:5,
    note:'Endurance \u2014 bodyweight only. Sustained effort over time.',
    tests: [
      { id:'squatsunbroken', label:'Squats unbroken (reps)', unit:'reps', tiers:[[0,1],[20,5],[30,10],[50,15],[75,20],[100,30],[150,40],[200,50],[300,60],[400,70]] },
      { id:'wallsit', label:'Wall sit (secs)', unit:'sec', tiers:[[0,1],[30,5],[45,10],[60,15],[90,20],[120,30],[180,40],[240,50],[300,60],[360,70]] },
      { id:'plank2', label:'Plank (secs)', unit:'sec', tiers:[[0,1],[30,5],[60,10],[90,15],[120,20],[150,30],[180,40],[240,50],[300,60]] },
      { id:'stepups', label:'Step-ups in 2 minutes (count)', unit:'reps', tiers:[[0,1],[20,5],[30,10],[40,20],[50,30],[60,40],[80,50],[100,60]] },
      { id:'burpees', label:'Burpees in 2 minutes (count)', unit:'reps', tiers:[[0,1],[10,5],[20,10],[30,20],[40,30],[50,40],[70,50]] }
    ]
  },
  INT: { label:'Intelligence', floor:5, routes:true,
    note:'Pick the routes you actually use \u2014 books are one way to grow, documentaries are another, so are podcasts, courses and projects. The average of your active routes is your score. Skip anything that doesn\u2019t apply to you.',
    tests: [
      { id:'books', label:'Books finished in last 12 months (with notes)', unit:'books', tiers:[[0,1],[1,5],[6,10],[12,20],[18,30],[24,40],[30,50],[50,60],[75,70],[100,80],[150,90],[200,100]] },
      { id:'documentaries', label:'Documentaries or educational films watched (last 12 months)', unit:'films', tiers:[[0,1],[2,5],[6,10],[12,20],[24,30],[36,40],[52,50],[75,60],[100,70]] },
      { id:'podcasts', label:'Educational podcasts or lectures (hours/week)', unit:'hrs', tiers:[[0,1],[1,5],[2,10],[4,20],[6,30],[10,40],[15,50]] },
      { id:'courses', label:'Courses completed in last 12 months', unit:'courses', tiers:[[0,1],[1,10],[2,20],[4,30],[6,40],[10,50],[15,60],[20,70],[30,80]] },
      { id:'projects', label:'Projects built with learned knowledge (last 12 months)', unit:'projects', tiers:[[0,1],[1,5],[2,10],[4,20],[8,30],[12,40],[20,50],[30,60],[50,70]] },
      { id:'language', label:'Highest non-native language level', unit:'level', options:[
        { v:0, label:'None', tier:1 },{ v:1, label:'A1 \u2014 500 words', tier:5 },
        { v:2, label:'A2 \u2014 conversational', tier:10 },{ v:3, label:'B1 \u2014 comfortable everyday', tier:20 },
        { v:4, label:'B2 \u2014 fluent discussion', tier:30 },{ v:5, label:'C1 \u2014 professional', tier:40 },
        { v:6, label:'C2 \u2014 native-adjacent', tier:50 }
      ]},
      { id:'publishing', label:'Writing / videos / talks published (last 12 months)', unit:'items', tiers:[[0,1],[1,5],[3,10],[6,20],[12,30],[24,40],[50,50]] },
      { id:'learning', label:'Total hours/week of learning (any format)', unit:'hrs', tiers:[[0,1],[1,5],[3,10],[5,20],[10,30],[15,40],[20,50],[30,60]] }
    ]
  },
  PER: { label:'Perception', floor:1, routes:true,
    note:'Focus and attention. <b>Meditation means sitting quietly, watching your breath or body sensations without judging</b> \u2014 it\u2019s not relaxation, it\u2019s training the muscle that notices when your mind wanders and gently returns. 5 min/day is the floor. Pick the routes you actually do; the average is your score.',
    tests: [
      { id:'meditation', label:'Meditation (min/day)', unit:'min', tiers:[[0,1],[5,5],[10,10],[20,20],[30,30],[45,40],[60,50],[90,60]] },
      { id:'reflection', label:'Written reflection / journaling (min/day)', unit:'min', tiers:[[0,1],[5,5],[10,10],[20,20],[30,30],[60,40],[90,50]] },
      { id:'reading', label:'Undistracted reading, phone away (min/day)', unit:'min', tiers:[[0,1],[15,5],[25,10],[45,20],[60,30],[90,40]] },
      { id:'deepwork', label:'Deep work blocks/week (45+ min, no interruptions)', unit:'blocks', tiers:[[0,1],[1,5],[2,10],[4,20],[8,30],[12,40],[20,50]] },
      { id:'nodoomscroll', label:'Days/week with no doom-scrolling', unit:'days', tiers:[[0,1],[1,5],[3,10],[5,20],[7,30]] }
    ]
  }
};

/* ═══ STR PATTERNS ═══ */
const STR_PATTERNS = {
  push_h: { base: 'pushups', variations: ['pseudo_planche', 'one_arm_pushup'], fallback: null },
  squat: { base: 'squats', variations: ['pistol_squats', 'shrimp_squats'], fallback: null },
  pull: { base: 'pullups', variations: ['archer_pullups', 'one_arm_pullup'], fallback: null },
  dip: { base: 'dips', variations: ['weighted_dip_kg'], fallback: null },
  core: { base: 'plank', variations: ['lsit', 'dragon_flag'], fallback: null }
};

/* ═══ EXERCISE PROGRESSIONS ═══ */
const EXERCISE_PROGRESSIONS = {
  push_h: { l: [
    [5,'Wall pushups'],[8,'Incline pushups'],[12,'Knee pushups'],[18,'Standard pushups'],
    [24,'Wide-grip pushups'],[30,'Diamond pushups'],[38,'Archer pushups'],
    [48,'Pseudo planche pushups'],[58,'One-arm pushups (assisted)'],[70,'One-arm pushups']
  ]},
  push_v: { l: [
    [18,'Pike pushups'],[26,'Elevated pike pushups'],[34,'Wall handstand pushup negatives'],
    [42,'Wall handstand pushups'],[58,'Freestanding handstand pushups']
  ]},
  pull: { l: [
    [5,'Incline table rows'],[10,'Table rows'],[18,'Negative pull-ups'],[22,'Band-assisted pull-ups'],
    [28,'Chin-ups'],[34,'Standard pull-ups'],[42,'Wide-grip pull-ups'],[52,'Archer pull-ups'],
    [62,'One-arm pull-up negatives'],[75,'One-arm pull-up']
  ]},
  squat: { l: [
    [5,'Wall sit'],[8,'Chair-assisted squats'],[12,'Bodyweight squats'],[18,'Deep full-ROM squats'],
    [24,'Tempo squats (3s down)'],[30,'Bulgarian split squats'],[38,'Cossack squats'],
    [46,'Pistol squat progressions'],[56,'Pistol squats'],[66,'Shrimp squats']
  ]},
  hinge: { l: [
    [5,'Hip bridge'],[12,'Single-leg glute bridge'],[22,'Nordic curl negatives'],
    [32,'Assisted Nordic curls'],[45,'Nordic curls']
  ]},
  core: { l: [
    [5,'Dead bug'],[10,'Plank'],[15,'Side plank'],[20,'Hollow hold'],[28,'Tuck L-sit'],
    [36,'L-sit'],[46,'V-sit'],[56,'Dragon flag negatives'],[66,'Dragon flag']
  ]},
  dip: { l: [
    [5,'Chair dips'],[10,'Bench dips'],[18,'Parallel bar dips'],[26,'Slow tempo dips (3s down)'],
    [36,'Weighted dips (5kg)'],[42,'Weighted dips (10kg)'],[48,'Weighted dips (20kg)'],
    [54,'Weighted dips (30kg)'],[60,'Weighted dips (40kg)'],[66,'Weighted dips (50kg)'],
    [72,'Weighted dips (60kg)']
  ]}
};

/* ═══ QUEST POOLS ═══ */
const QUEST_POOLS = {
  art: { s:['a lion on a cliff','a decrepit house','a character portrait','a still life of fruit','a mountain vista','a hand study','a sleeping cat','an old oak tree','a street market','a stranger\u2019s portrait','a seascape at dawn','a bouquet of wildflowers','an interior with window light','a knight in armor','a bare tree in winter','a bird in flight','a vintage car','a treehouse','a bridge over a river','a teacup and saucer','a burning candle','a folded cloth','a fallen leaf','a broken statue'],
    st:['realistic','anime','architectural','cartoon','impressionistic','minimalist','anatomical','loose gesture','detailed study','line only','charcoal shading','ink wash'], xp:4 },
  cooking: { d:['a loaf of wholemeal bread','a banana cake','a simple tomato soup','a classic omelette','a bowl of ramen','shepherd\u2019s pie','a chocolate mousse','a vegetable stir-fry','a curry from scratch','fresh pasta from scratch','a batch of scones','a roast chicken','a mushroom risotto','a pizza from dough','a jar of pickles','a quiche lorraine','a beef stew','a stack of pancakes','a fresh salad with homemade dressing','a batch of chocolate chip cookies','soft-boiled eggs with toast','a poached fish fillet','a vegetable tagine','a batch of dumplings','a simple flatbread'], xp:4 },
  instrument: { t:['practice scales in all 12 keys','learn one new chord voicing','play a full song end-to-end','work on one difficult passage slowly','sight-read something new','improvise over a backing track','learn a piece by ear','practice dynamics (soft to loud)','work on finger independence','learn a new technique from a tutorial','record yourself and listen back','play with a metronome at a slower tempo','learn 3 new songs from a single artist','transcribe a solo you admire','practice clean transitions between chords'], xp:3 },
  publicspeaking: { t:['why curiosity beats talent','a mistake that taught you something','the case for slow mornings','what your hometown taught you','the future of your industry','a book that changed your mind','the best advice you ignored','why you love a specific hobby','a person you admire and why','the thing you\u2019d change about school','your most useful habit','a small kindness that mattered'], xp:3 },
  writing: { s:['a door that shouldn\u2019t be there','a stranger on a train','the last day of summer','a letter never sent','a conversation overheard','the object on the mantelpiece','a childhood memory','a moment of silence','an unexpected visitor','a crossroads','a small betrayal','a found photograph','the sound of rain','a decision to leave','a first meeting','a final goodbye'], xp:5 },
  coding: { c:['build a to-do app','write a script that renames files in bulk','clone a simple calculator','create a weather widget using a free API','build a markdown editor','write a unit-test suite for an existing project','build a chess game','create a URL shortener','build a personal portfolio site','make a Pomodoro timer','write a CLI tool that does one useful thing','clone a classic game (snake, tetris)','build a personal RSS reader','make an expense tracker','write a browser extension','build a quiz app'], xp:6 },
  business: { t:['write a one-page offer for your service','interview one potential customer','research 3 competitors','draft a landing page','send 5 cold outreach messages','write a case study from a past project','set up a simple booking system','draft a customer onboarding email','analyze last week\u2019s numbers','test one pricing change','post a testimonial or review','ask a customer for feedback','document a repeatable process','plan a small experiment'], xp:5 },
  engineering: { c:['solve a problem from a textbook chapter','work through a worked example','derive a key formula from first principles','build a small physical model or simulation','draft a diagram of the system','write up the solution in your own words','find a real-world failure case and analyze it','compare two competing design approaches','run an experiment or simulation','make a bill of materials or spec sheet','review a datasheet and summarize it','sketch a modified design','implement a small simulation in code','read one paper or standard section'], xp:5 },
  language: { t:['ordering at a caf\u00e9','asking for directions','talking about your day','introducing your family','describing the weather','talking about hobbies','buying a train ticket','booking a hotel room','making small talk at work','discussing weekend plans','narrating a short story','asking about someone\u2019s weekend','apologizing and thanking','talking about the past','describing food you like'], xp:3 },
  reading: { f:['taking notes on argument structure','character arcs and motivations','noting unfamiliar words','sketching the setting','tracking themes','recording questions','comparing to something you know','noticing the author\u2019s style','summarizing in your own words','highlighting striking passages','thinking about the intended audience','sketching a timeline of events'], xp:5 }
};


/* ═══ UNITS ═══ */
const KG_LB = 2.20462, KM_MI = 0.621371;
function isImp(){ return typeof state !== 'undefined' && state.units === 'imperial'; }
function wUnit(){ return isImp() ? 'lb' : 'kg'; }
function dUnit(){ return isImp() ? 'mi' : 'km'; }
function dispW(kg){ return isImp() ? Math.round(kg * KG_LB * 10) / 10 : kg; }
function fromDispW(v){ return isImp() ? v / KG_LB : v; }
function fmtW(kg){ return isImp() ? `${Math.round(kg * KG_LB / 5) * 5}lb` : `${kg}kg`; }
function dispD(km){ return isImp() ? Math.round(km * KM_MI * 10) / 10 : km; }
function fromDispD(v){ return isImp() ? v / KM_MI : v; }

/* ═══ HELPERS ═══ */
const QUEST_REG = {};
function dayNumber(){ const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000); }
const newId = () => 'x' + Date.now().toString(36) + Math.random().toString(36).slice(2,6);
const pad = n => String(n).padStart(2, '0');
function today(){ const d=new Date(); return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`; }
function yesterday(){ const d=new Date(); d.setDate(d.getDate()-1); return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`; }
function dateOffset(n){ const d=new Date(); d.setDate(d.getDate()+n); return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`; }
function dayShort(n){ return ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][n]; }
function currentTime(){ const d=new Date(); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; }
function esc(s){ return String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function daysSinceDate(ds){ if(!ds) return null; const d=new Date(ds+'T00:00:00'); if(isNaN(d.getTime())) return null; return Math.floor((Date.now()-d.getTime())/(1000*60*60*24)); }
function fmtDate(ds){ const d=new Date(ds+'T00:00:00'); return d.toLocaleDateString(undefined,{month:'short',day:'numeric'}); }
function addDaysStr(dateStr, n){ const dt = new Date(dateStr + 'T00:00:00'); dt.setDate(dt.getDate() + n); return `${dt.getFullYear()}-${pad(dt.getMonth()+1)}-${pad(dt.getDate())}`; }
function weekStartOf(dateStr){
  const dt = new Date(dateStr + 'T00:00:00');
  const dow = (dt.getDay() + 6) % 7;
  dt.setDate(dt.getDate() - dow);
  return `${dt.getFullYear()}-${pad(dt.getMonth()+1)}-${pad(dt.getDate())}`;
}
function consecutiveWeeksWithMin(dates, min){
  const counts = {};
  (dates || []).forEach(d => { const w = weekStartOf(d); counts[w] = (counts[w] || 0) + 1; });
  let week = weekStartOf(today());
  let streak = 0;
  while (counts[week] >= min){
    streak++;
    week = addDaysStr(week, -7);
    if (streak > 200) break;
  }
  return streak;
}

/* ═══ STAT COMPUTATION ═══ */
function valueToTier(value, tiers){
  let best = 1;
  for (const [v, t] of tiers){ if (value >= v) best = t; }
  return best;
}
function getSTRTestTier(testId, values){
  const vals = values || (state.statTestValues && state.statTestValues.STR) || {};
  const raw = vals[testId];
  if (raw === undefined || raw === null || raw === '') return null;
  const spec = STAT_TESTS.STR;
  const t = spec.tests.find(x => x.id === testId);
  if (!t) return null;
  if (t.options){
    const opt = t.options.find(o => String(o.v) === String(raw));
    return opt ? opt.tier : null;
  }
  const v = parseFloat(raw);
  if (isNaN(v)) return null;
  return valueToTier(v, t.tiers);
}
function patternTier(pattern, values){
  const p = STR_PATTERNS[pattern];
  if (!p) return null;
  let best = null;
  if (p.base){
    const bt = getSTRTestTier(p.base, values);
    if (bt !== null) best = bt;
  }
  (p.variations || []).forEach(v => {
    const vt = getSTRTestTier(v, values);
    if (vt !== null && (best === null || vt > best)) best = vt;
  });
  if (best === null && p.fallback){
    const ft = getSTRTestTier(p.fallback, values);
    if (ft !== null) best = ft;
  }
  return best;
}
function pushVExplicitTier(values){
  const wall = getSTRTestTier('wall_hspu', values);
  const free = getSTRTestTier('freestanding_hspu', values);
  if (wall === null && free === null) return null;
  return Math.max(wall || 0, free || 0) || null;
}
function pushVTier(values){
  const explicit = pushVExplicitTier(values);
  if (explicit !== null) return explicit;
  return getSTRTestTier('dips', values);
}
function computeSTRStat(values){
  const spec = STAT_TESTS.STR;
  const tests = [];
  spec.tests.forEach(t => {
    const raw = values ? values[t.id] : undefined;
    if (raw === undefined || raw === null || raw === '') return;
    if (t.options){
      const opt = t.options.find(o => String(o.v) === String(raw));
      if (opt) tests.push({ id: t.id, label: t.label, raw: opt.label, tier: opt.tier });
    } else {
      const val = parseFloat(raw);
      if (isNaN(val)) return;
      tests.push({ id: t.id, label: t.label, raw: val, unit: t.unit, tier: valueToTier(val, t.tiers) });
    }
  });
  const patternTiers = [];
  ['push_h', 'squat', 'pull', 'dip', 'core'].forEach(p => {
    const t = patternTier(p, values);
    if (t !== null) patternTiers.push(t);
  });
  const pv = pushVExplicitTier(values);
  if (pv !== null) patternTiers.push(pv);
  const stat = patternTiers.length === 0 ? spec.floor : Math.round(patternTiers.reduce((a,b) => a + b, 0) / patternTiers.length);
  return { stat, tests };
}
function computeStatFromInputs(statKey, values){
  if (statKey === 'STR') return computeSTRStat(values);
  const spec = STAT_TESTS[statKey];
  if (!spec) return { stat: 5, tests: [] };
  const results = [];
  spec.tests.forEach(t => {
    const raw = values ? values[t.id] : undefined;
    if (raw === undefined || raw === null || raw === '') return;
    if (t.options){
      const opt = t.options.find(o => String(o.v) === String(raw));
      if (opt) results.push({ id: t.id, label: t.label, raw: opt.label, tier: opt.tier });
    } else {
      const val = parseFloat(raw);
      if (isNaN(val)) return;
      results.push({ id: t.id, label: t.label, raw: val, unit: t.unit, tier: valueToTier(val, t.tiers) });
    }
  });
  if (!results.length) return { stat: spec.floor, tests: [] };
  const avg = Math.round(results.reduce((a,b) => a + b.tier, 0) / results.length);
  return { stat: avg, tests: results };
}
function computeStat(statKey){
  return computeStatFromInputs(statKey, state.statTestValues[statKey] || {}).stat;
}

/* ═══ PLAYER LEVEL ═══ */
function xpForLevel(L){ return 100 + (L - 1) * 50; }
const XP_CUMULATIVE = (() => {
  const arr = [0, 0];
  for (let L = 2; L <= 100; L++) arr[L] = arr[L - 1] + xpForLevel(L - 1);
  return arr;
})();
function levelFromXP(xp){
  let L = 1;
  while (L < 100 && xp >= XP_CUMULATIVE[L + 1]) L++;
  return L;
}
function xpProgress(xp){
  const level = levelFromXP(xp);
  if (level >= 100) return { level: 100, xpIntoLevel: 0, xpForNext: 0, pct: 100, isMax: true };
  const start = XP_CUMULATIVE[level];
  const end = XP_CUMULATIVE[level + 1];
  return { level, xpIntoLevel: xp - start, xpForNext: end - start, pct: ((xp - start) / (end - start)) * 100, isMax: false };
}
function computePlayerLevel(){ return levelFromXP(state.totalXP || 0); }

/* ═══ SKILL XP ═══ */
function addSkillXP(skill, amount){
  skill.xp += amount; let leveled = 0;
  while (skill.level < 50 && skill.xp >= skillXpForLevel(skill.level)){
    skill.xp -= skillXpForLevel(skill.level); skill.level++; leveled++;
  }
  if (skill.level >= 50) skill.xp = 0;
  return leveled;
}
function subtractSkillXP(skill, amount){
  skill.xp -= amount;
  while (skill.xp < 0 && skill.level > 1){ skill.level--; skill.xp += skillXpForLevel(skill.level); }
  if (skill.xp < 0) skill.xp = 0;
}
function activeSkills(){ return (state.skills || []).filter(s => s.active); }
function skillMode(s){ return (s.type === 'workout' || s.mode !== 'maintain') ? 'focus' : 'maintain'; }
function focusCount(){ return activeSkills().filter(s => skillMode(s) === 'focus').length; }
function currentMilestoneIdx(skill){
  if (skill.pathMode === 'quest') return -1;
  const done = skill.ladderDone || [], ladder = skill.ladder || [];
  for (let i = 0; i < ladder.length; i++) if (!done.includes(i)) return i;
  return -1;
}

/* ═══ LADDER TICK / UNTICK ═══ */

/* ═══ MILESTONE MODES: GUIDED / MY PATH / QUEST ONLY ═══ */
const CUSTOM_GATES = { 1:{ rank:'D', level:10 }, 3:{ rank:'C', level:20 }, 5:{ rank:'B', level:30 }, 7:{ rank:'A', level:40 }, 9:{ rank:'S', level:50 } };
const CUSTOM_BASE_XP = [40, 120, 70, 200, 110, 300, 150, 400, 200, 500];
const PATH_FIELDS = ['ladder', 'ladderDone', 'ladderLogIds', 'ladderAuto', 'ladderPreticked', 'milestoneQuests'];
const PATH_FILLERS = ['Write down what finished looks like', '1 week consistent', '2 weeks consistent', '4 weeks consistent', '8 weeks consistent'];
const PATH_TEMPLATES = {
  game:     { label:'Game project', g:['Playable prototype with the core mechanic','One complete level or game loop','Playtested by someone else and improved','Public demo or beta released','Game launched'] },
  business: { label:'Business', g:['Idea validated: 3 people say they would pay','First product or service ready to sell','First paying customer','\u00A3500 total revenue','Steady monthly income'] },
  software: { label:'Software project', g:['First working version','Deployed online','Feature complete','Tested by real users','Launched and maintained'] },
  creative: { label:'Creative project', g:['First complete draft or piece','Feedback from someone you trust','Revised and polished version','Shared or published publicly','Finished project completed'] },
  blank:    { label:'Blank', g:['Your first big goal','Your second big goal','Your third big goal','Your fourth big goal','Your final goal'] }
};
function pathFromTemplate(key){
  const g = (PATH_TEMPLATES[key] || PATH_TEMPLATES.blank).g, out = [];
  for (let i = 0; i < 5; i++){ out.push(PATH_FILLERS[i]); out.push(g[i]); }
  return out;
}
function guessPathTemplate(skill){
  if (/game/i.test(skill.name || '')) return 'game';
  if (skill.subtype === 'business') return 'business';
  if (skill.subtype === 'coding') return 'software';
  if (skill.subtype === 'writing' || skill.subtype === 'art') return 'creative';
  return 'blank';
}
function setPathMode(skill, mode, customLadder){
  skill.stash = skill.stash || {};
  const cur = skill.ladderKind || 'guided';
  if (mode === 'quest'){ skill.pathMode = 'quest'; return; }
  if (cur !== mode){
    skill.stash[cur] = {};
    PATH_FIELDS.forEach(f => { skill.stash[cur][f] = skill[f]; });
    const nxt = skill.stash[mode];
    if (nxt){ PATH_FIELDS.forEach(f => { skill[f] = nxt[f]; }); }
    else {
      skill.ladder = mode === 'custom' ? (customLadder || pathFromTemplate(guessPathTemplate(skill))) : defaultLadderFor(skill.subtype, skill.detail);
      skill.ladderDone = []; skill.ladderLogIds = {}; skill.ladderAuto = {}; skill.ladderPreticked = []; skill.milestoneQuests = {};
    }
    delete skill.stash[mode];
    skill.ladderKind = mode;
  }
  skill.pathMode = mode;
}
function openPathEditor(skill, first){
  const existing = (skill.ladderKind === 'custom') ? skill.ladder : (skill.stash && skill.stash.custom ? skill.stash.custom.ladder : null);
  const vals = (existing && existing.length === 10) ? existing.slice() : pathFromTemplate(guessPathTemplate(skill));
  const rows = vals.map((v, i) => {
    const g = CUSTOM_GATES[i];
    return `<div class="field" style="margin-bottom:8px"><label>${i + 1}. ${g ? `<b>Rank ${g.rank} gate</b>` : 'Step'}</label><input data-pe="${i}" maxlength="90" value="${esc(v)}"></div>`;
  }).join('');
  openModal(`<button class="back-btn" onclick="closeModal()">\u2039 Back</button><h2>My milestones</h2>
    <div class="small dim" style="margin-bottom:10px">Write your own ten milestones. Completing milestone 2, 4, 6, 8 and 10 takes you to rank D, C, B, A and S. The steps between can be small. Steps that say \u201C4 weeks consistent\u201D tick themselves.</div>
    <div class="row" style="gap:6px;flex-wrap:wrap;margin-bottom:12px">${Object.keys(PATH_TEMPLATES).map(k => `<button type="button" class="sm ghost" data-pe-tpl="${k}">${esc(PATH_TEMPLATES[k].label)}</button>`).join('')}</div>
    ${rows}
    <button class="primary" id="pe-save" style="width:100%;margin-top:6px">Save milestones</button>`);
  document.querySelectorAll('[data-pe-tpl]').forEach(b => { b.onclick = () => {
    const tp = pathFromTemplate(b.dataset.peTpl);
    document.querySelectorAll('[data-pe]').forEach(inp => { inp.value = tp[+inp.dataset.pe]; });
  }; });
  document.getElementById('pe-save').onclick = () => {
    const texts = Array.from(document.querySelectorAll('[data-pe]')).sort((a, b) => a.dataset.pe - b.dataset.pe).map(i => i.value.trim());
    if (texts.some(x => !x)){ showToast('Fill in all ten milestones', 'var(--accent)'); return; }
    if ((skill.ladderKind || 'guided') !== 'custom'){
      if (skill.stash && skill.stash.custom) setPathMode(skill, 'custom');
      else setPathMode(skill, 'custom', texts);
    }
    skill.ladder = texts; skill.milestoneQuests = {}; skill.pathMode = 'custom';
    save(); closeModal(); openSkillDetailModal(skill);
  };
}
const GENERIC_WORK_PROMPTS = ['30 minutes of focused work', 'One small step', '25 minutes on the hardest part', 'Do the next smallest task', '20 minutes planning your next steps', 'Review last session, then keep going', 'Fix or improve one thing', 'Work with no distractions for 25 minutes'];

function milestoneSkillXP(skill, idx){
  if (skill.ladderKind === 'custom' && (skill.ladder || []).length === 10) return CUSTOM_BASE_XP[idx] || 100;
  const L = (skill.ladder || []).length || 15;
  const T = 9000;
  const weight = 0.35 + idx * 0.5;
  const sumWeights = 0.35 * L + 0.25 * L * (L - 1);
  return Math.round(T * weight / sumWeights);
}
function tickLadderMilestone(skill, idx, opts){
  opts = opts || {};
  skill.ladderDone = skill.ladderDone || [];
  if (skill.ladderDone.includes(idx)) return false;
  skill.ladderLogIds = skill.ladderLogIds || {};
  skill.ladderDone.push(idx);
  const xp = 50 + idx * 10;
  let sxp = milestoneSkillXP(skill, idx);
  if (skill.ladderKind === 'custom' && CUSTOM_GATES[idx]){
    const need = 5 * CUSTOM_GATES[idx].level * (CUSTOM_GATES[idx].level - 1) - (5 * skill.level * (skill.level - 1) + skill.xp);
    if (need > sxp) sxp = need;
  }
  const logId = addXP(xp, `${skill.name}: ${skill.ladder[idx]}`, skill.id, { finished: true });
  const oldRank = rankOf(skill.level);
  addSkillXP(skill, sxp);
  const extraLogIds = [];
  if (rankOf(skill.level) !== oldRank){
    extraLogIds.push(addXP(0, `${skill.name} — Rank ${rankOf(skill.level)}`, skill.id, { skipStreak: true }));
  }
  skill.ladderLogIds[idx] = { logId, extraLogIds, xp, skillXp: sxp };
  if (opts.auto){
    skill.ladderAuto = skill.ladderAuto || {};
    skill.ladderAuto[idx] = true;
  }
  return true;
}
function untickLadderMilestone(skill, idx){
  skill.ladderLogIds = skill.ladderLogIds || {};
  const rec = skill.ladderLogIds[idx];
  if (rec){
    const ids = new Set();
    if (rec.logId) ids.add(rec.logId);
    if (rec.extraLogIds) rec.extraLogIds.forEach(x => { if (x) ids.add(x); });
    if (ids.size > 0) state.log = state.log.filter(e => !ids.has(e.id));
    state.totalXP = Math.max(0, state.totalXP - (rec.xp || 0));
    subtractSkillXP(skill, rec.skillXp || 0);
    delete skill.ladderLogIds[idx];
  } else {
    const note = `${skill.name}: ${skill.ladder[idx]}`;
    const entry = state.log.find(e => e.note === note && e.skillId === skill.id);
    if (entry){
      state.totalXP = Math.max(0, state.totalXP - entry.xp);
      state.log = state.log.filter(e => e.id !== entry.id);
      subtractSkillXP(skill, milestoneSkillXP(skill, idx));
    }
  }
  skill.ladderDone = (skill.ladderDone || []).filter(x => x !== idx);
  if (skill.ladderAuto) delete skill.ladderAuto[idx];
}
function recalcMilestoneXP(skill){
  if (!skill || !skill.ladderLogIds) return;
  let deficit = 0;
  Object.keys(skill.ladderLogIds).forEach(idxStr => {
    const idx = parseInt(idxStr, 10);
    const rec = skill.ladderLogIds[idx];
    if (!rec) return;
    const oldXp = rec.skillXp || 0;
    const newXp = milestoneSkillXP(skill, idx);
    if (newXp > oldXp){
      deficit += newXp - oldXp;
      rec.skillXp = newXp;
    }
  });
  if (deficit > 0) addSkillXP(skill, deficit);
}

/* ═══ AUTO-GOAL FOR FITNESS SKILLS ═══ */
function fitnessGoalState(skill){
  const total = skill.workoutsCompleted || 0;
  const dates = skill.workoutDates || [];
  const weeks = consecutiveWeeksWithMin(dates, weeklyMin(skill));
  const attempts = skill.attemptCount || 0;
  return { total, weeks, attempts };
}
function autoTickFitnessGoals(skill){
  if (!skill || skill.subtype !== 'fitness') return [];
  const ladder = skill.ladder || [];
  const st = fitnessGoalState(skill);
  const achieved = [];
  const tryTick = (idx) => {
    if (idx < 0 || idx >= ladder.length) return;
    if (tickLadderMilestone(skill, idx, { auto: true })) achieved.push(ladder[idx]);
  };
  if (st.total >= 1) tryTick(0);
  if (st.total >= 3 && st.weeks >= 1) tryTick(1);
  if (st.weeks >= 4) tryTick(2);
  if (st.attempts >= 1) tryTick(3);
  if (st.weeks >= 8) tryTick(5);
  return achieved;
}
function autoUntickFitnessGoals(skill){
  if (!skill || skill.subtype !== 'fitness') return;
  const ladder = skill.ladder || [];
  const done = skill.ladderDone || [];
  const auto = skill.ladderAuto || {};
  const st = fitnessGoalState(skill);
  const still = { 0: st.total >= 1, 1: st.total >= 3 && st.weeks >= 1, 2: st.weeks >= 4, 3: st.attempts >= 1, 5: st.weeks >= 8 };
  Object.keys(still).forEach(k => {
    const idx = parseInt(k, 10);
    if (idx < ladder.length && done.includes(idx) && auto[idx] && !still[k]){
      untickLadderMilestone(skill, idx);
    }
  });
}
function showGoalToast(skillName, goals){
  if (!goals || !goals.length) return;
  document.querySelectorAll('.goal-toast').forEach(e => e.remove());
  const el = document.createElement('div');
  el.className = 'goal-toast';
  el.innerHTML = `\u{1F3AF} <b>Goal achieved</b> — ${esc(skillName)}: ${goals.map(esc).join(' · ')}`;
  document.body.appendChild(el);
  setTimeout(() => { el.style.transition = 'opacity .4s'; el.style.opacity = '0'; setTimeout(() => el.remove(), 400); }, 4200);
}
function showMilestoneCelebration(text, xp){
  document.querySelectorAll('.milestone-burst').forEach(e => e.remove());
  const el = document.createElement('div');
  el.className = 'milestone-burst';
  el.innerHTML = `<span class="check">\u2713</span><span class="txt">${esc(text)}</span><span class="xp">+${xp}</span>`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2100);
}

/* ═══ LADDERS ═══ */
const LADDER_PRESETS = {
  language: ['A1 — 500 words, present tense','A1 — introduce yourself','A2 — 1,500 words, past tenses','A2 — 15-min conversation','B1 — 3,000 words, all major tenses','B1 — 30-min conversation','B1 — news article, learner podcasts','B2 — 5,000 words, subjunctive','B2 — 1-hour discussion, no subtitles','B2 — read a novel','C1 — professional fluency','C1 — watch any content','C1 — write formal documents','C2 — native-adjacent','C2 — literature, wordplay','C2 — teach the language to others'],
  coding: ['HTML + CSS — one static page live','Git + first GitHub repo','JS basics — variables, functions, loops','JS — objects, DOM, events','3 small projects built and deployed','Python — one working script','Read and fix someone else\u2019s code','One API + database, full CRUD','TypeScript','React or equivalent','Auth working on a real project','Ship something a stranger uses','Payments or email integration','Tests + deploy pipeline','Contribute to open source','A game or serious OSS work','Performance / architecture work','Mentor someone else','Ship a second major project','Something you built is used by many'],
  business: ['Idea or niche written down in one sentence','10 customer conversations done','One-page proposition written','Company registered, bank open, domain secured','MVP live — public, usable','First customer enquiry','First paying customer','10 paying customers or \u00A3500 / 3 months','\u00A31k / 3 months recurring','Repeatable acquisition channel','\u00A32k / 3 months recurring','First hire or contractor','\u00A35k / 3 months recurring','Documented systems for delivery','\u00A310k / 3 months recurring','Team of 3+','\u00A320k / 3 months recurring','\u00A330k / 3 months','\u00A350k / 3 months milestone','Market leader in niche'],
  reading: ['1 book finished this month','6 books/year with notes','12 books/year with applied ideas','18 books/year','24 books/year','30 books/year','Read a difficult book','One project built from books','50 books/year','Read across 5 different fields','Original synthesis published','100+ books/year or a book written'],
  writing: ['Premise + outline','First 1,000 words','First chapter','5 writing days/week for a month','10k words','15k words','30k words — Act 1 complete','40k words','Full first draft','First reread and revision','Beta readers engaged','Structural revision','Edited draft','Line edit','Query letter or pitch','Submission or self-pub ready','Published','10 reviews','100 copies sold','Second book started'],
  fitness: ['Complete first full workout','1 week of consistent workouts','4 weeks consistent','First PR (new max)','Noticeable strength gain','8 weeks consistent — habit locked','Complete a full program','Hit intermediate benchmarks (STR 30)','6 months consistent','Hit advanced benchmarks (STR 50)','Teach someone else a movement','Hit elite benchmarks (STR 70)','1 year consistent','Hit STR 85+','Maintain consistency for 2 years'],
  engineering: ['Choose one discipline and get a standard textbook','Mathematics refresher — calculus, linear algebra','Physics refresher — mechanics, electromagnetism','Learn one CAD tool to a basic level','Learn a computing language','Study the core science of the discipline','Study the core applications of the discipline','Work through 20+ practice problems','Design a small project in your discipline','Build or model the design','Test and document the design','Portfolio project to professional standard','Read one standard or code relevant to your discipline','Teach or tutor someone on a topic you\u2019ve learned'],
  art: ['Foundational technique studied','First 30 drawings/sketches','One coherent series (10 pieces)','Public sharing begun','First commission or sale','100 drawings completed','Recognisable style','Local exhibition or feature','Consistent body of work (50 pieces)','First gallery or show','Teach a class','Sell regularly','Regional recognition','National recognition','Retrospective or major award'],
  instrument: ['First chord or scale learned','15 min daily for a week','Play a simple song end-to-end','Basic scales in 2 keys','4 weeks consistent practice','Play 5 songs by memory','Barre chords or equivalent technique','Play with another musician','First performance (any setting)','Compose or improvise','Comfortable across keys','Play in a band or ensemble','Teach a beginner','Record an album or EP','Perform live for 100+ people'],
  mind: ['First 5-min practice','1 week consistent','4 weeks consistent','30 min uninterrupted session','Noticeable focus change in life','45 min session','3 months consistent','Practice becomes automatic','6 months consistent','Teach someone else','1 year consistent','Extended retreat or deep dive','Full day of practice','Recognised by others as calm and focused','Mastery'],
  publicspeaking: ['First 3-min speech recorded','Studied one speaking framework','Presented to 1 person','Presented to 5 people','Presented to 20 people','Joined a local speaking club','First formal speech','First paid or invited talk','10 talks given','Speak without notes','Handle Q&A confidently','Speak to 100+ people','Coach someone else','Keynote at an event','Known for your speaking'],
  cooking: ['First meal cooked from scratch','10 recipes learned by heart','Cook a full meal for 4 people','Knife skills practiced','One consistent cuisine learned','Confident with any ingredient given','First dish you would serve a chef','Cookbook or blog started','Teach someone to cook','50 recipes learned','Host a dinner party','Master a difficult technique','Pop-up or catering gig','Write a cookbook','Recognised chef'],
  custom: ['Start','First 10 hours of practice','30 hours of practice','50 hours of practice','100 hours — measurable improvement','200 hours — solid foundation','500 hours — intermediate','1000 hours — advanced','Mastery']
};
const DETAIL_LADDERS = {
  coding: {
    'Web development': LADDER_PRESETS.coding,
    'Mobile apps': ['Pick a framework — React Native, Flutter, SwiftUI, or Kotlin','Hello world app that runs on a phone','App with 2+ screens and navigation','Local data persistence — save and load state','Handle user input — forms, keyboards, validation','Call a remote API and render the response','Auth — sign up, sign in, sign out','Push notifications working','First app on TestFlight or Play Console internal track','First app published to a store','First 10 downloads','First review or rating from a user','Paid app or in-app purchase working','First \u00A3 earned from an app','100+ downloads','Ship a second app','1,000+ downloads or users','Mentor someone else','App earns enough to cover its costs','Something you built is used by many'],
    'Game development': ['Pick an engine — Unity, Godot, Unreal, or a web framework','Hello world — a shape on screen that responds to input','First playable character that moves','Camera that follows the player','First collision — the player hits a wall','Enemies or obstacles that can hurt the player','Score or health system that works','First level or stage that\u2019s completable','Title screen + game over screen','Sound effects and basic music','Polish pass — particles, animation, juice','Ship a demo to itch.io','10 people have played your game','First 100 plays','A second game or major expansion','Game jam participation','Paid game or "name your price" — first \u00A3 earned','Steam or console release','1,000 plays','A game others consider finished'],
    'Data science': ['Python basics — pandas, numpy','Load and clean a real dataset','Plot something that shows a real finding','Complete a Jupyter notebook end to end','Statistics refresher — distributions, hypothesis tests','First regression or classification model','Cross-validation and metrics understanding','Feature engineering basics','Build and deploy a chart or dashboard','Read a paper and implement its method','Complete one online course (fast.ai, Coursera ML)','Kaggle competition submission','Top 50% in a Kaggle competition','Build a model that solves a real problem','Get feedback from a professional','Share your work publicly (blog, GitHub)','First paid data project','Write an original analysis published somewhere','Mentor someone else','Your work informs a real decision'],
    'Automation': ['Pick a language — Python, JS, or bash','Write a script that does one boring task','Add cron / scheduled execution','Interact with a file — read, transform, write','Interact with an API — pull data','Interact with an API — send data','Handle errors gracefully','Scrape a page you visit often','Send yourself a notification, email, or Slack message','Build a tool someone else uses once','Build a tool you use weekly','10 automations running reliably','Save 5+ hours/week with scripts','Ship a small CLI or browser extension','Contribute to an open-source automation tool','Publish your automation as a package','First person pays you to automate something','Mentor someone else','100+ hours saved by your automation','Retire a tool because you no longer need it'],
    'Full-stack': ['One static page live (HTML+CSS)','JS basics — variables, functions, loops','First interactive page (DOM, events)','Backend basics — write a simple API','Database — design a schema, query it','Full-stack project — front + back + DB, deployed','User auth working end-to-end','First real user of your app','Payment or email integration working','TypeScript across the stack','Tests and CI/CD in place','Onboard another developer','Open source contribution','Mentor someone else','Something you built is used by many']
  },
  business: {
    'Freelancing': ['Pick a service you can deliver — design, dev, writing, consulting','One-page offer — what you do, who for, price','Portfolio site or profile live','First 10 outreach — people you know','10 more outreach — strangers','First enquiry','First paying client','Deliver the work on time and well','First testimonial or review','\u00A3500 / 3 months','3 happy clients','Written case study','\u00A31,000 / 3 months','Raise prices','\u00A32,000 / 3 months','Referrals flowing in','\u00A33,000 / 3 months','Retainer client (recurring)','\u00A35,000 / 3 months','Turn down work that doesn\u2019t fit','\u00A310,000 / 3 months','Retire a client (not because they fired you)','Publish your process','Teach someone else'],
    'E-commerce': ['Product idea — validate with 10 people','Find a supplier (AliExpress, FBA, print-on-demand)','Sample product in hand','Store set up — Shopify, WooCommerce, or equivalent','5 good product photos','Product page that converts','First sale','Reviews on first 5 customers','10 orders','50 orders','100 orders','Positive unit economics (each sale makes \u00A3)','Repeat customer','First \u00A3100 profit','First \u00A31,000 profit','Ad or organic channel that consistently converts','\u00A35,000 revenue','Product line expanded','\u00A310,000 revenue','500+ orders','Product is profitable at scale'],
    'SaaS': ['One-sentence idea for a software product','10 customer interviews done','One-page specification written','First prototype of the UI','Working login + database','First core feature working end-to-end','Beta users (5) trying it','Beta users (20) trying it','First paying customer','10 paying customers','Repeatable acquisition channel','First hire (contractor or engineer)','\u00A35k / 3 months recurring','\u00A310k / 3 months recurring','First self-sustaining business'],
    'Consulting': ['Niche chosen — what specific problem you solve','One-page offer + price','First 5 outreach conversations','First enquiry','First paying client','First case study','First referral','First \u00A31,000 from consulting','Two complementary offerings','\u00A32,000 / 3 months','First retainer','\u00A35,000 / 3 months','Speak at a meetup or conference','Write a piece published somewhere real','\u00A310,000 / 3 months','Hire a contractor','\u00A320,000 / 3 months','Recognised as an expert','Turn down work that doesn\u2019t fit','Teach someone else'],
    'Local service': ['Pick a service — tutoring, cleaning, gardening, etc.','First flyer / listing','First 10 people know you exist','First enquiry','First paying customer','5 happy customers','10 happy customers','First referral','Repeat customers are the norm','Hire a helper','Consistent schedule and pricing','20 regular customers','Earn enough to quit a part-time job','Second person hired','\u00A33,000 / 3 months from the service','Van or equipment paid off','50 regular customers','\u00A35,000 / 3 months','Passive via systems — no longer required day-to-day','Sell the business or expand to another city'],
    'Content / creator': ['Pick a platform — YouTube, TikTok, blog, podcast, newsletter','Publish your first piece','Publish 5 pieces','Publish 10 pieces','Find your niche / format','100 subscribers or followers','1,000 subscribers','Consistent publishing cadence (weekly)','10,000 subscribers','First collaboration','First monetisation — ads, sponsorships, or paid product','First \u00A3 from content','100 true fans (readers / listeners / viewers)','500 true fans','First sponsorship deal','First product sold to your audience','Consistent \u00A3 per month from content','50,000 subscribers or followers','Known name in your niche','Teach or coach others who want to do what you do']
  },
  mind: {
    'Meditation': ['First 5-min sit','1 week consistent','4 weeks consistent','10-min daily sits become normal','Noticeable calm change in daily life','20-min daily sits','3 months consistent','Practice becomes automatic','6 months consistent','45-min sits','1 year consistent','Extended retreat or full day','Teach someone else','Recognised by others as calm and centred','Mastery'],
    'Journaling': ['First entry','1 week consistent','4 weeks consistent','10-min entries become normal','Noticeable insight change in daily life','20-min entries','3 months consistent','Journal becomes a place you return to','6 months consistent','Review old entries and see patterns','1 year consistent','Publish or share something derived from journaling','Extended deep dive','Teach someone else','Mastery'],
    'Chess': ['Learn the rules — move all pieces legally','Complete 10 puzzles on chess.com or lichess','Play 10 games — win one','Rating established — know your level','Learn one opening for white and one for black','Complete 100 puzzles','Reach 1000 rating','Study basic endgames — K+Q, K+R','Play in one tournament (online or local)','Reach 1300 rating','Study a grandmaster\u2019s games','Reach 1500 rating','Teach someone else','Reach 1800 rating','Mastery'],
    'Deep work': ['First 25-min focus block','1 week of daily focus blocks','4 weeks consistent','45-min block, no interruptions','Noticeable focus change in daily life','90-min block','3 months consistent','2h daily deep work becomes normal','6 months consistent','3h daily deep work','1 year consistent','Eliminate all phone interruptions for a full week','Teach someone else','Recognised by others for output','Mastery']
  },
  fitness: {
    'Running': ['Complete first run','1 week of consistent running','4 weeks consistent','First PR (new distance or time)','Noticeable endurance gain','8 weeks consistent — habit locked','Complete a full program','Hit intermediate benchmarks (VIT 30)','6 months consistent','Hit advanced benchmarks (VIT 50)','Teach someone else a running technique','Hit elite benchmarks (VIT 70)','1 year consistent','Hit VIT 85+','Maintain consistency for 2 years'],
    'Weightlifting': ['Complete first lifting session','1 week of consistent lifting','4 weeks consistent','First PR (new max)','Noticeable strength gain','8 weeks consistent — habit locked','Complete a full program','Hit intermediate benchmarks (STR 30)','6 months consistent','Hit advanced benchmarks (STR 50)','Teach someone else a lift','Hit elite benchmarks (STR 70)','1 year consistent','Hit STR 85+','Maintain consistency for 2 years'],
    'Yoga': ['Complete first full session','1 week of consistent practice','4 weeks consistent','First PR (new held pose or duration)','Noticeable flexibility gain','8 weeks consistent — habit locked','Complete a full program','Hit intermediate benchmarks (AGI 30)','6 months consistent','Hit advanced benchmarks (AGI 50)','Teach someone else a pose','Hit elite benchmarks (AGI 70)','1 year consistent','Hit AGI 85+','Maintain consistency for 2 years'],
    'Pilates': ['Complete first full session','1 week of consistent practice','4 weeks consistent','First PR (new held pose or duration)','Noticeable core strength gain','8 weeks consistent — habit locked','Complete a full program','Hit intermediate benchmarks (AGI 30)','6 months consistent','Hit advanced benchmarks (AGI 50)','Teach someone else a movement','Hit elite benchmarks (AGI 70)','1 year consistent','Hit AGI 85+','Maintain consistency for 2 years'],
    'Calisthenics': ['Complete first full workout','1 week of consistent workouts','4 weeks consistent','First strict pull-up','First 10 strict pushups','8 weeks consistent — habit locked','First 3 pull-ups in a row','First 20 pushups in a row','6 months consistent','Hit STR 30','First muscle-up or L-sit','Hit STR 50','1 year consistent','Hit STR 85+','Maintain consistency for 2 years'],
    'Mixed fitness': ['Complete first full workout','1 week of consistent workouts','4 weeks consistent','First PR in any modality','Noticeable fitness gain','8 weeks consistent — habit locked','Complete a full program','Hit 3 stat 30s (STR, AGI, VIT)','6 months consistent','Hit 3 stat 50s','Try something new (sport, class, or style)','Hit 3 stat 70s','1 year consistent','Hit 3 stat 85s','Maintain consistency for 2 years']
  },
  engineering: {
    'Civil': ['Statics & dynamics — free-body diagrams and basic problems','Mechanics of materials — stress, strain, bending, torsion','Engineering materials — concrete, steel, timber properties','Applied mathematics — calculus, linear algebra, differential equations','Structural analysis — beams, trusses, frames','Fluid mechanics — hydrostatics, Bernoulli, pipe flow','Thermofluids — heat transfer basics, thermodynamics laws','Geotechnics — soil classification, bearing capacity','Computing — Python or MATLAB for a real problem','CAD — model a building element in AutoCAD or Revit','Design a small structural element to code','Sustainability & codes — Eurocodes, embodied carbon','Portfolio project to professional standard','Teach or tutor someone on a topic you\u2019ve learned'],
    'Mechanical': ['Statics & dynamics — free-body diagrams and basic problems','Mechanics of materials — stress, strain, bending, torsion','Engineering materials — metals, polymers, ceramics','Applied mathematics — calculus, linear algebra, differential equations','Thermodynamics — laws, cycles, entropy','Fluid mechanics — pipe flow, pumps, Bernoulli','Heat transfer — conduction, convection, radiation','Machine design — gears, bearings, shafts, joints','Manufacturing processes — turning, milling, casting','Computing — Python or MATLAB','CAD proficiency — Fusion 360, SolidWorks or FreeCAD','Design a complete machine or system','Portfolio project to professional standard','Teach or tutor someone on a topic you\u2019ve learned'],
    'Electrical': ['Circuit theory — Ohm, Kirchhoff, Thevenin, Norton','Applied mathematics — complex numbers, phasors, Laplace','Analogue electronics — diodes, transistors, op-amps','Digital electronics — logic gates, boolean algebra, adders','Electromagnetics — fields, induction, Maxwell intro','Signals & systems — Fourier, convolution, sampling','Control systems — feedback, stability, PID','Power systems — AC circuits, transformers, three-phase','Microcontrollers — Arduino or STM32 basics','Computing — Python for simulation','Design a small circuit or embedded system','PCB design — build one working board','Portfolio project to professional standard','Teach or tutor someone on a topic you\u2019ve learned'],
    'Software': ['Programming basics — pick one language and stick with it','Data structures — arrays, lists, trees, hash maps','Algorithms — sorting, searching, complexity','Paradigms — object-oriented and functional','Databases — SQL, schema design, indices','Networks — TCP/IP, HTTP, DNS','Operating systems basics — processes, memory, files','Systems design — scaling, caching, queues','Testing & quality — unit, integration, end-to-end','Version control & CI/CD','A significant project, deployed and used by others','Open source contribution — one merged pull request','Portfolio project to professional standard','Teach or tutor someone on a topic you\u2019ve learned']
  }
};

DETAIL_LADDERS.instrument = {
  'Guitar': ['Hold the guitar, tune it, and play open strings','Learn 3 open chords (Em, Am, D)','Switch between 2 chords cleanly','Learn the first 4 open chords','Strum a steady pattern for 1 minute','Play a simple song with 3\u20134 chords','Learn the pentatonic scale in one position','Learn a barre chord (F or Bm)','Play 5 songs from memory','Play along with a backing track','Learn a simple riff or solo','Play with another musician','First performance (any setting)','Compose or improvise a short piece','Teach a beginner the basics'],
  'Piano': ['Find middle C and learn the note names','Play a C major scale with the right hand','Play a C major scale with both hands','Learn 3 major chords (C, F, G)','Play a simple melody with the right hand','Play a melody with chords in the left hand','Learn a minor scale and its chord','Read simple sheet music in the treble clef','Play a full easy piece end-to-end','Learn 5 pieces','Play with correct dynamics (soft to loud)','Learn a piece at a performance tempo','Play with another musician','First performance (any setting)','Compose or improvise a short piece'],
  'Drums': ['Learn the kit layout and a good grip','Play a steady beat on the hi-hat at 60 BPM','Play a basic rock beat (kick, snare, hi-hat)','Play the beat at 80 BPM without stopping','Learn a simple fill into a crash','Learn single-stroke and double-stroke rolls','Play along with a simple song','Learn 3 different grooves','Play 5 songs from memory','Use a metronome at 100\u2013120 BPM','Learn a more complex fill','Play with other musicians','First performance (any setting)','Record yourself and review it','Teach a beginner']
};
DETAIL_LADDERS.art = {
  'Drawing': ['Draw basic shapes and lines with control','Draw a simple still life from observation','Learn basic proportion and measuring','Practise shading with 5 values','Draw 10 gesture sketches in one session','Draw a portrait with correct proportions','Draw a scene using one-point perspective','Complete 30 drawings','Complete a coherent series of 10','Share your work publicly','Draw a detailed piece (3+ hours)','Develop a recognisable style','Teach someone a basic technique'],
  'Painting': ['Set up your materials and mix 5 colours','Paint a simple colour wheel','Paint a simple still life','Learn values: paint in one colour','Paint a landscape study','Paint a portrait study','Learn colour harmony and temperature','Complete 10 small studies','Complete a finished piece','Complete a series of 5','Share your work publicly','Sell or exhibit a piece','Teach someone a basic technique'],
  'Digital art': ['Set up your software and tablet or pen','Learn layers, brushes and undo','Draw a simple object with clean lines','Colour a piece using flat colours','Learn shading and lighting basics','Complete a character sketch','Complete a full illustration','Learn colour palettes','Complete 10 finished pieces','Develop a recognisable style','Share your work publicly','Take a first commission or sale','Teach someone a basic technique'],
  'Photography': ['Learn exposure: aperture, shutter, ISO','Learn the rule of thirds and framing','Take 30 photos in one outing','Shoot in manual mode','Practise light: golden hour and shade','Photograph a portrait','Photograph a landscape','Learn basic editing','Complete a series of 10 photos','Share your work publicly','Create a simple portfolio','Take a first paid or commissioned shoot','Teach someone a basic technique']
};
DETAIL_LADDERS.writing = {
  'Fiction': ['Write a one-paragraph premise','Create your main character with a want and a flaw','Outline your story in 10 beats','Write the opening scene','Write 5,000 words','Write 10,000 words','Complete Act 1','Reach the midpoint','Write 30,000 words','Complete Act 2','Finish the first draft','Rest, then reread the draft','Revise the structure','Line edit','Beta readers read it','Final revision','Submit, query or self-publish'],
  'Non-fiction': ['Write the one-sentence promise of the book','Outline the chapters','Write the introduction','Write chapter 1','Write 5,000 words','Write 10,000 words','Write 20,000 words','Write 30,000 words','Finish the first draft','Rest, then reread the draft','Revise the structure','Add examples and sources','Line edit','Get feedback from readers','Final revision','Publish or pitch']
};


/* ═══ NEW SKILL DATA (v2 skill list) ═══ */
LADDER_PRESETS.money = ['Write down what you are saving for','Open a separate savings account','Save \u00A325','Set up an automatic monthly transfer','Save \u00A3100','Save \u00A3250','Save \u00A3500 \u2014 starter emergency buffer','Save \u00A31,000','Save \u00A32,000','Save \u00A33,000','Save \u00A35,000 \u2014 around three months of costs','Save \u00A37,500','Save \u00A310,000'];
DETAIL_LADDERS.money = {
  'Build savings': LADDER_PRESETS.money,
  'Budgeting': ['List your income and fixed costs','Track every purchase for one week','Set a monthly budget','Review your budget at month end','Cancel one unused subscription','Do a no-spend week','4 weeks consistent','Create a fund for annual bills','3 months consistent','Review your budget every quarter','6 months consistent','1 year consistent'],
  'Pay off debt': ['List every debt with its balance and rate','Choose a payoff method (avalanche or snowball)','Make every minimum payment on time for a month','Pay off your smallest debt','Pay off 10% of your total debt','Pay off 25% of your total debt','Pay off 50% of your total debt','Pay off 75% of your total debt','Pay off all your debt','Build a \u00A31,000 starter buffer'],
  'Investing basics': ['Learn the difference between saving and investing','Build a three-month emergency buffer first','Learn about index funds and fees','Check your pension and workplace contributions','Open an investment account (ISA or similar)','Make your first investment','Set up a monthly contribution','Review your investments twice a year, not daily','Increase your contribution by 1%','Keep investing for 12 months']
};
LADDER_PRESETS.nutrition = ['Drink water with every meal for a week','Eat fruit or veg with every meal for a week','Cook at home 3 times in a week','Plan your meals for a week','Cut sugary drinks for a week','Eat 5 portions of fruit and veg a day for a week','Cook at home 5 times in a week','4 weeks consistent','Learn to read nutrition labels','Try 5 new healthy recipes','8 weeks consistent','Include protein at every meal for a week','3 months consistent','6 months consistent'];
DETAIL_LADDERS.nutrition = {
  'Eat healthier': LADDER_PRESETS.nutrition,
  'Lose weight': ['Record your starting weight','Set a realistic goal (about 0.25\u20130.5 kg a week)','Track your food for a week','Walk 7,000+ steps a day for a week','Lose 2% of your starting weight','Lose 5% of your starting weight','4 weeks consistent','Lose 7% of your starting weight','Lose 10% of your starting weight','3 months consistent','Reach your goal weight','Hold your weight for a month','6 months consistent'],
  'Meal prep': ['Plan a week of meals','Write a shopping list and shop once','Prep one meal in advance','Prep three lunches','Prep a full week of lunches','Prep lunches and dinners for a week','4 weeks consistent','Build five prep-friendly recipes','Batch cook and freeze a meal','8 weeks consistent','3 months consistent']
};
LADDER_PRESETS.sleep = ['Choose a target bedtime and wake time','Keep a sleep log for a week','Get 7+ hours for 3 nights in a row','Screens off 30 minutes before bed for a week','Keep a consistent wake time for a week','Get 7+ hours for 7 nights in a row','4 weeks consistent','Create a wind-down routine you repeat nightly','Make your bedroom cool, dark and quiet','8 weeks consistent','Get 7+ hours for 14 nights in a row','3 months consistent','6 months consistent'];
LADDER_PRESETS.outdoors = ['Spend 15 minutes outside today','Go outside every day for a week','Take a walk in a green space','Spend 2 hours outside in a week','4 weeks consistent','Visit a new park or trail','Spend 5 hours outside in a week','8 weeks consistent','Take a half-day outing','3 months consistent','Spend a full day in nature','6 months consistent'];
DETAIL_LADDERS.outdoors = {
  'Time outside': LADDER_PRESETS.outdoors,
  'Gardening': ['Choose what you want to grow','Prepare a pot or bed with good soil','Sow your first seeds','Water on a regular schedule for 2 weeks','See your first sprout','Thin or repot your seedlings','Harvest or flower your first plant','Grow three different plants','Start composting kitchen scraps','4 weeks consistent','Plan a full growing season','Cook a meal using your harvest','Save seeds for next year','3 months consistent'],
  'Hiking': ['Walk 3 km on a trail','Walk 5 km on a trail','Pack a day bag with the essentials','Complete an 8 km hike','Learn to read a map or use a navigation app','Complete a 12 km hike','Climb a hill with 300 m of ascent','4 weeks consistent','Complete a 16 km hike','Hike with 600 m of ascent','Plan a full-day route yourself','Complete a 20 km hike','3 months consistent']
};
LADDER_PRESETS.connection = ['Message someone you have not spoken to in a while','Arrange to meet someone in person','Meet a friend or family member in person','Call someone for 20 minutes','Host or organise a get-together','Reconnect with three old friends','4 weeks consistent','Join a group, club or class','Do something kind for someone without being asked','8 weeks consistent','Keep up five regular friendships','3 months consistent'];
DETAIL_LADDERS.connection = {
  'Family time': ['Plan one device-free meal together','Have a device-free meal together','Call a family member you rarely speak to','Plan a weekly family activity','Do a family activity every week for a month','4 weeks consistent','Write a note of thanks to someone in your family','Plan a day out together','8 weeks consistent','Start a family tradition','3 months consistent','Create a shared photo album or memory book'],
  'Friendships': LADDER_PRESETS.connection,
  'Volunteering': ['Pick a cause you care about','Find a local volunteering opportunity','Contact an organisation','Complete your first session','Volunteer three times','Volunteer for a month','Volunteer 10 hours in total','4 weeks consistent','Take on a regular role','Volunteer 25 hours in total','Volunteer 50 hours in total','3 months consistent']
};
LADDER_PRESETS.digital = ['Check your screen-time stats for a week','Set a daily limit on your most-used app','Turn off non-essential notifications','Keep your phone out of the bedroom for a week','Have one phone-free hour every day for a week','Stay under your daily limit for 3 days','Stay under your daily limit for 7 days','4 weeks consistent','Take a phone-free half day','Delete or hide one time-wasting app','8 weeks consistent','Take a phone-free full day','3 months consistent'];
LADDER_PRESETS.study = ['Pick a subject and a resource (book or course)','Set a weekly study schedule','Study for 5 hours in a week','Complete the first unit or chapter','Do 20 practice problems','Study for 10 hours in a week','Complete 25% of your course','4 weeks consistent','Complete 50% of your course','Do 100 practice problems','Teach a concept to someone else','Complete 75% of your course','8 weeks consistent','Finish the course or syllabus','Pass a test or exam on the material'];
DETAIL_LADDERS.study = {
  'Exam revision': ['Collect the syllabus and past papers','Make a revision timetable','Revise your first topic','Complete one past paper','Revise half of the syllabus','Complete three past papers','Revise the whole syllabus','Complete a past paper under timed conditions','Review every mistake you made','Sit the exam']
};
DETAIL_LADDERS.custom = {
  'Dance': ['Learn the basic step or rhythm','Dance to a full song','Learn 8 counts of a routine','Learn a full routine','Dance every week for a month','4 weeks consistent','Perform for a friend or family','Learn a second style or routine','8 weeks consistent','Join a class or group','Perform in front of a small audience','3 months consistent'],
  'Climbing': ['Learn the basics and safety','Complete your first session','Climb 5 easy routes in one session','Learn proper footwork and balance','Climb a route at your current grade','4 weeks consistent','Move up one grade','Climb outdoors or on a lead wall','8 weeks consistent','Move up another grade','3 months consistent','Complete a project route you have been working on'],
  'Martial arts': ['Learn the stance and basic guard','Complete your first class','Learn 3 basic techniques','Practise techniques with a partner','4 weeks consistent','Learn your first combination','Spar lightly or practise a forms routine','8 weeks consistent','Earn your next belt or level','3 months consistent','Teach a basic technique to someone','6 months consistent'],
  'Football': ['Juggle the ball 10 times','Pass accurately against a wall','Practise with both feet','Play a casual game','4 weeks consistent','Learn a new skill move','Join a team or regular game','8 weeks consistent','Score in a match','3 months consistent','Play 10 matches','6 months consistent'],
  'Tennis': ['Learn the grip and basic strokes','Rally for 10 shots in a row','Learn the serve','Play a first set','4 weeks consistent','Rally for 20 shots in a row','Win a game on your own serve','8 weeks consistent','Play a full match','3 months consistent','Join a club or league','6 months consistent']
};
Object.assign(DETAIL_LADDERS.fitness, {
  'Walking': ['Complete your first brisk walk','1 week of consistent walking','4 weeks consistent','First longer walk (new distance PR)','Noticeable energy gain','8 weeks consistent \u2014 habit locked','Walk 5 km in one go','Walk 10 km in one go','6 months consistent','Walk 15 km in one go','Lead a walk for someone else','Walk a half marathon distance (21 km)','1 year consistent','Complete a long-distance trail section','Maintain consistency for 2 years'],
  'Cycling': ['Complete your first ride','1 week of consistent riding','4 weeks consistent','First longer ride (new distance PR)','Noticeable stamina gain','8 weeks consistent \u2014 habit locked','Ride 20 km in one go','Ride 40 km in one go','6 months consistent','Ride 60 km in one go','Lead a ride for someone else','Ride 100 km in one go','1 year consistent','Climb a long hill without stopping','Maintain consistency for 2 years'],
  'Swimming': ['Complete your first swim session','1 week of consistent swimming','4 weeks consistent','First longer swim (new distance PR)','Noticeable stamina gain','8 weeks consistent \u2014 habit locked','Swim 500 m without stopping','Swim 1 km','6 months consistent','Swim 1.5 km','Teach someone a stroke','Swim 2 km','1 year consistent','Swim in open water safely, with supervision','Maintain consistency for 2 years']
});

function defaultLadderFor(subtype, detail){
  if (detail && DETAIL_LADDERS[subtype] && DETAIL_LADDERS[subtype][detail]){
    return [...DETAIL_LADDERS[subtype][detail]];
  }
  return LADDER_PRESETS[subtype] ? [...LADDER_PRESETS[subtype]] : LADDER_PRESETS.custom;
}

/* ═══ MILESTONE QUESTS ═══ */
function questFromPool(subtype, idx, skillName, detail){
  const gp = GEN_POOLS[subtype];
  if (gp){
    const arr = (gp.byDetail && gp.byDetail[detail]) || gp.list;
    return [{ text: `${skillName}: ${arr[(idx || 0) % arr.length]}`, xp: gp.xp }];
  }
  const pool = QUEST_POOLS[subtype];
  if (!pool) return null;
  const seed = idx || 0;
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  if (subtype === 'art'){
    const s = pool.s[seed % pool.s.length];
    const st = pool.st[(seed * 7 + 3) % pool.st.length];
    return [{ text: `${skillName}: Draw ${s} — ${st}`, xp: pool.xp }];
  }
  if (subtype === 'cooking'){
    const d = pool.d[seed % pool.d.length];
    return [{ text: `${skillName}: Cook ${d}`, xp: pool.xp }];
  }
  if (subtype === 'instrument'){
    const t = pool.t[seed % pool.t.length];
    return [{ text: `${skillName}: ${cap(t)}`, xp: pool.xp }];
  }
  if (subtype === 'publicspeaking'){
    const t = pool.t[seed % pool.t.length];
    return [
      { text: `${skillName}: Record a 2-min speech on "${t}"`, xp: pool.xp },
      { text: `${skillName}: Review yesterday\u2019s recording`, xp: 2 }
    ];
  }
  if (subtype === 'writing'){
    const s = pool.s[seed % pool.s.length];
    return [{ text: `${skillName}: Write 300–500 words on ${s}`, xp: pool.xp }];
  }
  if (subtype === 'coding'){
    const c = pool.c[seed % pool.c.length];
    return [
      { text: `${skillName}: 30 min — ${c}`, xp: pool.xp },
      { text: `${skillName}: Read one doc or tutorial page`, xp: 2 }
    ];
  }
  if (subtype === 'business'){
    const t = pool.t[seed % pool.t.length];
    return [
      { text: `${skillName}: ${cap(t)}`, xp: pool.xp },
      { text: `${skillName}: 30 min on the live business`, xp: 4 }
    ];
  }
  if (subtype === 'engineering'){
    const c = pool.c[seed % pool.c.length];
    return [
      { text: `${skillName}: ${cap(c)}`, xp: pool.xp },
      { text: `${skillName}: 30 min study on current topic`, xp: 4 }
    ];
  }
  if (subtype === 'language'){
    const t = pool.t[seed % pool.t.length];
    return [
      { text: `${skillName}: 10 new words — theme "${t}"`, xp: pool.xp },
      { text: `${skillName}: Practice "${t}" phrases out loud`, xp: 3 },
      { text: `${skillName}: 5 min listening`, xp: 2 }
    ];
  }
  if (subtype === 'reading'){
    const f = pool.f[seed % pool.f.length];
    return [
      { text: `${skillName}: Read 30 min — focus on ${f}`, xp: pool.xp },
      { text: `${skillName}: 3 sentences of notes`, xp: 2 }
    ];
  }
  return null;
}
function generateMilestoneQuests(skill, milestoneText, idx){
  if (skill.ladderKind === 'custom'){
    if (skill.customQuest) return [{ text: `${skill.name}: ${skill.customQuest}`, xp: 5 }];
    return [{ text: `${skill.name}: ${GENERIC_WORK_PROMPTS[(idx || 0) % GENERIC_WORK_PROMPTS.length]} \u2192 ${milestoneText}`, xp: 5 }];
  }
  const qs = generateMilestoneQuestsRaw(skill, milestoneText, idx);
  if (!qs || qs.length < 2) return qs;
  const sub = skill.subtype, det = skill.detail || '';
  const keepPair = sub === 'business' && ['Freelancing', 'Consulting', 'Content / creator', 'Local service'].includes(det);
  const mergeable = ['coding', 'engineering', 'publicspeaking', 'reading', 'language'].includes(sub) || (sub === 'business' && !keepPair);
  if (!mergeable) return qs;
  const prefix = skill.name + ': ';
  const strip = s => { s = s.indexOf(prefix) === 0 ? s.slice(prefix.length) : s; return s.charAt(0).toLowerCase() + s.slice(1); };
  const merged = { text: `${qs[0].text}, then ${strip(qs[1].text)}`, xp: qs[0].xp + qs[1].xp };
  return [merged].concat(qs.slice(2));
}
function generateMilestoneQuestsRaw(skill, milestoneText, idx){
  idx = idx || 0;
  const name = skill.name, sub = skill.subtype || 'custom', detail = skill.detail || '';
  if (sub === 'coding'){
    if (detail === 'Game development') return [
      { text: `${name}: 30 min on your game`, xp: 6 },
      { text: `${name}: Study one game design principle or play a reference critically`, xp: 2 }
    ];
    if (detail === 'Data science') return [
      { text: `${name}: 30 min on your data project`, xp: 6 },
      { text: `${name}: Read one paper or tutorial on a method`, xp: 2 }
    ];
    if (detail === 'Automation') return [
      { text: `${name}: Automate or refine one thing`, xp: 6 },
      { text: `${name}: Read one doc for a tool or API you use`, xp: 2 }
    ];
    if (detail === 'Mobile apps') return [
      { text: `${name}: 30 min on your app`, xp: 6 },
      { text: `${name}: Read one framework doc or tutorial page`, xp: 2 }
    ];
  }
  if (sub === 'business'){
    if (detail === 'Content / creator') return [
      { text: `${name}: Publish or post one piece`, xp: 5 },
      { text: `${name}: Engage with audience — reply to comments or messages`, xp: 3 }
    ];
    if (detail === 'E-commerce') return [
      { text: `${name}: 30 min product or store work`, xp: 5 },
      { text: `${name}: Research one customer or competitor`, xp: 3 }
    ];
    if (detail === 'Local service') return [
      { text: `${name}: Reach out to one potential customer`, xp: 5 },
      { text: `${name}: Improve the service or marketing`, xp: 3 }
    ];
    if (detail === 'Freelancing' || detail === 'Consulting') return [
      { text: `${name}: 1 potential client conversation`, xp: 5 },
      { text: `${name}: Deliver or improve your offer`, xp: 5 }
    ];
  }
  if (sub === 'mind'){
    const pick = (arr, off) => arr[((idx || 0) + (off || 0)) % arr.length];
    if (detail === 'Meditation') return [{ text: `${name}: ${pick(['5\u201310 min sit \u2014 watch the breath','5\u201310 min body scan, head to toes','5\u201310 min sit \u2014 count breaths from 1 to 10','5 min walking meditation, slow and mindful','5\u201310 min sit \u2014 notice the sounds around you','5 min loving-kindness: wish three people well','10 min sit \u2014 return to the breath each time you drift','5 min box breathing (4 in, 4 hold, 4 out, 4 hold)','5\u201310 min sit \u2014 notice thoughts without following them','5 min mindful drink or snack \u2014 slow, full attention','5\u201310 min sit \u2014 feel the weight of your body','3 min breathing space, then carry the calm into your day','5 min gratitude sit: recall three good things slowly','5\u201310 min sit \u2014 soften your jaw, shoulders and hands','5 min counting breaths backwards from 10','5\u201310 min sit in a new spot with fresh surroundings','10 min open awareness: no object of focus, just notice'])}`, xp: 2 }];
    if (detail === 'Journaling') return [{ text: `${name}: ${pick(['Write one page \u2014 no editing','Write three things that went well today and why','Write about something you are avoiding','Write a letter to your future self','Write about someone you are grateful for','List 10 ideas, good or bad, about anything','Describe your ideal day in detail','Write what is on your mind right now','Write about a small win from this week','Write about something you learned recently','Write about a worry, then one thing you can do about it','Describe a place where you feel calm','Write what you would tell your younger self','Write about what energises and drains you','Write about a decision you are facing and what each option means','Write about a person who shaped you','Write a list of things you are proud of','Write about a fear and what is behind it','Write about what you want more of in your life','Write down tomorrow\u2019s top three priorities and why'])}`, xp: 3 }];
    if (detail === 'Chess') return [
      { text: `${name}: ${pick(['15 min puzzles \u2014 forks and pins','15 min puzzles \u2014 mate in two','15 min puzzles \u2014 tactics mix','15 min puzzles \u2014 skewers and discovered attacks','15 min endgame puzzles','15 min puzzles \u2014 defend and counter','15 min puzzles \u2014 back-rank mates','15 min puzzles \u2014 trapped pieces','15 min puzzles \u2014 removing the defender','15 min endgame technique puzzles'])}`, xp: 3 },
      { text: `${name}: ${pick(['Play one focused game','Play one game and review your biggest mistake','Review a lost game for 10 minutes','Study one opening idea for 10 minutes','Play one slower game and think before each move','Replay a master game for 10 minutes','Play one blitz game and review a blunder','Study a classic checkmate pattern for 10 minutes','Solve a puzzle without moving the pieces','Analyse one game with an engine after you have tried yourself'], 2)}`, xp: 3 }
    ];
    if (detail === 'Deep work') return [{ text: `${name}: ${pick(['45-min focus block, phone away','45-min block on your hardest task first','60-min block with notifications off','Two 25-min blocks with a 5-min break','45-min block on one task, one tab only','90-min block with a stretch halfway','45-min block \u2014 write down what you will finish before you start','30-min block on the task you have been putting off','45-min block in a new location','50-min block, then a real break away from your desk','45-min block with a written goal and a written result','Two 45-min blocks with a walk in between','25-min sprint on your single most important task','60-min block with your phone in another room','45-min block planning, then 45-min block doing','20-min block just to start the thing you dread'])}`, xp: 4 }];
  }
  const poolQs = questFromPool(sub, idx, name, detail);
  if (poolQs) return poolQs;
  return [{ text: `${name}: ${milestoneText}`, xp: 5 }];
}
function ensureMilestoneQuests(skill){
  if (skill.type !== 'standard') return;
  if (!skill.milestoneQuests) skill.milestoneQuests = {};
  const idx = currentMilestoneIdx(skill);
  if (idx < 0) return;
  if (!skill.milestoneQuests[idx]){
    skill.milestoneQuests[idx] = generateMilestoneQuests(skill, skill.ladder[idx], idx).map(q => ({ id: newId(), text: q.text, xp: q.xp }));
  }
}

/* ═══ EXERCISE DERIVATION ═══ */
function getSTRTest(id, fallback){
  const vals = (state.statTestValues && state.statTestValues.STR) || {};
  const v = vals[id];
  if (v === undefined || v === null || v === '') return fallback;
  const n = parseFloat(v);
  return isNaN(n) ? fallback : n;
}
function goalOf(skill){
  const key = (skill && skill.config && skill.config.goal) || 'general';
  return FITNESS_GOALS[key] || FITNESS_GOALS.general;
}
function pickExerciseFromProgress(pattern, tier){
  const p = EXERCISE_PROGRESSIONS[pattern];
  if (!p || !p.l) return null;
  let chosen = p.l[0];
  for (const [minTier, name] of p.l){
    if (tier >= minTier && hasEquip(name)) chosen = [minTier, name];
  }
  return { name: chosen[1], tier: chosen[0] };
}
function effectiveRepBase(pattern, exerciseName, baseMax){
  const p = STR_PATTERNS[pattern];
  if (!p || !p.variations) return baseMax;
  const spec = STAT_TESTS.STR;
  for (const vid of p.variations){
    const t = spec.tests.find(x => x.id === vid);
    if (!t) continue;
    const labelBase = t.label.split(' (')[0].toLowerCase();
    if (exerciseName.toLowerCase().startsWith(labelBase.slice(0, 20))){
      const v = getSTRTest(vid, 0);
      if (v > 0) return v;
    }
  }
  return baseMax;
}
function deriveCalisthenicsPlan(skill){
  const strTier = state.stats.STR || 5;
  const goalKey = (skill && skill.config && skill.config.goal) || 'general';
  const goal = FITNESS_GOALS[goalKey] || FITNESS_GOALS.general;
  const budget = state.timeBudget || 30;
  const hasBar = (state.equipment||[]).includes('pullup_bar');
  const hasDipBars = (state.equipment||[]).includes('dip_bars');
  const hasWeights = (state.equipment || []).some(e => ['dumbbells', 'barbell', 'kettlebell'].includes(e));
  const vals = state.statTestValues.STR || {};
  const maxPushups = getSTRTest('pushups', 5);
  const maxSquats = getSTRTest('squats', 15);
  const maxPlank = getSTRTest('plank', 20);
  const maxDips = getSTRTest('dips', 0);
  const weightedDipKg = getSTRTest('weighted_dip_kg', 0);
  const maxPullups = getSTRTest('pullups', 0);
  const repFor = max => {
    const target = Math.round(max * goal.pct);
    return Math.max(goal.repRange[0], Math.min(goal.repRange[1], target));
  };
  const holdFor = sec => Math.max(goal.holdSec, Math.min(goal.holdSec + 30, Math.round(sec * 0.7)));
  const maxExercises = budget <= 15 ? 3 : budget <= 30 ? 4 : budget <= 45 ? 5 : 6;
  const bp = k => (skill && skill.tierBump && skill.tierBump[k]) || 0;
  const pushTier = (patternTier('push_h', vals) ?? strTier) + bp('push_h');
  const squatTier = (patternTier('squat', vals) ?? strTier) + bp('squat');
  const coreTier = (patternTier('core', vals) ?? strTier) + bp('core');
  const pullTierRaw = (patternTier('pull', vals) ?? strTier) + bp('pull');
  const pullTier = hasBar ? pullTierRaw : Math.min(pullTierRaw, 17);
  const dipTierRaw = (patternTier('dip', vals) ?? strTier) + bp('dip');
  let effectiveDipTier = dipTierRaw;
  if (!hasDipBars) effectiveDipTier = Math.min(effectiveDipTier, 17);
  else if (!hasWeights) effectiveDipTier = Math.min(effectiveDipTier, 35);
  const vpushTier = (pushVTier(vals) ?? strTier) + bp('push_v');
  const push = pickExerciseFromProgress('push_h', pushTier);
  const squat = pickExerciseFromProgress('squat', squatTier);
  const core = pickExerciseFromProgress('core', coreTier);
  const vpush = vpushTier >= 18 ? pickExerciseFromProgress('push_v', vpushTier) : null;
  const pull = pickExerciseFromProgress('pull', pullTier);
  const plan = [];
  if (push) plan.push({ name: push.name, sets: goal.sets, reps: repFor(effectiveRepBase('push_h', push.name, maxPushups)), unit: 'reps' });
  if (squat) plan.push({ name: squat.name, sets: goal.sets, reps: repFor(effectiveRepBase('squat', squat.name, maxSquats)), unit: 'reps' });
  if (vpush) plan.push({ name: vpush.name, sets: goal.sets, reps: Math.max(3, repFor(maxPushups)), unit: 'reps' });
  if (pull) plan.push({ name: pull.name, sets: goal.sets, reps: Math.max(2, repFor(effectiveRepBase('pull', pull.name, maxPullups || 5))), unit: 'reps' });
  if (core) plan.push({ name: core.name, sets: goal.holdSets, reps: holdFor(maxPlank), unit: 'sec' });
  const effectiveDipsMax = maxDips > 0 ? maxDips : (weightedDipKg > 0 ? 8 : 0);
  if (effectiveDipsMax > 0){
    let dipName;
    if (hasDipBars){
      const dp = pickExerciseFromProgress('dip', effectiveDipTier);
      dipName = dp ? dp.name : 'Parallel bar dips';
    } else {
      dipName = 'Chair dips';
    }
    plan.push({ name: dipName, sets: goal.sets, reps: repFor(effectiveDipsMax), unit: 'reps' });
  }
  plan.push({ name: 'Hollow hold (isometric)', sets: goal.holdSets, reps: goal.holdSec, unit: 'sec' });
  plan.push({ name: 'Wall sit (isometric)', sets: goal.holdSets, reps: goal.holdSec, unit: 'sec' });
  return plan.slice(0, maxExercises + 1);
}
function deriveWeightliftingPlan(skill){
  const cfg = skill.config || {};
  const goalKey = cfg.goal || 'strength';
  const goal = FITNESS_GOALS[goalKey] || FITNESS_GOALS.general;
  const lifts = cfg.lifts || ['Squat','Deadlift','Bench press'];
  const weights = cfg.weights || {};
  const budget = state.timeBudget || 30;
  let sets, reps, pct;
  if (goalKey === 'strength'){ sets = 5; reps = 5; pct = 0.85; }
  else if (goalKey === 'hypertrophy'){ sets = 4; reps = 10; pct = 0.7; }
  else if (goalKey === 'endurance'){ sets = 3; reps = 18; pct = 0.55; }
  else { sets = 3; reps = 10; pct = 0.65; }
  if (budget <= 15 && sets > 3) sets = 3;
  const plan = [];
  const nLifts = budget <= 30 ? 3 : 4;
  const rot = lifts.length ? (skill.workoutsCompleted || 0) % lifts.length : 0;
  const rotated = lifts.slice(rot).concat(lifts.slice(0, rot));
  rotated.slice(0, nLifts).forEach(lift => {
    const w = weights[lift.toLowerCase().replace(/\s+/g,'_')] || weights[lift] || 0;
    if (w > 0){
      const load = Math.round(w * pct / 2.5) * 2.5;
      plan.push({ name: `${lift} (${fmtW(load)})`, sets, reps, unit: 'reps' });
    } else {
      plan.push({ name: lift, sets, reps, unit: 'reps' });
    }
  });
  if ((state.equipment||[]).includes('pullup_bar')){
    plan.push({ name: 'Dead hang (isometric)', sets: goal.holdSets, reps: goal.holdSec, unit: 'sec' });
  } else {
    plan.push({ name: 'Plank (isometric)', sets: goal.holdSets, reps: goal.holdSec, unit: 'sec' });
  }
  return plan;
}
const CARDIO_DETAILS = ['Running', 'Walking', 'Cycling', 'Swimming'];
function runBaseKm(target){ return { '5k':3, '10k':5, 'half':8, 'marathon':10 }[target] || 3; }
function runCapKm(target){ return { '5k':5, '10k':8, 'half':14, 'marathon':24 }[target] || 5; }
function cardioBaseKm(skill){
  const d = skill.detail;
  if (d === 'Walking') return 2; if (d === 'Cycling') return 8; if (d === 'Swimming') return 0.4;
  return runBaseKm((skill.config && skill.config.target) || '5k');
}
function cardioCapKm(skill){
  const d = skill.detail;
  if (d === 'Walking') return 8; if (d === 'Cycling') return 40; if (d === 'Swimming') return 2;
  return runCapKm((skill.config && skill.config.target) || '5k');
}
function distUnitLabel(skill){ return skill.detail === 'Swimming' ? (isImp() ? 'yd' : 'm') : dUnit(); }
function distToDisp(skill, km){ if (skill.detail === 'Swimming') return Math.round(km * (isImp() ? 1093.61 : 1000)); return dispD(km); }
function distFromDisp(skill, v){ if (skill.detail === 'Swimming') return Math.round(v / (isImp() ? 1093.61 : 1000) * 10000) / 10000; return Math.round(fromDispD(v) * 1000) / 1000; }
function fmtDist(skill, km){
  if (skill.detail === 'Swimming'){ const v = isImp() ? Math.round(km * 1093.61 / 25) * 25 : Math.round(km * 1000 / 25) * 25; return v + ' ' + distUnitLabel(skill); }
  return dispD(km) + ' ' + dUnit();
}
function deriveCardioPlan(skill){
  const cfg = skill.config || {};
  const goalKey = cfg.goal || 'endurance';
  const det = skill.detail;
  const plan = [];
  let km = cardioBaseKm(skill);
  const recent = (skill.runs || []).filter(r => r.km > 0 && daysSinceDate(r.d) !== null && daysSinceDate(r.d) <= 21);
  if (recent.length >= 2){
    const last = recent.slice(-3);
    const typical = last.reduce((a, r) => a + r.km, 0) / last.length;
    const step = det === 'Swimming' ? 0.05 : 0.5;
    km = Math.min(cardioCapKm(skill), Math.max(km, Math.ceil(typical * 1.08 / step) * step));
  }
  if (det === 'Walking'){
    plan.push({ name: `Brisk walk ${fmtDist(skill, km)}`, sets: 1, reps: 1, unit: 'run' });
    plan.push({ name: 'Easy cool-down stroll \u2014 5 min', sets: 1, reps: 1, unit: 'run' });
    plan.push({ name: 'Calf raise hold (isometric)', sets: 3, reps: 30, unit: 'sec' });
    return plan;
  }
  if (det === 'Cycling'){
    plan.push({ name: `Easy ride ${fmtDist(skill, km)}`, sets: 1, reps: 1, unit: 'run' });
    plan.push({ name: goalKey === 'endurance' ? 'Long steady ride \u2014 conversational pace' : (goalKey === 'strength' || goalKey === 'hypertrophy') ? 'Hill repeats \u2014 5 \u00D7 1 min hard' : 'Intervals \u2014 5 \u00D7 2 min hard', sets: 1, reps: 1, unit: 'run' });
    plan.push({ name: 'Wall sit (isometric)', sets: 3, reps: 30, unit: 'sec' });
    return plan;
  }
  if (det === 'Swimming'){
    plan.push({ name: `Easy swim ${fmtDist(skill, km)}`, sets: 1, reps: 1, unit: 'run' });
    plan.push({ name: 'Technique drills \u2014 4 \u00D7 50 m', sets: 1, reps: 1, unit: 'run' });
    plan.push({ name: 'Kick set \u2014 4 \u00D7 50 m', sets: 1, reps: 1, unit: 'run' });
    return plan;
  }
  plan.push({ name: `Easy run ${fmtDist(skill, km)}`, sets: 1, reps: 1, unit: 'run' });
  if (goalKey === 'endurance'){
    plan.push({ name: 'Long easy run \u2014 nasal breathing only', sets: 1, reps: 1, unit: 'run' });
  } else if (goalKey === 'strength' || goalKey === 'hypertrophy'){
    plan.push({ name: 'Hill sprints \u2014 6 \u00D7 20 s hard', sets: 1, reps: 1, unit: 'run' });
  } else {
    plan.push({ name: 'Intervals \u2014 4 \u00D7 400 m', sets: 1, reps: 1, unit: 'run' });
  }
  plan.push({ name: 'Calf raise hold (isometric)', sets: 3, reps: 30, unit: 'sec' });
  return plan;
}
function mixedSessionType(skill){
  const days = ((skill.plan && skill.plan.workoutDays) || []).slice().sort((x, y) => x - y);
  let idx = days.indexOf(new Date().getDay());
  if (idx < 0) idx = skill.workoutsCompleted || 0;
  return ['strength', 'cardio', 'mobility'][idx % 3];
}
function deriveMixedPlan(skill){
  const type = mixedSessionType(skill);
  if (type === 'strength') return deriveCalisthenicsPlan(skill).slice(0, 4);
  if (type === 'mobility') return deriveFlowPlan({ detail: 'Yoga', level: skill.level }).slice(0, 5);
  return [
    { name:'Jumping jacks', sets:3, reps:40, unit:'sec' },
    { name:'High knees', sets:3, reps:30, unit:'sec' },
    { name:'Burpees', sets:3, reps:8, unit:'reps' },
    { name:'Mountain climbers', sets:3, reps:30, unit:'sec' },
    { name:'Skater hops', sets:3, reps:20, unit:'reps' }
  ];
}
const SWAP_GROUPS = [
  ['Wall pushups','Incline pushups','Knee pushups','Standard pushups','Wide-grip pushups','Diamond pushups'],
  ['Chair-assisted squats','Bodyweight squats','Deep full-ROM squats','Tempo squats (3s down)','Bulgarian split squats','Cossack squats'],
  ['Incline table rows','Table rows','Negative pull-ups','Band-assisted pull-ups','Chin-ups','Standard pull-ups'],
  ['Plank','Side plank','Hollow hold','Dead bug'],
  ['Squat','Front squat','Goblet squat'],
  ['Bench press','Dumbbell bench press','Pushups'],
  ['Deadlift','Romanian deadlift','Hip thrust'],
  ['Overhead press','Dumbbell shoulder press','Pike pushups'],
  ['Dead hang (isometric)','Plank (isometric)']
];

/* ═══ EQUIPMENT REQUIREMENTS ═══ */
function equipNeeds(name){
  const n = String(name).toLowerCase();
  if (/band-assisted/.test(n)) return ['pullup_bar', 'bands'];
  if (/pull-?up|chin-?up|dead hang/.test(n)) return ['pullup_bar'];
  if (/parallel bar dips|weighted dips/.test(n)) return ['dip_bars'];
  if (/goblet|dumbbell/.test(n)) return [['dumbbells', 'kettlebell']];
  if (/^(squat|front squat|deadlift|romanian deadlift|bench press|overhead press)$/.test(n.replace(/\s*\(.*\)\s*$/, ''))) return [['barbell']];
  if (/hip thrust/.test(n)) return [['barbell', 'dumbbells', 'kettlebell']];
  return [];
}
function hasEquip(name){
  const have = state.equipment || [];
  return equipNeeds(name).every(r => Array.isArray(r) ? r.some(x => have.includes(x)) : have.includes(r));
}
function swapOptionsFor(e){
  const g = swapGroupFor(exBase(e.name)); if (!g) return [];
  const cur = exBase(e.name).toLowerCase(), orig = (e.origBase || '').toLowerCase();
  return g.filter(x => hasEquip(x) || x.toLowerCase() === cur || x.toLowerCase() === orig);
}

function splitName(name){ const m = String(name).match(/^(.*?)(\s*\(.*\))?$/); return { base: m[1].trim(), suffix: m[2] || '' }; }
function swapGroupFor(base){ return SWAP_GROUPS.find(g => g.some(x => x.toLowerCase() === base.toLowerCase())); }
function deloadActive(skill){
  if (state.noDeload) return false;
  if (!skill || skill.subtype !== 'fitness' || !['Calisthenics','Weightlifting','Mixed fitness'].includes(skill.detail)) return false;
  const counts = {}; (skill.workoutDates || []).forEach(d => { const w = weekStartOf(d); counts[w] = (counts[w] || 0) + 1; });
  let w = addDaysStr(weekStartOf(today()), -7), prior = 0;
  while (counts[w] >= 2 && prior < 60){ prior++; w = addDaysStr(w, -7); }
  return prior > 0 && prior % 4 === 0;
}
function deriveExercisesRaw(skill){
  if (skill.subtype === 'fitness'){
    if (skill.detail === 'Weightlifting') return deriveWeightliftingPlan(skill);
    if (CARDIO_DETAILS.includes(skill.detail)) return deriveCardioPlan(skill);
    if (skill.detail === 'Yoga' || skill.detail === 'Pilates') return deriveFlowPlan(skill);
    if (skill.detail === 'Mixed fitness') return deriveMixedPlan(skill);
  }
  return deriveCalisthenicsPlan(skill);
}
function deriveExercisesForSkill(skill){
  const list = deriveExercisesRaw(skill).map(e => Object.assign({}, e));
  const sw = skill.swaps || {};
  list.forEach(e => { const p = splitName(e.name); e.origBase = p.base; if (sw[p.base] && hasEquip(sw[p.base])) e.name = sw[p.base] + p.suffix; });
  if (deloadActive(skill)) list.forEach(e => { if (e.unit !== 'run') e.sets = Math.max(1, Math.ceil(e.sets * 0.6)); });
  return list;
}
function deriveFlowPlan(skill){
  const budget = state.timeBudget || 30;
  const lvl = skill.level || 1;
  const max = budget <= 15 ? 4 : budget <= 30 ? 6 : 8;
  let list;
  if (skill.detail === 'Yoga'){
    list = [
      { name:'Cat-cow', sets:2, reps:8, unit:'reps' },
      { name:'Downward dog hold', sets:3, reps:30, unit:'sec' },
      { name:'Low lunge hold (each side)', sets:2, reps:30, unit:'sec' },
      { name:'Warrior II hold (each side)', sets:2, reps:30, unit:'sec' },
      { name:'Sun salutation flow', sets:3, reps:5, unit:'reps' },
      { name:'Child\u2019s pose hold', sets:2, reps:45, unit:'sec' }
    ];
    if (lvl >= 10) list.splice(4, 0, { name:'Chair pose hold', sets:3, reps:30, unit:'sec' }, { name:'Tree pose hold (each side)', sets:2, reps:30, unit:'sec' });
    if (lvl >= 20) list.splice(5, 0, { name:'Crow pose attempts', sets:3, reps:15, unit:'sec' }, { name:'Wheel pose hold', sets:2, reps:20, unit:'sec' });
    list.push({ name:'Seated forward fold hold', sets:2, reps:45, unit:'sec' });
  } else {
    list = [
      { name:'Pilates hundred', sets:1, reps:100, unit:'reps' },
      { name:'Roll-up', sets:2, reps:8, unit:'reps' },
      { name:'Single-leg stretch', sets:2, reps:10, unit:'reps' },
      { name:'Glute bridge', sets:2, reps:12, unit:'reps' },
      { name:'Side-lying leg lift (each side)', sets:2, reps:12, unit:'reps' },
      { name:'Forearm plank hold', sets:3, reps:30, unit:'sec' }
    ];
    if (lvl >= 10) list.splice(3, 0, { name:'Criss-cross', sets:2, reps:16, unit:'reps' }, { name:'Swimming hold', sets:3, reps:20, unit:'sec' });
    if (lvl >= 20) list.splice(4, 0, { name:'Teaser', sets:2, reps:6, unit:'reps' });
  }
  return list.slice(0, max);
}

/* ═══ SKILL SUGGESTIONS ═══ */

/* ═══ SKILL NAMES & DESCRIPTIONS ═══ */
const SKILL_NAME_MAP = {
  reading: { 'Both':'Reading', 'Non-fiction':'Non-fiction reading', 'Fiction':'Fiction reading', 'Business':'Business reading', 'Science':'Science reading', 'History':'History reading', 'Philosophy':'Philosophy reading' },
  writing: { 'Non-fiction':'Non-fiction writing', 'Fiction':'Fiction writing', 'Essays':'Essay writing', 'Memoir':'Memoir writing', 'Technical':'Technical writing' },
  study: { 'Other subject':'Study' },
  cooking: { 'Everyday':'Everyday cooking', 'Specific cuisine':'Cuisine cooking', 'Professional':'Professional cooking' },
  publicspeaking: { 'Work presentations':'Presentations', 'Debate':'Debating', 'Teaching':'Teaching', 'Content creation':'Speaking for content' },
  sleep: { 'Sleep routine':'Better sleep' },
  language: { 'Other':'Language' },
  custom: { 'Other':'My skill' }
};
const SUG_DESC = {
  fitness:'Training plans that grow with you, with rest days, set tracking and progression.',
  nutrition:'Build healthier eating habits, with optional weight tracking.',
  sleep:'Build a steady bedtime and sleep routine, and track hours slept.',
  mind:'Calm, focus and clarity: meditation, journaling, chess or deep work.',
  digital:'Spend less time on screens and more time on what matters to you.',
  money:'Save, budget, pay off debt or start investing, with a savings tracker.',
  language:'Learn a language from first words to fluency, with a spaced-repetition vocab trainer.',
  reading:'Read more and finish books, with a tracker for each book.',
  writing:'Write a book or regular pieces, with a daily word target.',
  study:'Learn a subject or revise for an exam with focused study routines.',
  instrument:'Learn an instrument with practice routines, a metronome and a tuner.',
  art:'Draw, paint or take photos, with progress photos to see your growth.',
  cooking:'Cook better meals, save your recipes and learn techniques.',
  outdoors:'Spend more time outside: walks, gardening or hiking.',
  connection:'Invest in the people who matter: family, friends and community.',
  publicspeaking:'Speak with more confidence, with a record-and-review routine.',
  coding:'A general path from your first line of code to shipping a project.',
  business:'A general path from idea to first customers and steady income.',
  custom:'Dance, sports and anything else you want to get better at.'
};
const OPT_DESC = {
  'fitness|Calisthenics':'Bodyweight strength. Pushups, squats, pulls and core.',
  'fitness|Weightlifting':'Barbell and dumbbell lifts with automatic progression.',
  'fitness|Running':'Easy runs that lengthen gradually toward a 5k, 10k or more.',
  'fitness|Walking':'Brisk walks that lengthen gradually. No equipment.',
  'fitness|Cycling':'Easy rides and intervals that build distance gradually.',
  'fitness|Swimming':'Easy swims and technique drills in metres or yards.',
  'fitness|Yoga':'Poses and flows for flexibility, balance and calm.',
  'fitness|Pilates':'Controlled core and mobility work.',
  'fitness|Mixed fitness':'Rotates strength, cardio and mobility sessions.',
  'nutrition|Eat healthier':'More vegetables, water and home cooking.',
  'nutrition|Lose weight':'Small daily habits plus a weight log that tracks the trend.',
  'nutrition|Meal prep':'Plan, shop and prepare meals ahead of the week.',
  'money|Build savings':'Grow an emergency fund toward milestones from \u00A325 up.',
  'money|Budgeting':'Know where your money goes and plan it.',
  'money|Pay off debt':'List, prioritise and clear what you owe.',
  'money|Investing basics':'Learn the fundamentals before you invest.',
  'digital|Less social media':'Cut down on scrolling and notifications.',
  'digital|Phone-free time':'Protect blocks of the day from your phone.',
  'digital|Digital detox':'Longer breaks from screens, building up gradually.',
  'outdoors|Time outside':'Get outside every day.',
  'outdoors|Gardening':'Grow plants from seed to harvest.',
  'outdoors|Hiking':'Build up trail distance and ascent.',
  'connection|Family time':'Time together, device-free.',
  'connection|Friendships':'Reach out, meet up and keep friendships alive.',
  'connection|Volunteering':'Give time to a cause you care about.',
  'study|Exam revision':'Past papers, timetables and recall practice.',
  'study|Other subject':'Any subject you want to learn.',
  'coding|Learn to code':'One general path. Deeper paths are planned as expansion packs.',
  'business|Side project or business':'One general path. Deeper paths are planned as expansion packs.',
  'custom|Other':'Name anything you want to get better at.'
};
function skillPickerHtml(attr){
  return SKILL_SUGGESTIONS.map(sug => `<details style="margin-bottom:8px"><summary>${esc(sug.label)}</summary>
    <div class="small dim" style="padding:0 14px 8px">${esc(SUG_DESC[sug.id] || '')}</div>
    ${sug.options.map(opt => { const od = OPT_DESC[sug.id + '|' + opt]; return `<div class="tier-row" ${attr}="${sug.id}|${esc(opt)}"><div class="tier-desc">${esc(opt)}${od ? `<div class="small dim">${esc(od)}</div>` : ''}</div></div>`; }).join('')}
  </details>`).join('');
}

const SKILL_SUGGESTIONS = [
  { id:'fitness', label:'Fitness & movement', options:['Calisthenics','Weightlifting','Running','Walking','Cycling','Swimming','Yoga','Pilates','Mixed fitness'], subtype:'fitness' },
  { id:'nutrition', label:'Healthy eating', options:['Eat healthier','Lose weight','Meal prep'], subtype:'nutrition' },
  { id:'sleep', label:'Better sleep', options:['Sleep routine'], subtype:'sleep' },
  { id:'mind', label:'Mind & focus', options:['Meditation','Journaling','Chess','Deep work'], subtype:'mind' },
  { id:'digital', label:'Digital wellbeing', options:['Less social media','Phone-free time','Digital detox'], subtype:'digital' },
  { id:'money', label:'Money & saving', options:['Build savings','Budgeting','Pay off debt','Investing basics'], subtype:'money' },
  { id:'language', label:'Learn a language', options:['Spanish','French','German','Italian','Japanese','Mandarin','Arabic','Portuguese','Dutch','Other'], subtype:'language' },
  { id:'reading', label:'Read more', options:['Non-fiction','Fiction','Both','Business','Science','History','Philosophy'], subtype:'reading' },
  { id:'writing', label:'Write a book', options:['Non-fiction','Fiction','Essays','Memoir','Technical'], subtype:'writing' },
  { id:'study', label:'Study a subject', options:['Maths','Science','Engineering','Exam revision','Other subject'], subtype:'study' },
  { id:'instrument', label:'Learn an instrument', options:['Guitar','Piano','Drums','Bass','Violin','Ukulele'], subtype:'instrument' },
  { id:'art', label:'Art & photography', options:['Drawing','Painting','Digital art','Sculpture','Photography'], subtype:'art' },
  { id:'cooking', label:'Cooking', options:['Everyday','Baking','Specific cuisine','Professional'], subtype:'cooking' },
  { id:'outdoors', label:'Outdoors & nature', options:['Time outside','Gardening','Hiking'], subtype:'outdoors' },
  { id:'connection', label:'Family & friends', options:['Family time','Friendships','Volunteering'], subtype:'connection' },
  { id:'publicspeaking', label:'Public speaking', options:['Work presentations','Debate','Teaching','Content creation'], subtype:'publicspeaking' },
  { id:'coding', label:'Learn to code', options:['Learn to code'], subtype:'coding' },
  { id:'business', label:'Side project or business', options:['Side project or business'], subtype:'business' },
  { id:'custom', label:'Dance, sport or other', options:['Dance','Climbing','Martial arts','Football','Tennis','Other'], subtype:'custom' }
];
function smartSkillName(sug, detail){
  if (!detail) return sug.label || 'New skill';
  if (typeof SKILL_NAME_MAP !== 'undefined' && SKILL_NAME_MAP[sug.id] && SKILL_NAME_MAP[sug.id][detail]) return SKILL_NAME_MAP[sug.id][detail];
  const generic = ['not decided yet','not sure yet','other','new'];
  if (generic.includes(String(detail).toLowerCase().trim())) return sug.label || 'Skill';
  return detail;
}
function defaultGoalFor(detail){
  if (detail === 'Weightlifting') return 'strength';
  if (detail === 'Running' || detail === 'Walking' || detail === 'Cycling' || detail === 'Swimming') return 'endurance';
  return 'general';
}
function makeSkillFromTemplate(sug, detail, config){
  config = config || {};
  const subtype = sug.subtype || 'custom';
  let name = (config && config.customName) ? config.customName : smartSkillName(sug, detail);
  if (typeof state !== 'undefined' && state && Array.isArray(state.skills)){
    const base = name; let n = 2;
    while (state.skills.some(x => x.name === name)) name = base + ' ' + (n++);
  }
  const isWorkout = subtype === 'fitness' && ['Calisthenics','Weightlifting','Running','Walking','Cycling','Swimming','Yoga','Pilates','Mixed fitness'].includes(detail);
  const workoutDays = Array.isArray(config.workoutDays) ? config.workoutDays : [1,3,5];
  const attemptDay = config.attemptDay !== undefined ? config.attemptDay : null;
  const cardioEnabled = config.cardioEnabled === true;
  const goal = config.goal || defaultGoalFor(detail);
  const skill = {
    id: newId(), name, subtype, detail: detail || '', status: '',
    active: true, level: 1, xp: 0,
    ladder: defaultLadderFor(subtype, detail), ladderDone: [], ladderEarned: [],
    ladderXpLogs: {}, ladderLogIds: {}, ladderPreticked: [], ladderAuto: {},
    workoutsSinceAttempt: 0, workoutsCompleted: 0, workoutDates: [], attemptCount: 0,
    milestoneQuests: {}, exLog: {}, runs: [], vocab: [], books: [], wordLog: {}, progDates: {}, swaps: {}, mode: 'focus',
    type: isWorkout ? 'workout' : 'standard',
    config: Object.assign({}, config, { goal }),
    plan: isWorkout ? { workoutDays, attemptDay, cardioEnabled } : null
  };
  if (!isWorkout) ensureMilestoneQuests(skill);
  return skill;
}

/* ═══ STATE ═══ */
const KEY = 'the-system-v4';
const DEFAULT_STATS = { STR: 5, AGI: 5, VIT: 5, INT: 5, PER: 1 };
function defaultState(){
  return {
    v: 30, onboarded: false, name: '', totalXP: 0,
    telos: '',
    stats: { ...DEFAULT_STATS }, statDates: {},
    statTestValues: { STR:{}, AGI:{}, VIT:{}, INT:{}, PER:{} },
    statTestHistory: {},
    statActiveRoutes: { INT: {}, PER: {} },
    skills: [], streak: 0, lastComplete: null,
    quests: {}, log: [], titles: [], titleDates: {},
    equipment: [],
    equipmentWeights: { dumbbell: 0, barbell: 0, kettlebell: 0 },
    equipmentConfigured: false,
    timeBudget: 30,
    startedAt: null,
    paused: false,
    committedUntil: '', commitmentUnlockedDate: '',
    lastOpenedDate: '',
    dailyBasics: {},
    firsts: [],
    lastPlayerLevel: 1, lastPlayerRank: 'E',
    focusSessions: [],
    focusSettings: { focus: 25, short: 5, long: 15, sessionsUntilLong: 4, autoStartBreaks: false, autoStartFocus: false, soundOn: true, vibrateOn: true },
    habits: [],
    reflections: [],
    weeklyReviewNotes: {},
    records: {},
    theme: 'default',
    streakMisses: 0
  };
}
let state = load();
function load(){
  try {
    const raw = localStorage.getItem(KEY) || localStorage.getItem('the-system-v3') || localStorage.getItem('the-system-v2');
    if (!raw) return defaultState();
    const parsed = Object.assign(defaultState(), JSON.parse(raw));
    if (!parsed.statTestValues) parsed.statTestValues = { STR:{}, AGI:{}, VIT:{}, INT:{}, PER:{} };
    if (!parsed.statTestHistory) parsed.statTestHistory = {};
    if (!parsed.statActiveRoutes) parsed.statActiveRoutes = { INT: {}, PER: {} };
    if (!Array.isArray(parsed.focusSessions)) parsed.focusSessions = [];
    if (!parsed.focusSettings) parsed.focusSettings = { focus:25, short:5, long:15, sessionsUntilLong:4, autoStartBreaks:false, autoStartFocus:false, soundOn:true, vibrateOn:true };
    if (!Array.isArray(parsed.habits)) parsed.habits = [];
    if (!Array.isArray(parsed.reflections)) parsed.reflections = [];
    if (!parsed.weeklyReviewNotes) parsed.weeklyReviewNotes = {};
    if (!Array.isArray(parsed.equipment)) parsed.equipment = [];
    if (!parsed.equipmentWeights) parsed.equipmentWeights = { dumbbell:0, barbell:0, kettlebell:0 };
    if (!parsed.dailyBasics) parsed.dailyBasics = {};
    if (!parsed.firsts) parsed.firsts = [];
    if (!parsed.records) parsed.records = {};
    if (!parsed.theme) parsed.theme = 'default';
    if (parsed.streakMisses === undefined) parsed.streakMisses = 0;
    if (!parsed.titleDates) parsed.titleDates = {};
    if (!parsed.startedAt){
      const dates = (parsed.log||[]).map(e=>e.date).filter(Boolean).sort();
      parsed.startedAt = dates[0] || today();
    }
    if (parsed.skills) parsed.skills.forEach(migrateSkill);
    ['STR','AGI','VIT','INT','PER'].forEach(k => {
      if ((!parsed.statTestHistory[k] || parsed.statTestHistory[k].length === 0)
          && parsed.statDates[k]
          && Object.keys(parsed.statTestValues[k] || {}).length > 0){
        parsed.statTestHistory[k] = [{
          date: parsed.statDates[k],
          values: JSON.parse(JSON.stringify(parsed.statTestValues[k])),
          stat: parsed.stats[k]
        }];
      }
    });
    parsed.lastPlayerLevel = levelFromXP(parsed.totalXP || 0);
    parsed.lastPlayerRank = rankOf(parsed.lastPlayerLevel);
    return parsed;
  } catch(e){
    console.error(e);
    try { const bad = localStorage.getItem(KEY); if (bad) localStorage.setItem('the-system-corrupt', bad); } catch(_){}
    if (!window.__loadRetry){
      window.__loadRetry = true;
      try {
        const arr = JSON.parse(localStorage.getItem(SNAP_KEY) || '[]');
        for (const s of arr){ try { JSON.parse(s.raw); localStorage.setItem(KEY, s.raw); window.__restoredSnap = s.d; return load(); } catch(_){} }
      } catch(_){}
    }
    return defaultState();
  }
}
function migrateSkill(s){
  s.pathMode = s.pathMode || 'guided';
  s.ladderKind = s.ladderKind || 'guided';
  if (!s.subtype){ s.subtype = 'custom'; s.detail = s.detail || s.name || ''; }
  s.ladder = s.ladder || defaultLadderFor(s.subtype, s.detail);
  s.ladderDone = s.ladderDone || [];
  s.ladderEarned = s.ladderEarned || [];
  s.ladderXpLogs = s.ladderXpLogs || {};
  s.ladderLogIds = s.ladderLogIds || {};
  s.ladderPreticked = s.ladderPreticked || [...s.ladderDone];
  s.ladderAuto = s.ladderAuto || {};
  s.milestoneQuests = s.milestoneQuests || {};
  s.workoutsSinceAttempt = s.workoutsSinceAttempt || 0;
  s.workoutsCompleted = s.workoutsCompleted || 0;
  s.attemptCount = s.attemptCount || 0;
  s.workoutDates = s.workoutDates || [];
  s.config = s.config || {};
  if (s.plan && s.plan.cardioEnabled === undefined){ s.plan.cardioEnabled = (s.cardioEnabled === true); }
  if (s.subtype === 'fitness' && !s.config.goal){ s.config.goal = defaultGoalFor(s.detail); }
  if (s.subtype === 'fitness' && (s.detail === 'Yoga' || s.detail === 'Pilates') && s.type !== 'workout'){
    s.type = 'workout'; s.config.goal = 'general';
    s.plan = s.plan || { workoutDays: [1,3,5], attemptDay: null, cardioEnabled: false };
  }
  s.exLog = s.exLog || {}; s.runs = s.runs || []; s.vocab = s.vocab || []; s.books = s.books || []; s.wordLog = s.wordLog || {}; s.progDates = s.progDates || {};
  if (s.subtype && s.detail && DETAIL_LADDERS[s.subtype] && DETAIL_LADDERS[s.subtype][s.detail] && (!s.ladderDone || s.ladderDone.length === 0)){
    s.ladder = [...DETAIL_LADDERS[s.subtype][s.detail]];
  }
  recalcMilestoneXP(s);
  return s;
}
function updateRecords(){
  if (!state.records) state.records = {};
  const t = today();
  if (state.streak > (state.records.longestStreak || 0)) state.records.longestStreak = state.streak;
  const todayXP = (state.log || []).filter(e => e.date === t).reduce((a,e) => a + (e.xp || 0), 0);
  if (todayXP > (state.records.bestDayXP || 0)) state.records.bestDayXP = todayXP;
  const weekAgo = dateOffset(-6);
  const weekXP = (state.log || []).filter(e => e.date >= weekAgo).reduce((a,e) => a + (e.xp || 0), 0);
  if (weekXP > (state.records.bestWeekXP || 0)) state.records.bestWeekXP = weekXP;
  const todayFocus = (state.focusSessions || []).filter(s => s.date === t && s.mode === 'focus').reduce((a,b) => a + b.minutes, 0);
  if (todayFocus > (state.records.bestFocusDay || 0)) state.records.bestFocusDay = todayFocus;
  const weekFocus = (state.focusSessions || []).filter(s => s.date >= weekAgo && s.mode === 'focus').reduce((a,b) => a + b.minutes, 0);
  if (weekFocus > (state.records.bestFocusWeek || 0)) state.records.bestFocusWeek = weekFocus;
}

/* ═══ SAFE SAVING ═══ */
let _saveFailed = false;
function hideSaveWarning(){ const e = document.getElementById('save-warn'); if (e) e.remove(); }
function showSaveWarning(err){
  console.error('Save failed', err);
  if (document.getElementById('save-warn')) return;
  const el = document.createElement('div');
  el.id = 'save-warn'; el.setAttribute('role', 'alert');
  el.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:9999;background:#7a1f1f;color:#fff;padding:10px 12px;font-size:13px;line-height:1.4;box-shadow:0 2px 12px rgba(0,0,0,.5)';
  el.innerHTML = '<b>Your latest progress could not be saved on this device.</b> Storage may be full or blocked by the browser. Export a backup now so nothing is lost.<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap"><button id="sw-export" style="flex:1;min-height:38px">Export backup</button><button id="sw-free" style="flex:1;min-height:38px">Free up space</button><button id="sw-hide" style="min-height:38px">Hide</button></div>';
  document.body.appendChild(el);
  document.getElementById('sw-export').onclick = () => { try { exportBackup(); } catch(e){ console.error(e); } };
  document.getElementById('sw-free').onclick = () => {
    let freed = false;
    try { if (localStorage.getItem(SNAP_KEY)){ localStorage.removeItem(SNAP_KEY); freed = true; } } catch(e){}
    try { if (localStorage.getItem('the-system-corrupt')){ localStorage.removeItem('the-system-corrupt'); freed = true; } } catch(e){}
    const ok = persistState();
    showToast(ok ? 'Saved. Old restore points were cleared.' : (freed ? 'Cleared restore points, but saving still fails. Export a backup.' : 'Nothing to clear. Export a backup.'), ok ? 'var(--ok)' : 'var(--danger)');
  };
  document.getElementById('sw-hide').onclick = () => el.remove();
}
function persistState(){
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    if (_saveFailed){ _saveFailed = false; hideSaveWarning(); }
    return true;
  } catch(e){
    _saveFailed = true;
    try { showSaveWarning(e); } catch(_){}
    return false;
  }
}

function save(){
  updateRecords();
  try { refreshActivityStats(); } catch(e){ console.error(e); }
  try { autoMilestones(); } catch(e){ console.error(e); }
  try { checkAchievements(); } catch(e){ console.error(e); }
  try { checkWeeklyChallenge(); } catch(e){ console.error(e); }
  persistState();
  checkTitles();
  checkLevelUp();
  render();
}

/* ═══ XP/LOG/STREAK ═══ */
function addXP(amount, note, skillId, opts){
  opts = opts || {};
  const entry = { id: opts.id || newId(), date: opts.date || today(), time: opts.time || currentTime(), xp: amount, note, skillId: skillId || null, finished: opts.finished, firstTime: opts.firstTime };
  state.totalXP += amount;
  state.log.unshift(entry);
  state.log = state.log.slice(0, 1000);
  if (amount > 0 && !opts.skipStreak && entry.date === today() && !state.paused) markActivity();
  return entry.id;
}
function computeStreakWithFreeze(){
  let activeDays = 0, missesUsed = 0, lastForgiven = -100, daysBack = 0;
  const act = i => hasActivityOnDate(dateOffset(-i));
  while (daysBack < 1000){
    if (act(daysBack)){ activeDays++; daysBack++; continue; }
    if (daysBack === 0){ daysBack++; continue; }
    const newerActive = act(daysBack - 1), olderActive = act(daysBack + 1);
    if (newerActive && olderActive && (daysBack - lastForgiven) >= 7){ missesUsed++; lastForgiven = daysBack; daysBack++; continue; }
    break;
  }
  return { activeDays, missesUsed };
}
function markActivity(){
  const t = today();
  if (state.lastComplete === t || state.paused) return;
  state.lastComplete = t;
  const r = computeStreakWithFreeze();
  state.streak = r.activeDays;
  state.streakMisses = r.missesUsed;
  if (state.streak % 7 === 0) addXP(50, `7-day streak (day ${state.streak})`, null, { skipStreak: true });
  updateRecords();
}
function recomputeStreak(){
  const r = computeStreakWithFreeze();
  state.streak = r.activeDays;
  state.streakMisses = r.missesUsed;
  if (state.streak === 0){
    state.lastComplete = null;
  } else {
    for (let i = 0; i < 8; i++){
      const key = dateOffset(-i);
      if (hasActivityOnDate(key)){ state.lastComplete = key; break; }
    }
  }
}

/* ═══ TITLES ═══ */
const SKILL_TITLES = {
  language:{D:'Tongue-Kin',C:'Wordspeaker',B:'Linguist',A:'Master of Tongues',S:'Living Lexicon'},
  coding:{D:'Tinkerer',C:'Coder',B:'Engineer',A:'Architect',S:'Systems Sage'},
  business:{D:'Venturer',C:'Founder',B:'Operator',A:'Magnate',S:'Sovereign'},
  reading:{D:'Bibliophile',C:'Scholar',B:'Sage',A:'Loremaster',S:'Oracle'},
  writing:{D:'Scribe',C:'Wordsmith',B:'Author',A:'Lorekeeper',S:'Laureate'},
  engineering:{D:'Gearhand',C:'Tinkerer',B:'Engineer',A:'Master Builder',S:'Artificer'},
  instrument:{D:'Apprentice',C:'Performer',B:'Musician',A:'Virtuoso',S:'Maestro'},
  art:{D:'Sketcher',C:'Illustrator',B:'Artist',A:'Master Painter',S:'Old Master'},
  mind:{D:'Wanderer',C:'Monk',B:'Zen Adept',A:'Sage',S:'Enlightened'},
  publicspeaking:{D:'Novice Speaker',C:'Speaker',B:'Orator',A:'Silver-Tongue',S:'Golden-Tongue'},
  cooking:{D:'Line Cook',C:'Chef',B:'Master Chef',A:'Culinary Master',S:'Legend of the Table'},
  custom:{D:'Adept',C:'Skilled',B:'Proficient',A:'Expert',S:'Master'}
};
const FITNESS_TITLES = {
  'Running':{D:'Jogger',C:'Runner',B:'Distance Runner',A:'Marathoner',S:'Windwalker'},
  'Yoga':{D:'Yogi Initiate',C:'Yogi',B:'Yoga Adept',A:'Yoga Master',S:'Body Sage'},
  'Pilates':{D:'Pilates Beginner',C:'Pilates Student',B:'Pilates Adept',A:'Core Master',S:'Pilates Sage'},
  'Weightlifting':{D:'Lifter',C:'Strongman',B:'Powerlifter',A:'Iron Master',S:'Titan'},
  'Calisthenics':{D:'Calisthene',C:'Barathlete',B:'Bodyweight Master',A:'Iron Body',S:'Living Statue'},
  'Mixed fitness':{D:'Trainee',C:'Athlete',B:'Fighter',A:'Champion',S:'Legend'},
  default:{D:'Trainee',C:'Athlete',B:'Fighter',A:'Champion',S:'Legend'}
};
function titleForSkill(skill){
  if (!skill) return null;
  const rank = rankOf(skill.level);
  if (rank === 'E') return null;
  if (skill.subtype === 'fitness'){
    const set = FITNESS_TITLES[skill.detail] || FITNESS_TITLES.default;
    return set[rank];
  }
  const titles = SKILL_TITLES[skill.subtype] || SKILL_TITLES.custom;
  return titles[rank];
}
function checkTitles(){
  state.skills.forEach(s => {
    const t = titleForSkill(s);
    if (t && !state.titles.includes(t)){
      state.titles.push(t);
      if (!state.titleDates) state.titleDates = {};
      state.titleDates[t] = today();
    }
  });
  STREAK_TITLES.forEach(({days,title}) => {
    if (state.streak >= days && !state.titles.includes(title)){
      state.titles.push(title);
      if (!state.titleDates) state.titleDates = {};
      state.titleDates[title] = today();
    }
  });
}
let lastLevelUpAt = 0;
function checkLevelUp(){
  const current = computePlayerLevel();
  const prev = state.lastPlayerLevel || 1;
  if (current > prev){
    const oldRank = rankOf(prev), newRank = rankOf(current);
    state.lastPlayerLevel = current;
    state.lastPlayerRank = newRank;
    const now = Date.now();
    if (now - lastLevelUpAt > 3000){
      lastLevelUpAt = now;
      setTimeout(() => { if (newRank !== oldRank) showRankUp(newRank, current); else showLevelUp(current); }, 120);
    }
  } else if (current < prev){
    state.lastPlayerLevel = current;
    state.lastPlayerRank = rankOf(current);
  }
}

/* ═══ FOCUS MODULE ═══ */
let focusTimer = { mode:'focus', duration:25*60, remaining:25*60, running:false, startedAt:null, skillId:null, intervalId:null };
function focusDur(mode){ const s = state.focusSettings; return (mode==='focus'?s.focus:mode==='short'?s.short:s.long)*60; }
function setFocusMode(mode){ if (focusTimer.running) return; focusTimer.mode = mode; focusTimer.duration = focusDur(mode); focusTimer.remaining = focusTimer.duration; render(); }
function startTimer(){
  if (focusTimer.running) return;
  // count from the time left, so paused time isn't taken off
  focusTimer.startedAt = Date.now() - (focusTimer.duration - focusTimer.remaining) * 1000;
  focusTimer.running = true;
  focusTimer.intervalId = setInterval(tickTimer, 250);
  render();
}
function pauseTimer(){ if (!focusTimer.running) return; focusTimer.running = false; if (focusTimer.intervalId) clearInterval(focusTimer.intervalId); focusTimer.intervalId = null; render(); }
function resetTimer(){ if (focusTimer.intervalId) clearInterval(focusTimer.intervalId); focusTimer.intervalId = null; focusTimer.running = false; focusTimer.startedAt = null; focusTimer.remaining = focusTimer.duration; render(); }
function tickTimer(){
  if (!focusTimer.running) return;
  const elapsed = Math.floor((Date.now() - focusTimer.startedAt) / 1000);
  focusTimer.remaining = Math.max(0, focusTimer.duration - elapsed);
  updateTimerDisplay();
  if (focusTimer.remaining <= 0) completeFocusSession();
}
function updateTimerDisplay(){
  const el = document.getElementById('timer-time');
  if (el) el.textContent = fmtTime(focusTimer.remaining);
  const ring = document.getElementById('ring-fg');
  if (ring){
    const pct = focusTimer.duration > 0 ? focusTimer.remaining / focusTimer.duration : 0;
    const C = 2 * Math.PI * 108;
    ring.style.strokeDashoffset = (C * (1 - pct)).toString();
  }
  updateMiniTimer();
}
function fmtTime(sec){ const m=Math.floor(sec/60), s=sec%60; return `${pad(m)}:${pad(s)}`; }
function updateMiniTimer(){
  const el = document.getElementById('mini-timer');
  if (!el) return;
  if (focusTimer.running){
    el.classList.remove('hide');
    el.classList.toggle('break', focusTimer.mode !== 'focus');
    el.innerHTML = `<span class="dot"></span>${focusTimer.mode==='focus'?'Focus':focusTimer.mode==='short'?'Break':'Long break'} · ${fmtTime(focusTimer.remaining)}`;
  } else el.classList.add('hide');
}
// one shared audio context, unlocked by a tap: phones block sound started by a timer
let audioCtx = null;
function unlockAudio(){
  try {
    if (!audioCtx || audioCtx.state === 'closed') audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state !== 'running'){
      audioCtx.resume().catch(() => {});
      const s = audioCtx.createBufferSource(); s.buffer = audioCtx.createBuffer(1, 1, 22050); s.connect(audioCtx.destination); s.start(0);
    }
  } catch(e){}
}
['pointerdown', 'touchend', 'click', 'keydown'].forEach(ev => document.addEventListener(ev, unlockAudio, true));
function beep(){
  if (!state.focusSettings.soundOn) return;
  unlockAudio();
  if (!audioCtx) return;
  const play = () => [0, 0.9, 1.8].forEach(start => [880, 1175, 1568].forEach((f, i) => {
    const osc = audioCtx.createOscillator(), g = audioCtx.createGain(), t0 = audioCtx.currentTime + start + i * 0.18;
    osc.connect(g); g.connect(audioCtx.destination); osc.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.4, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.45);
    osc.start(t0); osc.stop(t0 + 0.5);
  }));
  if (audioCtx.state === 'running') play(); else audioCtx.resume().then(play).catch(() => {});
}
function vibrate(){ if (!state.focusSettings.vibrateOn) return; try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch(e){} }
function completeFocusSession(){
  if (focusTimer.intervalId) clearInterval(focusTimer.intervalId);
  focusTimer.intervalId = null;
  focusTimer.running = false;
  const mode = focusTimer.mode, minutes = Math.round(focusTimer.duration / 60);
  beep(); vibrate();
  if (mode === 'focus'){
    const xp = Math.max(3, Math.round(minutes * 0.7));
    const skill = focusTimer.skillId ? state.skills.find(s => s.id === focusTimer.skillId) : null;
    const note = skill ? `Focus: ${minutes} min · ${skill.name}` : `Focus: ${minutes} min`;
    addXP(xp, note, skill ? skill.id : null, { finished: true });
    if (skill){ const old = rankOf(skill.level); addSkillXP(skill, xp); if (rankOf(skill.level) !== old) addXP(0, `${skill.name} — Rank ${rankOf(skill.level)}`, skill.id, { skipStreak: true }); }
    state.focusSessions.unshift({ id: newId(), date: today(), time: currentTime(), minutes, mode: 'focus', skillId: focusTimer.skillId || null });
    state.focusSessions = state.focusSessions.slice(0, 1000);
    const done = focusSessionsToday().length;
    const nextMode = (done % state.focusSettings.sessionsUntilLong === 0) ? 'long' : 'short';
    setTimeout(() => showFocusComplete(minutes, xp, nextMode), 100);
    focusTimer.mode = nextMode; focusTimer.duration = focusDur(nextMode); focusTimer.remaining = focusTimer.duration; focusTimer.startedAt = null;
    save();
  } else {
    setTimeout(() => showFocusComplete(minutes, 0, 'focus', true), 100);
    focusTimer.mode = 'focus'; focusTimer.duration = focusDur('focus'); focusTimer.remaining = focusTimer.duration; focusTimer.startedAt = null;
    save();
  }
}
function focusSessionsToday(){ return state.focusSessions.filter(s => s.date === today() && s.mode === 'focus'); }
function showFocusComplete(minutes, xp, nextMode, wasBreak){
  const nextLabel = nextMode === 'long' ? 'Long break' : nextMode === 'short' ? 'Short break' : 'Focus';
  openModal(`
    <h2>${wasBreak ? 'Break complete' : 'Focus complete'}</h2>
    <p class="small dim">${wasBreak ? 'Ready to get back in?' : `${minutes} min focused. <b style="color:var(--gold)">+${xp} XP</b>.`}</p>
    <div class="row" style="gap:8px;margin-top:16px">
      <button class="ghost" style="flex:1" onclick="closeModal()">Done</button>
      <button class="primary" style="flex:2" onclick="closeModal();startTimer()">Start ${nextLabel}</button>
    </div>
  `);
}

/* ═══ HABITS MODULE ═══ */
function habitStreak(h){
  let streak = 0, d = today();
  while (true){
    if (h.checks[d]) streak++;
    else if (d !== today()) break;
    const dt = new Date(d + 'T00:00:00'); dt.setDate(dt.getDate() - 1);
    d = `${dt.getFullYear()}-${pad(dt.getMonth()+1)}-${pad(dt.getDate())}`;
    if (streak > 500) break;
  }
  return streak;
}
function habitBest(h){
  const dates = Object.keys(h.checks||{}).filter(d => h.checks[d]).sort();
  let best = 0, cur = 0, last = null;
  dates.forEach(d => {
    if (last){
      const prev = new Date(last+'T00:00:00'); prev.setDate(prev.getDate()+1);
      const expected = `${prev.getFullYear()}-${pad(prev.getMonth()+1)}-${pad(prev.getDate())}`;
      cur = (d === expected) ? cur + 1 : 1;
    } else cur = 1;
    best = Math.max(best, cur); last = d;
  });
  return best;
}
function habitTotal(h){ return Object.keys(h.checks||{}).filter(d => h.checks[d]).length; }
function toggleHabit(h){
  const t = today();
  h.checks = h.checks || {};
  if (h.checks[t]){
    delete h.checks[t];
    if (h.lastLogId){
      state.log = state.log.filter(e => e.id !== h.lastLogId);
      state.totalXP = Math.max(0, state.totalXP - (h.lastLogXp || 0));
      h.lastLogId = null; h.lastLogXp = 0;
    }
    recomputeStreak();
  } else {
    h.checks[t] = true;
    const xp = h.linkedSkillId ? 5 : 3;
    const logId = addXP(xp, `Habit: ${h.name}`, h.linkedSkillId || null, { finished: true });
    if (h.linkedSkillId){ const s = state.skills.find(x => x.id === h.linkedSkillId); if (s) addSkillXP(s, xp); }
    h.lastLogId = logId; h.lastLogXp = xp;
    const streak = habitStreak(h);
    if (streak === 7) addXP(15, `Habit "${h.name}" — 7-day streak`, null, { skipStreak: true });
    if (streak === 30) addXP(40, `Habit "${h.name}" — 30-day streak`, null, { skipStreak: true });
    if (streak >= HABIT_TARGET && !h.formedAt){
      h.formedAt = t;
      addXP(200, `Habit formed: "${h.name}" (66 days)`, null, { skipStreak: true });
      setTimeout(() => openModal(`
        <h2 style="color:var(--gold)">Habit formed</h2>
        <p><b>${esc(h.name)}</b> reached 66 days. That\u2019s the research number. From here it carries itself.</p>
        <p class="small dim">+200 XP awarded.</p>
        <button class="primary" style="width:100%;margin-top:16px" onclick="closeModal()">Nice</button>
      `), 300);
    }
  }
  save();
}
function addHabit(name, icon, linkedSkillId, cue, freq){
  state.habits.push({ id: newId(), name, cue: cue || '', freq: freq || 7, icon: icon || '\u2728', linkedSkillId: linkedSkillId || null, checks: {}, createdAt: today(), formedAt: null, archived: false, lastLogId: null, lastLogXp: 0 });
  save();
}

/* ═══ REFLECT MODULE ═══ */
function todaysReflection(){ return state.reflections.find(r => r.date === today()); }
function dailyPrompt(){
  const d = new Date();
  const doy = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / (1000*60*60*24));
  return REFLECT_PROMPTS[doy % REFLECT_PROMPTS.length];
}
function saveReflection(data){
  let r = todaysReflection();
  if (!r){
    r = { id: newId(), date: today(), time: currentTime(), prompt: dailyPrompt() };
    state.reflections.unshift(r);
    state.reflections = state.reflections.slice(0, 500);
    addXP(5, 'Daily reflection', null, { finished: true });
  } else r.time = currentTime();
  r.mood = data.mood || r.mood;
  r.energy = data.energy || r.energy;
  r.gratitude = data.gratitude || r.gratitude || [];
  r.text = data.text !== undefined ? data.text : (r.text || '');
  save();
  showToast('Reflection saved · +5 XP', 'var(--ok)');
}

/* ═══ QUESTS ═══ */
function questsForToday(){
  const day = new Date().getDay();
  const list = [];
  state.skills.filter(s => s.active).forEach(skill => {
    if (skill.type === 'workout' && skill.plan){
      const plan = skill.plan;
      const hasAttempt = plan.attemptDay !== null && plan.attemptDay !== undefined;
      if (hasAttempt && day === plan.attemptDay){
        list.push({ id: `${skill.id}:attempt`, skillId: skill.id, kind: 'attempt', text: `${skill.name} — Attempt day: test your max`, xp: 50 });
      } else if ((plan.workoutDays || []).includes(day)){
        const exercises = deriveExercisesForSkill(skill);
        const summary = exercises.map(e => `${e.sets}×${e.reps}${e.unit==='sec'?'s':''} ${e.name}`).join(' · ');
        list.push({ id: `${skill.id}:workout`, skillId: skill.id, kind: 'workout', text: `${skill.name}: ${skill.detail === 'Mixed fitness' ? (mixedSessionType(skill)[0].toUpperCase() + mixedSessionType(skill).slice(1) + ' session') : 'Today\u2019s workout'} \u00B7 ${exercises.length} exercises`, xp: 15 });
      } else {
        const cardio = plan.cardioEnabled === true;
        list.push({ id: `${skill.id}:rest`, skillId: skill.id, kind: 'rest', text: cardio ? `${skill.name}: Rest day with easy cardio` : `${skill.name}: Rest day`, xp: cardio ? 13 : 5 });
      }
    } else {
      const idx = currentMilestoneIdx(skill);
      if (((skill.config && skill.config.restDays) || []).includes(day)){
        list.push({ id: `${skill.id}:rest`, skillId: skill.id, kind: 'rest', text: `${skill.name}: Rest day`, xp: 3 });
      } else if (skillMode(skill) === 'maintain'){
        if (((skill.config && skill.config.maintainDays) || [1, 3, 5]).includes(day)){
          const mini = (ROUTINES[skill.subtype] || ROUTINES.custom).mini;
          list.push({ id: `${skill.id}:maint`, skillId: skill.id, kind: 'standard', text: `${skill.name}: Keep it warm \u2014 ${mini}`, xp: 3 });
        }
      } else if (skill.pathMode === 'quest'){
        list.push({ id: `${skill.id}:s0`, skillId: skill.id, kind: 'standard', text: `${skill.name}: ${skill.customQuest || 'Work on it for 30 minutes'}`, xp: 8 });
      } else if (idx < 0 && skill.pathMode === 'custom'){
        list.push({ id: `${skill.id}:s0`, skillId: skill.id, kind: 'standard', text: `${skill.name}: ${skill.customQuest || 'Keep the momentum going'}`, xp: 4 });
      } else if (idx >= 0){
        generateMilestoneQuests(skill, skill.ladder[idx], idx + dayNumber()).forEach((q, j) => list.push({ id: `${skill.id}:s${j}`, skillId: skill.id, kind: 'standard', text: q.text, xp: q.xp }));
      }
    }
  });
  return list;
}
function toggleQuest(quest){
  const t = today();
  state.quests[t] = state.quests[t] || {};
  const skill = state.skills.find(s => s.id === quest.skillId);
  const current = state.quests[t][quest.id];
  if (current){
    const idsToRemove = new Set();
    if (current.logId) idsToRemove.add(current.logId);
    if (current.extraLogIds) current.extraLogIds.forEach(id => { if (id) idsToRemove.add(id); });
    if (idsToRemove.size > 0) state.log = state.log.filter(e => !idsToRemove.has(e.id));
    state.totalXP = Math.max(0, state.totalXP - (current.xp || 0));
    if (skill && current.skillXp !== undefined) subtractSkillXP(skill, current.skillXp);
    if (quest.kind === 'workout' && skill) skill.workoutsSinceAttempt = Math.max(0, (skill.workoutsSinceAttempt || 0) - 1);
    if (skill && (quest.kind === 'workout' || quest.kind === 'attempt')){
      skill.workoutsCompleted = Math.max(0, (skill.workoutsCompleted || 0) - 1);
      const di = (skill.workoutDates || []).lastIndexOf(t);
      if (di >= 0) skill.workoutDates.splice(di, 1);
      if (quest.kind === 'attempt') skill.attemptCount = Math.max(0, (skill.attemptCount || 0) - 1);
    }
    delete state.quests[t][quest.id];
    if (current.isFirst){ state.firsts = state.firsts.filter(x => x !== quest.id); }
    if (skill) autoUntickFitnessGoals(skill);
    recomputeStreak();
    save();
    return;
  }
  const isFirst = !state.firsts.includes(quest.id);
  const awardedXp = quest.xp * (isFirst ? 2 : 1);
  const logId = addXP(awardedXp, quest.text, quest.skillId, { finished: true, firstTime: isFirst });
  if (isFirst) state.firsts.push(quest.id);
  let skillXp = 0;
  const extraLogIds = [];
  if (skill){
    const oldRank = rankOf(skill.level);
    addSkillXP(skill, awardedXp);
    skillXp = awardedXp;
    if (rankOf(skill.level) !== oldRank){
      extraLogIds.push(addXP(0, `${skill.name} — Rank ${rankOf(skill.level)}`, skill.id, { skipStreak: true }));
    }
    if (quest.kind === 'workout') skill.workoutsSinceAttempt = (skill.workoutsSinceAttempt || 0) + 1;
    if (quest.kind === 'workout' || quest.kind === 'attempt'){
      skill.workoutsCompleted = (skill.workoutsCompleted || 0) + 1;
      skill.workoutDates = skill.workoutDates || [];
      skill.workoutDates.push(t);
      if (quest.kind === 'attempt') skill.attemptCount = (skill.attemptCount || 0) + 1;
    }
  }
  const goalsAchieved = skill ? autoTickFitnessGoals(skill) : [];
  state.quests[t][quest.id] = { logId, extraLogIds, xp: awardedXp, skillXp, isFirst };
  const ratio = questCompletionRatio(quest);
  if (ratio !== null){
    if (ratio < 1) applyPartial(quest, logId, skill, ratio);
    save();
    const unit = quest.kind === 'workout' ? 'sets' : 'steps';
    setTimeout(() => showToast((isFirst ? 'First time: 2\u00D7 XP. ' : '') + (ratio < 1 ? `${Math.round(ratio * 100)}% of ${unit} done \u2014 XP adjusted` : 'Everything done \u2014 full XP'), ratio < 1 ? 'var(--gold)' : 'var(--ok)'), 200);
  } else {
    save();
    showObjectiveModal(quest, logId, skill, isFirst);
  }
  if (goalsAchieved.length) showGoalToast(skill.name, goalsAchieved);
}
function questCompletionRatio(quest){
  const skill = state.skills.find(s => s.id === quest.skillId); if (!skill) return null;
  const day = state.workoutProgress && state.workoutProgress[today()];
  const prog = day && day[quest.id]; if (!prog) return null;
  let total = 0, ticked = 0;
  if (quest.kind === 'workout'){
    deriveExercisesForSkill(skill).forEach((e, ei) => { total += e.unit === 'run' ? 1 : e.sets; ticked += (prog[ei] || []).filter(Boolean).length; });
  } else if (quest.kind === 'standard'){
    const custom = skill.config && skill.config.routine;
    total = custom && custom.length ? custom.length : (ROUTINES[skill.subtype] || ROUTINES.custom).steps.length;
    ticked = Object.keys(prog).filter(k => prog[k] && prog[k][0]).length;
  } else return null;
  if (!total || !ticked) return null;
  return Math.min(1, ticked / total);
}
function applyPartial(quest, logId, skill, ratio){
  const entry = state.log.find(e => e.id === logId); if (!entry) return;
  const refund = Math.round(entry.xp * (1 - ratio));
  if (refund <= 0) return;
  entry.xp -= refund; entry.finished = false;
  state.totalXP = Math.max(0, state.totalXP - refund);
  if (skill) subtractSkillXP(skill, refund);
  const cur = state.quests[today()][quest.id];
  if (cur){ cur.xp = Math.max(0, (cur.xp || 0) - refund); cur.skillXp = Math.max(0, (cur.skillXp || 0) - refund); cur.partial = true; }
}
function showObjectiveModal(quest, logId, skill, isFirst){
  const firstBanner = isFirst ? `<div class="notice gold"><b>First time.</b> 2× XP awarded.</div>` : '';
  openModal(`
    <h2>${esc(quest.text)}</h2>
    ${firstBanner}
    <p class="small dim">Did you complete the full quest, or only part of it?</p>
    <div class="row" style="gap:8px;margin-top:14px">
      <button class="primary" id="obj-full" style="flex:1">Full</button>
      <button class="ghost" id="obj-partial" style="flex:1">Partial</button>
    </div>
  `);
  document.getElementById('obj-full').onclick = closeModal;
  document.getElementById('obj-partial').onclick = () => {
    const entry = state.log.find(e => e.id === logId);
    if (entry){
      const refund = Math.round(entry.xp / 2);
      entry.xp -= refund; entry.finished = false;
      state.totalXP = Math.max(0, state.totalXP - refund);
      if (skill) subtractSkillXP(skill, refund);
      const cur = state.quests[today()][quest.id];
      if (cur){ cur.xp = Math.max(0, (cur.xp||0) - refund); cur.skillXp = Math.max(0, (cur.skillXp || 0) - refund); cur.partial = true; }
      save();
    }
    closeModal();
  };
}

/* ═══ QUEST DETAILS ═══ */
function exerciseTestNote(name, unit){
  const n = String(name).toLowerCase();
  if (n.includes('handstand')) return 'Wall-supported or freestanding as listed. Full lockout at the top, head gently to the floor, no kipping. Test max clean reps.';
  if (n.includes('pseudo planche')) return 'Hands at waist, lean forward, body straight, full range. Test max clean reps.';
  if (n.includes('one-arm pushup')) return 'Strict one-arm pushup, feet wide, full range. Test max clean reps per side; the weaker side counts.';
  if (n.includes('pistol')) return 'Full pistol squat, free leg forward, heel down, full depth. Test max clean reps per leg; the weaker leg counts.';
  if (n.includes('shrimp')) return 'Shrimp squat, rear knee toward floor, torso upright. Test max clean reps per leg; the weaker leg counts.';
  if (n.includes('archer pullup')) return 'Archer pull-up, move toward one arm while the other stays straight. Test max clean reps per side.';
  if (n.includes('pullup') || n.includes('pull-up')) return 'Dead hang start, chin over bar, no swing or kipping, full lockout. Test max clean reps.';
  if (n.includes('weighted dip')) return 'Full shoulder extension, elbows to 90° or lower, no kipping. Keep the current added load and note it. Test max clean reps.';
  if (n.includes('dip')) return 'Full shoulder extension, elbows to 90° or lower, no kipping. Test max clean reps.';
  if (n.includes('l-sit')) return 'Hold legs parallel to the floor, shoulders depressed, no swinging. Test max hold seconds.';
  if (n.includes('dragon flag')) return 'Controlled reps, body straight, no hip sag. Test max clean reps.';
  if (n.includes('plank') || n.includes('hollow') || n.includes('wall sit')) return 'Hold strict position; stop when form breaks. Test max hold seconds.';
  if (n.includes('pushup')) return 'Full range: chest to floor, elbows about 45°, body straight. Test max clean reps.';
  if (n.includes('squat')) return 'Full depth (hip below knee), heels down, torso upright. Test max clean reps.';
  return 'Strict form, full range. Test max clean reps or hold seconds.';
}
function openQuestDetailModal(quest){
  const skill = state.skills.find(s => s.id === quest.skillId);
  if (!skill) return;
  if (quest.kind === 'attempt'){
    const exercises = deriveExercisesForSkill(skill);
    const rows = exercises.map(e => {
      const protocol = exerciseTestNote(e.name, e.unit);
      const unitLabel = e.unit === 'sec' ? 'hold' : 'reps';
      return `<div class="card" style="padding:10px;margin-bottom:8px">
        <div class="row between"><b>${esc(e.name)}</b><span class="small mono dim">Test max ${unitLabel}</span></div>
        <div class="small dim" style="margin-top:6px">${esc(protocol)}</div>
      </div>`;
    }).join('');
    openModal(`
      <button class="back-btn" onclick="closeModal()">‹ Back</button>
      <h2>Attempt day — test your max</h2>
      <div class="notice gold">${esc(skill.name)} · ${esc(goalOf(skill).label)} goal</div>
      <p class="small dim">Today you test the exact variations in your current plan. Do not switch to a harder variation — the plan only progresses when you log a higher test result.</p>
      <h3 style="margin:16px 0 8px">How to test</h3>
      <div class="card" style="padding:12px">
        <div class="small" style="line-height:1.7">
          1. Warm up 5–10 min (arm circles, bodyweight squats, easy rows/pushups).<br>
          2. Test one exercise at a time. One all-out set to technical failure — stop when form breaks, not when it burns.<br>
          3. Rest 2–3 minutes between exercises.<br>
          4. No kipping, bouncing, or half reps. Full range only.<br>
          5. Stop immediately if you feel sharp pain.<br>
          6. Log every result in Stats → Update STR tests.
        </div>
      </div>
      <h3 style="margin:16px 0 8px">What to test</h3>
      ${rows}
      <div class="notice">Which variation? Use exactly the exercise names shown above. If you can already do a harder variation for reps, test that variation directly and log it instead — but only if you are confident in strict form.</div>
      <button class="primary" style="width:100%;margin-top:8px" onclick="closeModal();openStatTestModal('STR')">Log STR results</button>
    `);
    return;
  }
  if (quest.kind === 'workout'){
    openWorkoutModal(skill, quest);
    return;
  }
  if (quest.kind === 'rest'){
    openRestModal(skill, quest);
    return;
  }
  if (quest.kind === 'cardio'){
    openModal(`
      <button class="back-btn" onclick="closeModal()">‹ Back</button>
      <h2>${esc(quest.text)}</h2>
      <div class="notice">${esc(skill.name)} · cardio</div>
      <p class="small dim">Light cardio on an off day. Keep it easy — this should not interfere with your strength work. 20 minutes of brisk walking, gentle cycling, or housework counts.</p>
      <button class="primary" style="width:100%" onclick="closeModal()">Got it</button>
    `);
    return;
  }
  openRoutineModal(skill, quest);
}


/* ═══ WORKOUT DETAIL ═══ */
const GOAL_STYLE = {
  strength: { name:'Straight sets', how:'Finish every set of one exercise before moving to the next. Rest 2\u20133 min between sets so each set stays heavy and crisp. Long rest is what lets you keep quality high for strength.' },
  hypertrophy: { name:'Straight sets (or paired)', how:'Do all sets of one exercise, resting about 60\u201390 s. To save time you can alternate two opposing exercises (e.g. pushups \u2194 rows) \u2014 research finds similar muscle growth either way. Take sets close to failure; that matters more than the exact rest time.' },
  endurance: { name:'Circuit / rotate', how:'Rotate through the exercises: one set of each, then repeat the round. Rest 30\u201360 s between sets (or only after each full round). Alternating different muscle groups lets you keep going with short rests.' },
  general: { name:'Straight sets', how:'Do all sets of one exercise, resting about 60 s, then move on. If you are short on time, alternate two exercises that use different muscles \u2014 results are similar.' }
};
function howToExercise(name, unit){
  const n = name.toLowerCase();
  if (unit === 'run'){
    if (/swim|drill|kick/.test(n)) return /drill/.test(n) ? 'Focus on one thing per length: long reach, steady kick, relaxed breathing. Rest 20 s between lengths.' : /kick/.test(n) ? 'Hold a board or float, keep legs long with a small steady kick, and breathe out slowly.' : 'Swim at an easy pace and keep strokes smooth and relaxed. Rest at the wall whenever you need to.';
    if (/ride|repeat|cycl/.test(n)) return /hill/.test(n) ? 'Warm up 10 min easy, then ride each hill repeat hard for a minute and spin easy to recover.' : /interval/.test(n) ? 'Warm up 10 min easy. Ride each interval hard but controlled, then spin easy for 2 min between.' : 'Keep a steady cadence and an easy effort you could talk through. Log distance and time below.';
    if (/walk|stroll/.test(n)) return /stroll/.test(n) ? 'Slow right down, relax your shoulders, and let your breathing settle.' : 'Walk briskly enough that you can talk but not sing. Stand tall and swing your arms.';
    return /hill/.test(n) ? 'Warm up 10 min easy. Sprint uphill hard for 20 s, walk down to recover.' : /interval/.test(n) ? 'Warm up 10 min easy. Run each 400 m fast but controlled, jog 90 s between.' : 'Keep the pace easy enough to talk in full sentences. Log distance and time below.';
  }
  if (/cat-cow/.test(n)) return 'On hands and knees, inhale to arch and lift the chest, exhale to round the spine. Move with your breath.';
  if (/downward dog/.test(n)) return 'Hips high, heels reaching down, press the floor away, long spine. Breathe slowly.';
  if (/lunge hold/.test(n)) return 'Back knee down or lifted, front knee over ankle, hips sink forward. Do both sides.';
  if (/warrior/.test(n)) return 'Front knee over ankle, hips open to the side, arms long. Do both sides.';
  if (/sun salutation/.test(n)) return 'Link the poses with your breath: reach up, fold, plank, cobra or up-dog, down dog, step forward, rise.';
  if (/child/.test(n)) return 'Knees wide, hips back toward heels, forehead down, arms long. Let your breath slow down.';
  if (/chair pose/.test(n)) return 'Sit hips back, weight in heels, chest lifted, arms reaching up.';
  if (/tree pose/.test(n)) return 'Stand tall, foot on calf or thigh (never the knee), hands at heart. Fix your eyes on one point. Do both sides.';
  if (/crow|wheel/.test(n)) return 'Go only as far as feels safe. Use a cushion for crow and warm up wrists and shoulders first.';
  if (/forward fold/.test(n)) return 'Hinge from the hips, long spine, soften the knees if needed. No bouncing.';
  if (/hundred/.test(n)) return 'Head and shoulders lifted, legs at tabletop or lower, pump arms 5 counts in, 5 counts out. Keep your lower back down.';
  if (/roll-up/.test(n)) return 'Roll up one vertebra at a time, reach past your toes, roll down slowly with control.';
  if (/single-leg stretch/.test(n)) return 'Head and shoulders lifted, switch legs smoothly, keep the core braced.';
  if (/criss-cross/.test(n)) return 'Rotate from the ribcage, not just the elbows. Keep the lower back pressed down.';
  if (/side-lying/.test(n)) return 'Keep the hips stacked and the movement small and slow. Do both sides.';
  if (/swimming/.test(n)) return 'Lie face down, lift arms and legs a little, flutter with control. Keep the neck long.';
  if (/teaser/.test(n)) return 'Lift legs and torso into a V, reach toward your toes, lower with control.';
  if (/one-arm pull/.test(n)) return 'Use a band or the negative only if needed. Full hang to chin over bar, lower for 3+ seconds.';
  if (/pull-up|chin-up|pullup|chinup/.test(n)) return 'Start from a full hang, shoulders down. Pull until chin clears the bar, lower slowly. No kipping.';
  if (/row/.test(n)) return 'Keep body straight, pull chest to the edge, squeeze shoulder blades, lower under control.';
  if (/handstand|pike/.test(n)) return 'Hands shoulder width, hips high. Lower head toward the floor between hands, press back up. Keep core tight.';
  if (/push-?up|pushup/.test(n)) return 'Body in one line from head to heels. Lower chest to just above the floor, elbows about 45\u00B0, press up fully.';
  if (/dip/.test(n)) return 'Shoulders down, lean slightly forward. Lower until upper arms are about parallel, press up without shrugging.';
  if (/pistol|shrimp/.test(n)) return 'Go as deep as you can control, heel flat. Use a support or box if needed. Do all reps one leg, then the other.';
  if (/squat|lunge|split/.test(n)) return 'Feet about shoulder width, chest up, knees track over toes. Go to full depth you can control, drive up through the whole foot.';
  if (/nordic/.test(n)) return 'Anchor your feet, keep hips extended, lower as slowly as you can, catch yourself with your hands.';
  if (/bridge/.test(n)) return 'Drive through heels, squeeze glutes at the top for a second, lower slowly.';
  if (/l-sit|v-sit/.test(n)) return 'Press down through your hands, shoulders away from ears, legs straight and lifted. Hold the time shown.';
  if (/dragon/.test(n)) return 'Hold a bench or pole behind your head. Keep the body straight, lower slowly, no hip bend.';
  if (/hollow/.test(n)) return 'Lower back pressed into floor, arms overhead, legs low. Hold the time shown.';
  if (/plank|dead bug/.test(n)) return unit === 'sec' ? 'Straight line head to heels, ribs down, glutes tight. Hold the time shown.' : 'Slow and controlled, keep your lower back flat.';
  if (/wall sit/.test(n)) return 'Back flat on the wall, thighs parallel to the floor. Hold the time shown.';
  return unit === 'sec' ? 'Hold with good form for the time shown.' : 'Use full range of motion, control the lowering phase, stop when form breaks.';
}
function workoutProgress(questId){
  const t = today();
  state.workoutProgress = state.workoutProgress || {};
  Object.keys(state.workoutProgress).forEach(d => { if (d !== t) delete state.workoutProgress[d]; });
  state.workoutProgress[t] = state.workoutProgress[t] || {};
  state.workoutProgress[t][questId] = state.workoutProgress[t][questId] || {};
  return state.workoutProgress[t][questId];
}
let curWorkoutQuest = null;
function parseRestSec(str){
  const m = String(str || '').match(/(\d+)(?:\s*\u2013\s*\d+)?\s*(min|s)/);
  if (!m) return 0;
  return m[2] === 'min' ? (+m[1]) * 60 : +m[1];
}
let restTimer = { iv: null, end: 0, label: '' };
function stopRestTimer(){ if (restTimer.iv) clearInterval(restTimer.iv); restTimer.iv = null; }
function startCountdown(sec, label){
  stopRestTimer();
  restTimer.end = Date.now() + sec * 1000; restTimer.label = label || 'Rest';
  const tick = () => {
    const el = document.getElementById('rest-timer');
    if (!el){ stopRestTimer(); return; }
    const rem = Math.ceil((restTimer.end - Date.now()) / 1000);
    el.classList.remove('hide');
    if (rem <= 0){
      el.innerHTML = `<span>${esc(restTimer.label)} done \u2014 go!</span>`;
      stopRestTimer(); beep(); vibrate();
      setTimeout(() => { const e2 = document.getElementById('rest-timer'); if (e2) e2.classList.add('hide'); }, 2500);
      return;
    }
    el.innerHTML = `<span>${esc(restTimer.label)}</span><b class="mono">${Math.floor(rem / 60)}:${pad(rem % 60)}</b><button class="sm ghost" data-rest-skip="1">Skip</button>`;
  };
  tick(); restTimer.iv = setInterval(tick, 250);
}
function demoLink(name){ return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(exBase(name) + ' how to'); }
function exBase(name){ return String(name).replace(/\s*\(.*?\)\s*$/, '').trim(); }
function exLogStats(skill, base){
  const arr = (skill.exLog && skill.exLog[base]) || [];
  const today_ = today();
  const prev = arr.filter(x => x.d !== today_);
  const last = prev.length ? prev[prev.length - 1].v : null;
  const best = arr.length ? Math.max(...arr.map(x => x.v)) : null;
  const cur = arr.find(x => x.d === today_);
  return { last, best, cur: cur ? cur.v : '' };
}
function openWorkoutModal(skill, quest){
  curWorkoutQuest = quest;
  const exercises = deriveExercisesForSkill(skill);
  const goalKey = (skill.config && skill.config.goal) || 'general';
  const goal = goalOf(skill);
  let style = GOAL_STYLE[goalKey] || GOAL_STYLE.general;
  const det = skill.detail;
  const isFlow = det === 'Yoga' || det === 'Pilates', isRun = CARDIO_DETAILS.includes(det), isMixed = det === 'Mixed fitness';
  if (det === 'Yoga') style = { name:'Flow', how:'Move through the poses in order, breathing slowly through the nose. Hold each pose for the time shown, then tick the set. Never push into sharp pain; ease off if it pinches.' };
  else if (det === 'Pilates') style = { name:'Controlled reps', how:'Move slowly and keep your core braced throughout. Quality of movement matters more than speed or count.' };
  else if (isRun) style = { name:'Easy effort', how:'Most of your sessions should feel easy and conversational. Log distance and time after each one so your plan can grow gently.' };
  else if (isMixed){
    const ty = mixedSessionType(skill);
    style = ty === 'cardio' ? { name:'Conditioning circuit', how:'Do one round of every exercise, then repeat. Keep rest short (30\u201345 s) and the effort hard but sustainable.' }
      : ty === 'mobility' ? { name:'Mobility flow', how:'Slow and controlled, breathing steadily. This day is for recovery and range of motion.' }
      : { name:'Strength session', how:'Do all sets of one exercise before moving on, resting about 60 s.' };
  }
  const restSec = (state.autoRest === false || isFlow || isRun || (isMixed && mixedSessionType(skill) !== 'strength')) ? 0 : parseRestSec(goal.rest);
  window.curRestSec = restSec;
  const prog = workoutProgress(quest.id);
  const isLift = det === 'Weightlifting';
  const deload = deloadActive(skill);
  const cards = exercises.map((e, ei) => {
    const marks = prog[ei] || [];
    const nSets = e.unit === 'run' ? 1 : e.sets;
    const sets = Array.from({ length: nSets }, (_, si) =>
      `<button class="set-btn ${marks[si] ? 'on' : ''}" data-set="${ei}:${si}" aria-label="Set ${si+1}">${e.unit === 'run' ? '\u2713' : si+1}</button>`).join('');
    const target = e.unit === 'run' ? 'run' : `${e.sets} \u00D7 ${e.reps}${e.unit === 'sec' ? 's' : ' reps'}`;
    const allDone = nSets > 0 && marks.filter(Boolean).length >= nSets;
    let logRow = '';
    if (e.unit !== 'run'){
      const base = exBase(e.name);
      const st = exLogStats(skill, base);
      const unitL = isLift ? wUnit() : e.unit === 'sec' ? 'sec' : 'reps';
      const cv = v => (v === null || v === '') ? v : (isLift ? dispW(v) : v);
      const label = isLift ? `Top set weight (${wUnit()})` : e.unit === 'sec' ? 'Longest hold (sec)' : 'Best set (reps)';
      logRow = `<div class="log-row"><label>${label}</label><input type="number" inputmode="decimal" min="0" step="${isLift ? 0.5 : 1}" value="${cv(st.cur)}" data-exlog="${ei}" placeholder="${st.last !== null ? cv(st.last) : ''}"><span class="small dim">${st.last !== null ? 'Last ' + cv(st.last) + unitL : 'No history'}${st.best !== null ? ' \u00B7 Best ' + cv(st.best) + unitL : ''}</span></div>`;
    }
    const canSwap = swapOptionsFor(e).length > 1;
    const holdBtn = e.unit === 'sec' ? `<button class="sm ghost" data-hold="${ei}">Start ${e.reps}s timer</button>` : '';
    return `<div class="ex-card ${allDone ? 'done' : ''}" id="ex-${ei}">
      <div class="ex-head"><b>${esc(e.name)}</b><span class="ex-target">${target}</span></div>
      <div class="set-row">${sets}</div>
      <div class="how">${esc(howToExercise(e.name, e.unit))}</div>
      <div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap">${holdBtn}<a class="sm demo-link" href="${demoLink(e.name)}" target="_blank" rel="noopener">Watch demo</a>${canSwap ? `<button class="sm ghost" data-swap="${ei}">Swap exercise</button>` : ''}</div>
      ${logRow}
    </div>`;
  }).join('');
  let runBlock = '';
  if (isRun){
    const runs = skill.runs || [];
    const cur = runs.find(r => r.d === today()) || {};
    const rows = runs.filter(r => r.d !== today()).slice(-3).reverse().map(r => `<div class="small dim">${esc(fmtDate(r.d))}: ${distToDisp(skill, r.km)} ${distUnitLabel(skill)} in ${r.min} min${r.km > 0 ? ' \u00B7 ' + (skill.detail === 'Swimming' ? (r.min / (distToDisp(skill, r.km) / 100)).toFixed(1) + ' min/100' + distUnitLabel(skill) : (r.min / dispD(r.km)).toFixed(1) + ' min/' + dUnit()) : ''}</div>`).join('');
    runBlock = `<div class="card" style="padding:12px"><b>Log today\u2019s session</b>
      <div class="row" style="gap:8px;margin-top:8px"><input type="number" inputmode="decimal" min="0" step="0.1" placeholder="${distUnitLabel(skill)}" value="${cur.km ? distToDisp(skill, cur.km) : ''}" data-runlog="km"><input type="number" inputmode="decimal" min="0" step="1" placeholder="minutes" value="${cur.min || ''}" data-runlog="min"></div>
      <div style="margin-top:8px">${rows || '<div class="small dim">No earlier sessions logged.</div>'}</div>
      <div class="small dim" style="margin-top:6px">Your plan lengthens gently as you log sessions.</div></div>`;
  }
  const strengthy = !isFlow && !isRun && (!isMixed || mixedSessionType(skill) === 'strength');
  const warm = strengthy ? `<div class="style-box"><b>Warm up (3\u20135 min)</b><br>Arm circles, shoulder rolls, bodyweight squats, and a few easy reps of your first exercise. Raise your heart rate before the first working set.</div>` : '';
  const cool = strengthy || isMixed ? `<div class="style-box"><b>Cool down (2\u20133 min)</b><br>Walk around, breathe slowly, and gently stretch the muscles you trained. Drink some water.</div>` : '';
  const done = state.quests[today()] && state.quests[today()][quest.id];
  const restLine = restSec ? ` \u00B7 rest ${esc(goal.rest)}` : '';
  const nameLine = isFlow || isRun ? esc(det) : isMixed ? esc(style.name) : esc(goal.label) + ' goal';
  openModal(`
    <button class="back-btn" onclick="stopRestTimer();closeModal()">\u2039 Back</button>
    <h2>Today\u2019s workout</h2>
    <div id="rest-timer" class="rest-timer hide"></div>
    <div class="notice">${esc(skill.name)} \u00B7 ${nameLine}${restLine}</div>
    ${deload ? `<div class="notice gold"><b>Deload week.</b> After four steady weeks, volume is reduced to help you recover and come back stronger.</div>` : ''}
    <div class="style-box"><b>How to run it: ${esc(style.name)}</b><br>${esc(style.how)}</div>
    ${warm}
    <p class="small dim" style="margin-bottom:12px">Tap a numbered circle after finishing each set${restSec ? ' \u2014 a rest timer starts automatically' : ''}. Enter your result if you like; the app tracks your best.</p>
    ${cards}
    ${runBlock}
    ${cool}
    <button class="ghost" style="width:100%;margin-top:4px" data-focus-skill="${esc(skill.id)}">Start a focus timer for this</button>
    <button class="primary" style="width:100%;margin-top:8px" id="finish-workout">${done ? 'Workout already ticked \u2713' : 'Finish workout & tick quest'}</button>
  `);
}
function saveExLog(ei, val){
  if (!curWorkoutQuest) return;
  const skill = state.skills.find(s => s.id === curWorkoutQuest.skillId); if (!skill) return;
  const ex = deriveExercisesForSkill(skill)[ei]; if (!ex) return;
  const base = exBase(ex.name);
  skill.exLog = skill.exLog || {};
  const arr = (skill.exLog[base] = skill.exLog[base] || []);
  const idx = arr.findIndex(x => x.d === today());
  let v = parseFloat(val);
  if (skill.detail === 'Weightlifting' && !isNaN(v)) v = Math.round(fromDispW(v) * 100) / 100;
  if (isNaN(v) || v <= 0){ if (idx >= 0) arr.splice(idx, 1); }
  else if (idx >= 0) arr[idx].v = v; else arr.push({ d: today(), v });
  if (arr.length > 60) arr.splice(0, arr.length - 60);
  persistState();
}
function saveRunLog(field, val){
  if (!curWorkoutQuest) return;
  const skill = state.skills.find(s => s.id === curWorkoutQuest.skillId); if (!skill) return;
  skill.runs = skill.runs || [];
  let r = skill.runs.find(x => x.d === today());
  if (!r){ r = { d: today(), km: 0, min: 0 }; skill.runs.push(r); }
  r[field] = Math.max(0, parseFloat(val) || 0);
  if (field === 'km') r.km = distFromDisp(skill, r.km);
  if (!r.km && !r.min) skill.runs = skill.runs.filter(x => x !== r);
  if (skill.runs.length > 100) skill.runs.splice(0, skill.runs.length - 100);
  persistState();
}
function patternOfExercise(name){
  const n = exBase(name).toLowerCase();
  for (const pat of Object.keys(EXERCISE_PROGRESSIONS)){
    const l = EXERCISE_PROGRESSIONS[pat].l;
    for (let i = 0; i < l.length; i++){ if (l[i][1].toLowerCase() === n) return { pat, i, min: l[i][0], nextMin: i + 1 < l.length ? l[i + 1][0] : null }; }
  }
  return null;
}
function weeklyMin(skill){ const n = ((skill.plan && skill.plan.workoutDays) || []).length || 3; return Math.max(2, n - 1); }
function applyProgression(skill, quest){
  if (!skill) return;
  const prog = workoutProgress(quest.id);
  const ex = deriveExercisesForSkill(skill);
  const msgs = [];
  skill.progDates = skill.progDates || {}; skill.progCount = skill.progCount || {}; skill.failCount = skill.failCount || {};
  if (skill.detail === 'Weightlifting'){
    const cfg = skill.config = skill.config || {};
    const weights = cfg.weights = cfg.weights || {};
    const deload = deloadActive(skill);
    ex.forEach((e, ei) => {
      if (e.unit !== 'reps') return;
      const lift = exBase(e.name);
      const key = [lift.toLowerCase().replace(/\s+/g, '_'), lift].find(k => weights[k] > 0);
      if (!key || skill.progDates[key] === today()) return;
      skill.progDates[key] = today();
      if (deload) return;
      const ticked = (prog[ei] || []).filter(Boolean).length;
      if (ticked >= e.sets){
        skill.failCount[key] = 0;
        skill.progCount[key] = (skill.progCount[key] || 0) + 1;
        if (skill.progCount[key] >= 2){
          const inc = /squat|deadlift|leg/i.test(lift) ? 5 : 2.5;
          weights[key] = Math.round((weights[key] + inc) * 2) / 2; skill.progCount[key] = 0;
          msgs.push(`${lift} +${fmtW(inc)}`);
        }
      } else {
        skill.progCount[key] = 0;
        skill.failCount[key] = (skill.failCount[key] || 0) + 1;
        if (skill.failCount[key] >= 2){ weights[key] = Math.max(0, Math.round(weights[key] * 0.95 / 2.5) * 2.5); skill.failCount[key] = 0; msgs.push(`${lift} eased back 5%`); }
      }
    });
  } else if (skill.subtype === 'fitness' && (skill.detail === 'Calisthenics' || (skill.detail === 'Mixed fitness' && mixedSessionType(skill) === 'strength'))){
    const goal = goalOf(skill); skill.tierBump = skill.tierBump || {};
    if (!deloadActive(skill)) ex.forEach((e, ei) => {
      if (e.unit === 'run' || /isometric/i.test(e.name)) return;
      const info = patternOfExercise(e.name); if (!info || !info.nextMin) return;
      const cur = exLogStats(skill, exBase(e.name)).cur; if (cur === '' || cur === null || cur === undefined) return;
      if ((prog[ei] || []).filter(Boolean).length < e.sets) return;
      const thr = e.unit === 'sec' ? goal.holdSec + 20 : goal.repRange[1];
      const key = 'cal:' + info.pat;
      const since = skill.progDates[key] ? daysSinceDate(skill.progDates[key]) : 99;
      if (since < 7 || cur < thr || (skill.tierBump[info.pat] || 0) >= 60) return;
      skill.tierBump[info.pat] = (skill.tierBump[info.pat] || 0) + Math.max(2, info.nextMin - info.min);
      skill.progDates[key] = today();
      msgs.push(`${exBase(e.name)} \u2192 harder variation`);
    });
  } else if (skill.detail === 'Running'){
    const cfg = skill.config = skill.config || {}; const order = ['5k', '10k', 'half', 'marathon'];
    const target = cfg.target || '5k', i = order.indexOf(target);
    const last2 = (skill.runs || []).filter(r => r.km > 0).slice(-2);
    if (i >= 0 && i < order.length - 1 && last2.length === 2 && last2.every(r => r.km >= runCapKm(target) * 0.98) && skill.progDates.run !== today()){
      cfg.target = order[i + 1]; skill.progDates.run = today(); msgs.push(`goal moves up to ${order[i + 1]}`);
    }
  }
  if (msgs.length) setTimeout(() => showToast('Next time: ' + msgs.join(', '), 'var(--ok)'), 400);
}
function toggleWorkoutSet(ei, si){
  if (!curWorkoutQuest) return;
  const prog = workoutProgress(curWorkoutQuest.id);
  prog[ei] = prog[ei] || [];
  prog[ei][si] = !prog[ei][si];
  save();
  const btn = document.querySelector(`[data-set="${ei}:${si}"]`);
  if (btn) btn.classList.toggle('on', !!prog[ei][si]);
  const card = document.getElementById('ex-' + ei);
  if (card){
    const n = card.querySelectorAll('.set-btn').length;
    card.classList.toggle('done', card.querySelectorAll('.set-btn.on').length >= n);
  }
  if (prog[ei][si] && window.curRestSec > 0 && document.getElementById('rest-timer')){
    const all = document.querySelectorAll('.set-btn');
    const allOn = document.querySelectorAll('.set-btn.on');
    if (allOn.length < all.length) startCountdown(window.curRestSec, 'Rest');
  }
}
function swapExercise(ei){
  if (!curWorkoutQuest) return;
  const skill = state.skills.find(s => s.id === curWorkoutQuest.skillId); if (!skill) return;
  const ex = deriveExercisesForSkill(skill)[ei]; if (!ex) return;
  const g = swapOptionsFor(ex); if (g.length < 2) return;
  const cur = g.findIndex(x => x.toLowerCase() === exBase(ex.name).toLowerCase());
  skill.swaps = skill.swaps || {};
  skill.swaps[ex.origBase] = g[(cur + 1) % g.length];
  save(); openWorkoutModal(skill, curWorkoutQuest);
}


/* ═══ REST DAY DETAIL ═══ */
function nextSessionText(skill){
  const plan = skill.plan || {};
  const days = new Set([...(plan.workoutDays || [])]);
  if (plan.attemptDay !== null && plan.attemptDay !== undefined) days.add(plan.attemptDay);
  if (!days.size) return '';
  const names = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const dow = new Date().getDay();
  for (let d = 1; d <= 7; d++){
    const x = (dow + d) % 7;
    if (days.has(x)) return d === 1 ? 'tomorrow' : names[x];
  }
  return '';
}
function openRestModal(skill, quest){
  if (skill.subtype !== 'fitness') return openSimpleRestModal(skill, quest);
  curWorkoutQuest = quest;
  const next = nextSessionText(skill);
  const done = state.quests[today()] && state.quests[today()][quest.id];
  openModal(`
    <button class="back-btn" onclick="closeModal()">\u2039 Back</button>
    <h2>Rest day</h2>
    <div class="notice">${esc(skill.name)}${next ? ' \u00B7 next session: ' + esc(next) : ''}</div>
    <p class="small dim">Muscles get stronger while you recover, not while you train. Resting today is part of the plan, so tick it when you have genuinely taken it easy.</p>

    <h3 style="margin:16px 0 8px">If you feel sore</h3>
    <div class="card" style="padding:12px"><div class="small" style="line-height:1.65">
      \u2022 Soreness usually peaks 1\u20132 days after hard training and fades within about 4 days.<br>
      \u2022 Nothing is a proven cure. Easy walking, gentle movement, massage or foam rolling can make it feel better. Stretching does very little for soreness.<br>
      \u2022 Heat (warm shower or bath) is fine for comfort. Cold baths may ease soreness, but using them regularly can blunt muscle growth, so do not make them routine.<br>
      \u2022 Sleep is the biggest recovery tool. Aim for 7\u20139 hours.<br>
      \u2022 Sharp or joint pain, swelling, or soreness that is getting worse after 4\u20135 days is not normal soreness. Skip training and get it checked.
    </div></div>

    <h3 style="margin:16px 0 8px">Eat to recover</h3>
    <div class="card" style="padding:12px"><div class="small" style="line-height:1.65">
      \u2022 <b>Protein:</b> about 1.4\u20132.0 g per kg of bodyweight a day, split over 3\u20134 meals of roughly 20\u201340 g. Eggs, Greek yoghurt, milk, chicken, fish, tofu, beans, lentils.<br>
      \u2022 <b>Carbs refill muscle fuel:</b> oats, rice, potatoes, pasta, fruit, wholegrain bread. Do not skip them on rest days.<br>
      \u2022 <b>Refuelling quickly</b> (training again within about 8 hours): roughly 0.8\u20131.2 g carbs per kg per hour with 0.2\u20130.4 g protein per kg per hour in the first hours.<br>
      \u2022 <b>Possible extras:</b> oily fish (omega-3) and berries or cherries (polyphenols) show modest promise for soreness. Evidence is limited, so treat them as food, not medicine.<br>
      \u2022 <b>Hydrate:</b> drink water through the day. Pale yellow urine is a good sign.
    </div></div>

    <h3 style="margin:16px 0 8px">Energy for the next session</h3>
    <div class="card" style="padding:12px"><div class="small" style="line-height:1.65">
      \u2022 Have a carb-rich meal with some protein the evening before and 2\u20133 hours before training.<br>
      \u2022 A light snack 30\u201360 minutes before (banana, toast, yoghurt) tops up energy.<br>
      \u2022 Keep alcohol low and caffeine earlier in the day so sleep stays good.
    </div></div>

    <h3 style="margin:16px 0 8px">${skill.plan && skill.plan.cardioEnabled ? 'Today\u2019s easy cardio' : 'Easy active rest'}</h3>
    <div class="card" style="padding:12px"><div class="small" style="line-height:1.65">
      A 20-minute walk, light mobility work or an easy stretch for comfort all count. Keep it gentle enough that you could hold a conversation.
    </div></div>

    <button class="primary" style="width:100%;margin-top:8px" id="finish-workout">${done ? 'Rest day already ticked \u2713' : 'Done \u2014 I rested'}</button>
  `);
}


/* ═══ ROUTINES FOR NON-FITNESS SKILLS ═══ */
const ROUTINES = {
  instrument: { mini:'Just do the warm-up and one pass of your piece.', steps:[
    { n:'Warm-up (3\u20135 min)', how:'Slow scales or finger exercises with a metronome. Relaxed hands, no tension.' },
    { n:'Technique (5 min)', how:'Pick one weak spot (a chord change, a rhythm, a stretch) and repeat it slowly until it is clean three times in a row.' },
    { n:'Repertoire (10 min)', how:'Work the hardest bars slowly, then play the whole piece through. Raise the tempo only when it is clean.' },
    { n:'Play for fun (3 min)', how:'Play anything you enjoy. Enjoyment keeps the habit alive.' } ] },
  art: { mini:'Do five 1-minute gesture sketches.', steps:[
    { n:'Warm-up (3 min)', how:'Quick gesture sketches, 30\u201360 seconds each. Loose arm, no erasing.' },
    { n:'Block in (5 min)', how:'Lay down the big shapes and proportions first. Check angles and relationships before any detail.' },
    { n:'Build (10\u201320 min)', how:'Add values (light and dark), then edges. Squint to check contrast.' },
    { n:'Review (2 min)', how:'Compare to your reference. Write down one thing to fix next time.' } ] },
  cooking: { mini:'Cook something simple and taste as you go.', steps:[
    { n:'Read and prep', how:'Read the whole recipe, then chop and measure everything before you heat the pan (mise en place).' },
    { n:'Cook', how:'Control the heat, taste and season as you go, and keep a clean workspace.' },
    { n:'Plate and taste', how:'Taste it properly. Is it missing salt, acid, fat or heat?' },
    { n:'Note one improvement', how:'Write one thing you would change next time.' } ] },
  writing: { mini:'Write 100 words. Any 100 words.', steps:[
    { n:'Plan (2 min)', how:'Write one sentence describing what has to happen in today\u2019s scene or section.' },
    { n:'Write (15\u201325 min)', how:'Do not edit while drafting. If you get stuck, write the next sentence badly and move on.' },
    { n:'Log your word count', how:'Enter your words below. Seeing the total grow is motivating.' },
    { n:'Leave a note', how:'Mark one line to fix tomorrow, then stop. Stopping mid-flow makes it easier to restart.' } ] },
  language: { mini:'Do your due vocab review only.', steps:[
    { n:'Review due words (5 min)', how:'Use the Vocab trainer below. Cards you miss come back sooner.' },
    { n:'Learn new words (10 min)', how:'Add each word with a short example sentence, not just a translation.' },
    { n:'Speak out loud (5 min)', how:'Read your sentences aloud or shadow a native speaker, copying rhythm and sound.' },
    { n:'Listen (5\u201310 min)', how:'Podcast, video or song in the language. Aim to catch words you know.' } ] },
  reading: { mini:'Read for 10 minutes with your phone away.', steps:[
    { n:'Read (25\u201330 min)', how:'Phone in another room. Read actively, underline or note anything surprising.' },
    { n:'Write 3 sentences', how:'Summarise what you read in your own words.' },
    { n:'Update your book', how:'Use the Books tracker below to log your current page.' } ] },
  coding: { mini:'Write one small piece that runs.', steps:[
    { n:'Define the outcome (2 min)', how:'Write the smallest result that would count as done today.' },
    { n:'Build (25 min)', how:'Use a timer, no distractions. Get something working before making it clean.' },
    { n:'Test and save', how:'Run it, fix the obvious bug, and commit your work.' },
    { n:'Note the next step', how:'Write what you will do next time so you can start instantly.' } ] },
  business: { mini:'Do one action that could bring in a customer.', steps:[
    { n:'Pick the one action', how:'Choose the single thing closest to money today: an outreach message, an offer, a follow-up.' },
    { n:'Do it (25\u201330 min)', how:'No admin, no tidying. Do the revenue-facing action.' },
    { n:'Record the result', how:'Write down the number: messages sent, replies, calls, sales.' },
    { n:'Decide what is next', how:'One line on what to repeat or change tomorrow.' } ] },
  engineering: { mini:'Solve one problem from your textbook.', steps:[
    { n:'Learn it (20 min)', how:'Read or derive one idea from first principles in your own words.' },
    { n:'Practise (2 problems)', how:'Solve without looking at the solution first.' },
    { n:'Check and log', how:'Compare with the answer and write down every mistake and why you made it.' } ] },
  publicspeaking: { mini:'Record yourself for 1 minute.', steps:[
    { n:'Outline (3 min)', how:'Three points: opening, main idea, close.' },
    { n:'Record (2 min)', how:'Speak to the camera, slowly, with pauses.' },
    { n:'Watch it back', how:'Note one thing to improve (pace, filler words, eye contact).' },
    { n:'Redo it', how:'Record again with that one fix.' } ] },
  mind: { mini:'Do 5 minutes.', steps:[
    { n:'Set a timer', how:'Choose a length you can actually keep. Consistency beats length.' },
    { n:'Practise', how:'Sit, breathe, and gently bring your attention back each time it wanders.' },
    { n:'Note how it felt', how:'One line. Over weeks this builds a useful record.' } ] },
  custom: { mini:'Do 10 minutes.', steps:[
    { n:'Set a clear target', how:'Decide exactly what you will work on and what finished looks like.' },
    { n:'Focused block (25 min)', how:'Timer on, distractions off.' },
    { n:'Log what you did', how:'One line. It becomes your progress record.' } ] }
};
Object.assign(FITNESS_TITLES, {
  'Walking': { D:'Stroller', C:'Walker', B:'Trailblazer', A:'Long-Distance Walker', S:'Wayfarer' },
  'Cycling': { D:'Cyclist', C:'Rider', B:'Road Warrior', A:'Climber', S:'Peloton Legend' },
  'Swimming': { D:'Paddler', C:'Swimmer', B:'Lane Master', A:'Open-Water Adept', S:'Tidebreaker' }
});
Object.assign(SKILL_TITLES, {
  money: { D:'Saver', C:'Budgeter', B:'Steward', A:'Treasurer', S:'Financier' },
  nutrition: { D:'Mindful Eater', C:'Home Cook', B:'Nourished', A:'Nutrition Adept', S:'Vital' },
  sleep: { D:'Early Bird', C:'Rested', B:'Sleep Keeper', A:'Dream Warden', S:'Restorer' },
  outdoors: { D:'Outdoorer', C:'Trailwalker', B:'Pathfinder', A:'Ranger', S:'Wilderness Sage' },
  connection: { D:'Friend', C:'Companion', B:'Confidant', A:'Pillar', S:'Heart of the Circle' },
  digital: { D:'Unplugged', C:'Mindful User', B:'Digital Minimalist', A:'Focus Keeper', S:'Master of Attention' },
  study: { D:'Student', C:'Learner', B:'Academic', A:'Polymath', S:'Grand Scholar' }
});
Object.assign(SUBTYPE_TITLE_NAMES, { money:'money', nutrition:'healthy eating', sleep:'sleep', outdoors:'the outdoors', connection:'connection', digital:'digital wellbeing', study:'study' });
const GEN_POOLS = {
  money: { xp:3, list:['Check your balance and note today\u2019s spending','Move any spare money to savings','Skip one non-essential purchase today','Review one bill or subscription','Write down what you spent today','Check your progress toward your goal'],
    byDetail:{ 'Budgeting':['Log today\u2019s spending','Check your budget categories','Review last week\u2019s spending','Plan tomorrow\u2019s meals to save money','Review one subscription','Do a five-minute money check-in'],
      'Pay off debt':['Make or schedule a payment','Review your debt list','Find one expense to cut','Check your interest rates','Plan this week\u2019s payments'],
      'Investing basics':['Read one short article on investing basics','Review your goals and timeline','Check your monthly contribution','Learn one new investing term','Review the fees on one account'] } },
  nutrition: { xp:3, list:['Add a vegetable to a meal today','Drink water with every meal','Swap one sugary drink for water','Eat a piece of fruit','Cook one meal from scratch','Read one food label','Eat slowly at one meal','Add protein to breakfast'],
    byDetail:{ 'Lose weight':['Weigh in and log it','Track what you eat today','Walk for 20 minutes','Stop eating when 80% full at one meal','Prepare tomorrow\u2019s healthy lunch','Drink a glass of water before each meal','Plan a satisfying dinner'],
      'Meal prep':['Plan tomorrow\u2019s meals','Chop vegetables for tomorrow','Prep one container for lunch','Check the fridge and plan a meal','Make a shopping list for the week','Cook a double portion and store half'] } },
  sleep: { xp:3, list:['Set a wind-down alarm 30 minutes before bed','Put your phone away 30 minutes before bed','Get 10 minutes of morning daylight','No caffeine after midday','Dim the lights this evening','Write tomorrow\u2019s to-do list before bed','Keep your wake time the same today','Avoid a heavy meal late tonight'] },
  outdoors: { xp:3, list:['Go outside for 15 minutes','Take a walk without headphones','Have a meal or a drink outside','Look at the sky for five minutes','Walk a different route today','Notice three things in nature','Take a phone call while walking'],
    byDetail:{ 'Gardening':['Water and check your plants','Weed or tidy for 10 minutes','Check for pests','Plan what to plant next','Read about one plant you are growing','Add to your compost','Take a photo of your plants'],
      'Hiking':['Plan your next route','Check your gear and pack','Walk 20 minutes with a loaded pack','Do 10 minutes of leg strength work for hills','Study a map of a local trail','Stretch your calves, hips and hamstrings'] } },
  connection: { xp:3, list:['Send someone a message or voice note','Reply to someone you have been meaning to','Make a plan to meet someone','Call someone instead of texting','Congratulate someone on something','Share a memory or photo with someone'],
    byDetail:{ 'Family time':['Ask someone in your family about their day and listen','Message a family member','Share a meal without phones','Plan something to do together this week','Thank someone in your family','Look through old photos together'],
      'Volunteering':['Look for an opportunity near you','Contact an organisation','Prepare for your next session','Do a small act of kindness today','Read about your cause for 10 minutes','Ask how you can help someone'] } },
  digital: { xp:3, list:['Check your screen time and note the number','Put your phone in another room for an hour','Turn off one type of notification','Swap one scroll session for a walk or a book','Leave your phone behind on a short walk','Charge your phone outside the bedroom','No phone for the first 30 minutes of the day','Log out of one app you check too often'] },
  study: { xp:4, list:['Study for 25 minutes with no distractions','Do five practice problems','Explain one concept out loud in your own words','Summarise yesterday\u2019s study from memory','Make flashcards for one topic','Review your mistakes from last time','Read one section and note three key points','Test yourself without looking at your notes'],
    byDetail:{ 'Exam revision':['Do 15 minutes of past-paper questions','Revise one topic from your timetable','Make a one-page summary of a topic','Test yourself from memory','Review your mistakes','Do one timed question'] } },
  custom: { xp:4, list:['Practise for 20 minutes','Work on one weakness for 10 minutes','Watch one tutorial or technique video','Review what went well last session','Practise something you find hard','Warm up and drill the basics'],
    byDetail:{ 'Dance':['Learn eight counts of a new routine','Practise one move slowly in front of a mirror','Dance to one song you love','Work on balance and posture for 10 minutes','Watch a tutorial and try it'],
      'Climbing':['Do 10 minutes of finger and shoulder prep','Climb five routes below your limit','Work on footwork or balance','Review your sends and projects','Stretch your shoulders and hips'],
      'Martial arts':['Shadow-box or drill for 10 minutes','Practise one technique 20 times each side','Work on footwork and balance','Stretch hips and hamstrings','Watch a technique video'],
      'Football':['Do 100 touches or juggles','Pass against a wall for 10 minutes','Work on your weaker foot','Do a short fitness circuit','Practise shooting'],
      'Tennis':['Hit against a wall for 15 minutes','Practise serves for 10 minutes','Do footwork drills','Watch a technique video','Do a short fitness drill'] } }
};
Object.assign(ROUTINES, {
  money: { mini:'Check your balance and log today\u2019s spending.', steps:[
    { n:'Check in (2 min)', how:'Look at your balance and today\u2019s spending.' },
    { n:'Do one money action', how:'Move money, pay a bill, cancel something or log what you spent.' },
    { n:'Note your decision', how:'Write one line on what you decided and why.' } ] },
  nutrition: { mini:'Add one vegetable or a glass of water to a meal.', steps:[
    { n:'Plan the day\u2019s meals (2 min)', how:'Decide roughly what you will eat so you are not choosing when hungry.' },
    { n:'Make one healthy choice at each meal', how:'Add a vegetable, choose water, or add protein.' },
    { n:'Log how it went', how:'One line: what worked, what was hard.' } ] },
  sleep: { mini:'Set your bedtime alarm and put your phone away 30 minutes before bed.', steps:[
    { n:'Log last night\u2019s sleep', how:'Enter the hours below. It takes ten seconds.' },
    { n:'Morning daylight (10 min)', how:'Go outside or sit by a window. Light early in the day helps set your body clock.' },
    { n:'Evening wind-down', how:'Screens off, lights low, and the same routine each night.' } ] },
  outdoors: { mini:'Go outside for 10 minutes.', steps:[
    { n:'Step outside', how:'Any green space or quiet street counts.' },
    { n:'Be present', how:'Leave the headphones out for at least part of it and notice what is around you.' },
    { n:'Log your minutes', how:'Enter the time below.' } ] },
  connection: { mini:'Send one message to someone you care about.', steps:[
    { n:'Pick one person', how:'Someone you have been meaning to contact.' },
    { n:'Reach out', how:'A call or voice note means more than a reaction or a like.' },
    { n:'Be present', how:'Phone away, full attention for the conversation.' } ] },
  digital: { mini:'Log your screen time and keep your phone out of reach for 30 minutes.', steps:[
    { n:'Check your screen time (1 min)', how:'Look at yesterday\u2019s number without judging it, and log it below.' },
    { n:'Choose one phone-free block', how:'Meals, the first 30 minutes of the day, or the hour before bed work well.' },
    { n:'Replace one scroll', how:'Swap a scroll for a walk, a book, a call or a drink of water.' } ] },
  study: { mini:'10 minutes of focused study and 3 practice questions.', steps:[
    { n:'Set a goal (1 min)', how:'Write the one thing you want to understand or finish.' },
    { n:'Focused study block (25 min)', how:'Timer on, phone away. Start with the hardest part.' },
    { n:'Recall from memory (5 min)', how:'Close your notes and write down everything you remember.' },
    { n:'Note what is next', how:'One line so tomorrow starts instantly.' } ] }
});


/* ═══ DAILY METRICS FOR WELLBEING SKILLS ═══ */
const METRICS = {
  sleep:      { key:'sleepLog',  label:'Hours slept last night', unit:'h',  step:0.5 },
  digital:    { key:'screenLog', label:'Screen time yesterday (minutes)', unit:'min', step:5 },
  outdoors:   { key:'outLog',    label:'Minutes outside today', unit:'min', step:5 },
  connection: { key:'connLog',   label:'People you connected with today', unit:'', step:1 },
  nutrition:  { key:'mealLog',   label:'Healthy meals today', unit:'', step:1 }
};
function metricCard(skill){
  const m = METRICS[skill.subtype]; if (!m) return '';
  const log = skill[m.key] || {};
  const days = Array.from({ length: 7 }, (_, i) => dateOffset(-6 + i));
  const vals = days.map(d => log[d] || 0);
  const max = Math.max(1, ...vals);
  const bars = vals.map(v => `<div class="col ${v ? 'filled' : ''}" style="height:${Math.max(4, Math.round(v / max * 40))}px"></div>`).join('');
  const nz = vals.filter(v => v > 0);
  const avg = nz.length ? (nz.reduce((a, b) => a + b, 0) / nz.length).toFixed(1) : '\u2013';
  const cur = log[today()];
  return `<div class="card" style="padding:12px;margin-top:8px"><b>${esc(m.label)}</b>
    <div class="row" style="gap:8px;margin-top:8px"><input type="number" inputmode="decimal" min="0" step="${m.step}" value="${cur === undefined ? '' : cur}" data-metric="${m.key}" placeholder="0" style="max-width:120px"><span class="small dim">${m.unit}</span></div>
    <div class="bar-chart" style="height:44px;margin-top:10px">${bars}</div>
    <div class="small dim" style="margin-top:6px">Last 7 days average: ${avg} ${m.unit}</div></div>`;
}
function savedCard(skill){
  const debt = skill.detail === 'Pay off debt';
  return `<div class="card" style="padding:12px;margin-top:8px"><b>${debt ? 'Debt paid off so far' : 'Saved so far'} (\u00A3)</b>
    <div class="row" style="gap:8px;margin-top:8px"><input type="number" inputmode="decimal" min="0" step="10" value="${skill.saved || ''}" data-metric="saved" placeholder="0" style="max-width:160px"></div>
    <div class="small dim" style="margin-top:6px">Update this whenever your total changes. ${debt ? '' : 'Savings milestones tick themselves when you pass them.'}</div></div>`;
}
function autoRule(skill, m){
  const sub = skill.subtype;
  if (sub === 'money'){
    const mm = m.match(/^save\s*\u00A3([\d,]+)/i);
    if (mm) return (skill.saved || 0) >= parseInt(mm[1].replace(/,/g, ''), 10);
  }
  if (sub === 'nutrition'){
    const wl = skill.weightLog || {}, ds = Object.keys(wl).sort();
    if (/^record your starting weight/i.test(m)) return ds.length >= 1;
    const mm = m.match(/lose (\d+)% of your starting weight/i);
    if (mm) return ds.length >= 2 && ((wl[ds[0]] - wl[ds[ds.length - 1]]) / wl[ds[0]] * 100) >= +mm[1];
  }
  if (sub === 'sleep'){
    const sl = skill.sleepLog || {};
    if (/keep a sleep log for a week/i.test(m)) return Object.keys(sl).length >= 7;
    const mm = m.match(/(\d+)\+ hours for (\d+) nights/i);
    if (mm){
      let run = 0;
      for (let i = 0; i < 120; i++){
        const d = dateOffset(-i);
        if (sl[d] >= +mm[1]) run++;
        else if (i === 0 && sl[d] === undefined) continue;
        else break;
      }
      return run >= +mm[2];
    }
  }
  return undefined;
}
function openWeightModal(skill){
  const wl = skill.weightLog || {}, ds = Object.keys(wl).sort();
  const vals = ds.map(d => wl[d]);
  const cur = wl[today()];
  const change = vals.length >= 2 ? ((vals[vals.length - 1] - vals[0]) / vals[0] * 100) : null;
  openModal(`<button class="back-btn" onclick="closeModal()">\u2039 Back</button><h2>Weight log</h2>
    <div class="card"><div class="row" style="gap:8px"><input type="number" inputmode="decimal" min="0" step="0.1" id="wt-input" placeholder="${wUnit()}" value="${cur ? dispW(cur) : ''}"><button class="primary" data-weight-save="${esc(skill.id)}">Save today</button></div>
      <div class="small dim" style="margin-top:8px">Weigh yourself at the same time of day. One reading is noisy, so look at the trend.</div></div>
    ${vals.length >= 2 ? `<div class="card">${sparkline(vals)}<div class="row between small" style="margin-top:6px"><span class="dim">${dispW(vals[0])} ${wUnit()} \u2192 ${dispW(vals[vals.length - 1])} ${wUnit()}</span><b class="mono">${change > 0 ? '+' : ''}${change.toFixed(1)}%</b></div></div>` : ''}
    ${ds.slice(-8).reverse().map(d => `<div class="logrow"><span>${esc(fmtDate(d))}</span><b class="mono">${dispW(wl[d])} ${wUnit()}</b></div>`).join('')}`);
}

Object.assign(GEN_POOLS.money, { list: GEN_POOLS.money.list.concat(['Compare prices before one purchase','Check your bank app for charges you do not recognise','Transfer a small amount to savings, even \u00A31','Wait 24 hours before one non-essential purchase','Cook at home instead of buying a meal','Pause or cancel a subscription you barely use','Look up the interest rate on your savings','Give your savings goal a date','Review your spending from last week','Find one bill you could negotiate or switch','Read one short article on personal finance','Sell or donate one thing you no longer use','Plan next week\u2019s groceries around a budget','Note one money win from this week','Tidy your financial paperwork for 10 minutes','Round up one purchase and save the difference','Check that your savings are somewhere safe']) });
GEN_POOLS.money.byDetail['Budgeting'] = GEN_POOLS.money.byDetail['Budgeting'].concat(['Compare your spending to your plan so far this month','Move money between categories if needed','Add up what you spent on food this week','Find one category you can trim by 10%','Check upcoming bills for the next two weeks','Make a no-spend plan for tomorrow','Write down your three biggest expenses','Set a spending limit for the weekend']);
GEN_POOLS.money.byDetail['Pay off debt'] = GEN_POOLS.money.byDetail['Pay off debt'].concat(['Check your balance and note the change','Find a small expense to redirect to debt','Read about the avalanche and snowball methods','Look for a lower-interest option and compare','Update your payoff chart or list','Plan a small reward for your next milestone','Check that every payment is set up on time']);
GEN_POOLS.money.byDetail['Investing basics'] = GEN_POOLS.money.byDetail['Investing basics'].concat(['Read about how compound growth works','Learn what an index fund is','Look up the difference between a stocks and shares ISA and a pension','Review how much of your income you could invest','Learn what a diversified portfolio means','Read about why timing the market is hard','Check what your workplace pension offers']);
Object.assign(GEN_POOLS.nutrition, { list: GEN_POOLS.nutrition.list.concat(['Add a handful of nuts or seeds to a snack','Eat a different coloured vegetable today','Drink a glass of water first thing','Choose wholegrain for one meal','Prepare a healthy snack in advance','Have a meal without screens','Cook with one herb or spice you rarely use','Swap a processed snack for fruit','Try one new healthy recipe','Eat breakfast with protein and fibre','Check portion sizes at one meal','Stock your fridge with something healthy you can grab','Add beans or lentils to a meal','Drink water instead of a second coffee or fizzy drink']) });
GEN_POOLS.nutrition.byDetail['Lose weight'] = GEN_POOLS.nutrition.byDetail['Lose weight'].concat(['Log your food before you eat it','Go for a 10-minute walk after a meal','Fill half your plate with vegetables','Pause for five minutes before seconds','Swap one high-calorie drink for water','Plan a healthy snack for the afternoon slump','Keep treats out of sight today','Step on the scale or note how your clothes fit','Cook a filling, high-protein meal']);
GEN_POOLS.nutrition.byDetail['Meal prep'] = GEN_POOLS.nutrition.byDetail['Meal prep'].concat(['Cook a batch of grains or beans','Wash and portion fruit and vegetables','Label and date what is in the freezer','Plan one meal that uses your leftovers','Prepare breakfast for tomorrow','Batch-cook one sauce or soup','Clear out and organise one shelf of the fridge','Check your containers and gather what you need']);
Object.assign(GEN_POOLS.sleep, { list: GEN_POOLS.sleep.list.concat(['Open the window or air your bedroom for 10 minutes','Take a warm shower or bath in the evening','Do five minutes of gentle stretching before bed','Read a few pages of a paper book in bed','Write down any worries before bed','Keep your phone charging outside the bedroom','Stop work or study an hour before bed','Choose a calming sound or silence for bedtime','Get out of bed at the same time as yesterday','Have a light, early dinner','Dim your screens and use night mode','Take a short walk in the daylight after lunch','Keep naps under 20 minutes today','Set your bedtime alarm for tonight']) });
Object.assign(GEN_POOLS.outdoors, { list: GEN_POOLS.outdoors.list.concat(['Take a short walk after a meal','Sit outside for five minutes with no phone','Visit a park you have not been to in a while','Look for birds or insects for five minutes','Walk to one errand instead of driving','Take your lunch outside','Listen to an outdoor sound for a full minute','Notice how the weather feels on your skin','Stretch or exercise outdoors','Watch the sunset or sunrise if you can','Photograph one thing you find beautiful outside']) });
GEN_POOLS.outdoors.byDetail['Gardening'] = GEN_POOLS.outdoors.byDetail['Gardening'].concat(['Check the soil moisture with your finger','Harvest or pinch back something','Label your plants','Sow or plant something new','Look up what your plants need this month','Turn the soil or refresh a pot','Collect a few leaves or stems for the compost']);
GEN_POOLS.outdoors.byDetail['Hiking'] = GEN_POOLS.outdoors.byDetail['Hiking'].concat(['Check the weather for your next hike','Break in or check your footwear','Walk up and down stairs for 10 minutes','Review the safety basics and your emergency plan','Pack water and a snack in your bag','Walk somewhere with a hill']);
Object.assign(GEN_POOLS.connection, { list: GEN_POOLS.connection.list.concat(['Ask someone how they are, then really listen','Write a short thank-you message','Invite someone for a walk or a coffee','Send a photo with a note about why it made you think of them','Check in on someone who has been going through something','Compliment someone sincerely','Start a conversation with a neighbour or colleague','Put your phone away during a conversation','Reply to an invite or message you have left waiting','Plan a catch-up for this week']) });
GEN_POOLS.connection.byDetail['Family time'] = GEN_POOLS.connection.byDetail['Family time'].concat(['Ask about a favourite family memory','Cook or eat together','Play a quick game together','Help someone at home without being asked','Call a grandparent, cousin or old family friend','Write down something you appreciate about someone']);
GEN_POOLS.connection.byDetail['Volunteering'] = GEN_POOLS.connection.byDetail['Volunteering'].concat(['Write down skills you could offer','Share a volunteering opportunity with a friend','Donate or collect one useful item','Check the schedule for your next shift','Check in with someone you volunteer with','Think about what you want to learn from volunteering']);
Object.assign(GEN_POOLS.digital, { list: GEN_POOLS.digital.list.concat(['Replace a morning scroll with a stretch or a glass of water','Mute a group chat for the day','Unfollow three accounts that drain you','Take a lunch break with no screen','Switch your phone to greyscale','Delete one app you have not opened this week','Put your phone in a drawer for the evening meal','Check email only at set times today']),
  byDetail: {
    'Less social media': ['Check your social media time and note it','Move social apps off your home screen','Set a daily limit on your most-used social app','Log out after each session','Unfollow accounts that make you feel worse','Turn off like and follower notifications','Replace one scroll with a walk, call or book','Post or message something real instead of scrolling','Take a social-free morning','Spend your commute screen-free','Mute one group chat for today','Keep social apps off your phone for one day','Write down what you wanted from your last scroll','Wait 10 minutes before opening a social app'],
    'Phone-free time': ['Leave your phone in another room for one hour','Have a meal with your phone out of sight','No phone for the first 30 minutes of the day','Charge your phone outside the bedroom','Take a walk without your phone','Have a phone-free conversation','Switch on Do Not Disturb for your focus time','Put your phone in a drawer after 9pm','Take a bath or shower phone-free','Leave your phone at home for a short errand','Read a paper book for 20 minutes without checking your phone','Turn off all notifications for two hours'],
    'Digital detox': ['Pick a detox window and tell someone about it','Remove one app or account for the day','Turn off all non-essential notifications','Plan three offline things to do instead','Spend an evening without screens','Do one thing you usually do on your phone on paper','Spend a morning offline','Plan a screen-free half day','Reflect on how you feel without constant checking','Unsubscribe from five newsletters','Clear your phone\u2019s home screen','Write down what you missed and what you did not']
  } });
Object.assign(GEN_POOLS.study, { list: GEN_POOLS.study.list.concat(['Teach the topic to an imaginary student for five minutes','Space out your revision: review what you studied three days ago','Do 10 minutes of the hardest topic first','Write a one-page summary from memory','Do two past examples without looking at the solution','Mark what you do not understand and look it up','Quiz yourself with flashcards for 10 minutes','Draw a diagram of how concepts connect','Study in a different spot for a fresh start','Plan tomorrow\u2019s study before you stop','Read the next section before you study it','Watch a short lecture and write three key points']) });
GEN_POOLS.study.byDetail['Exam revision'] = GEN_POOLS.study.byDetail['Exam revision'].concat(['Check your syllabus and tick off what you can do','Do a mixed set of questions from different topics','Write a list of formulas or key facts from memory','Mark a past paper and note the lost marks','Revise your weakest topic for 20 minutes','Make a "one thing I always forget" list','Practise a full answer under time pressure','Sort your notes into must-know and nice-to-know']);
Object.assign(GEN_POOLS.custom, { list: GEN_POOLS.custom.list.concat(['Record or note your progress today','Do five minutes of focused repetition','Try a harder variation of something you already know','Warm up properly before you practise','Watch someone better than you and note one thing to copy','Set a small goal for the next session','Practise slowly and focus on form','Teach someone one thing you have learned','Cool down, stretch and reflect for five minutes']) });
Object.keys(GEN_POOLS.custom.byDetail).forEach(k => {
  const extra = { 'Dance':['Dance freestyle for one song','Practise turns or balance for 10 minutes','Record yourself and review one thing','Stretch hips and hamstrings','Learn the next 8 counts of a routine','Practise your posture and arms'],
    'Climbing':['Practise downclimbing or controlled falls safely','Work on one hold type, like crimps or slopers','Do 10 minutes of core work','Plan your route before you start','Practise breathing and resting on the wall','Stretch your forearms and shoulders'],
    'Martial arts':['Practise your stance and balance for five minutes','Do 20 reps of one strike or movement','Work on flexibility for kicks','Visualise one technique step by step','Do a short conditioning set','Practise falling or rolling safely'],
    'Football':['Practise first touch against a wall','Dribble through cones or objects','Practise passing with the inside of your foot','Work on a skill move','Do a sprint-and-recover set','Practise weak-foot shooting'],
    'Tennis':['Practise your serve toss for 10 minutes','Work on your forehand against a wall','Practise footwork and split-step','Hit 20 backhands in a row','Shadow-swing your strokes slowly','Do a short fitness or agility drill'] }[k] || [];
  GEN_POOLS.custom.byDetail[k] = GEN_POOLS.custom.byDetail[k].concat(extra);
});
QUEST_POOLS.coding.c.push('build a countdown timer','create a simple notes app','make a random quote generator','build a tip calculator','write a script that sorts a list of files','create a simple habit tracker','build a flashcard app','clone a simple landing page');
QUEST_POOLS.business.t.push('write down three assumptions to test','talk to someone who might use your idea','sketch a simple pricing idea','reach out to one possible partner','review what you spent and earned this week','write one sentence about who you help');
QUEST_POOLS.reading.f.push('questions you want answered by the end','how this connects to something you know','one idea you disagree with','the structure of each chapter','people, places and dates worth remembering','what the author wants you to feel or do');
QUEST_POOLS.publicspeaking.t.push('why small habits matter','a time you changed your mind','what makes a good teacher','a place that changed you','why you should try something new','a lesson from a mistake at work');
QUEST_POOLS.instrument.t.push('learn a short riff or phrase by ear','practise playing quietly with control','practise starting and stopping together with a metronome','play along with a recording','learn the first section of a new piece','work on rhythm by clapping it first');
QUEST_POOLS.language.t.push('talking about your job','describing your home','ordering a meal','asking for help','talking about your family','making plans with a friend','shopping for clothes','talking about your health','describing your morning routine','talking about travel');
QUEST_POOLS.writing.s.push('a letter from a stranger','a promise broken','a smell that brings memories back','a town after midnight','an argument at a dinner table','a secret kept for years','the first snow','a message that arrives too late');
QUEST_POOLS.art.s.push('a coffee cup in morning light','a pair of old boots','a crowded train station','a face in profile','a plant on a windowsill','a city skyline at dusk','a hand holding something','a reflection in water');
QUEST_POOLS.engineering.c.push('trace a signal or load path through a simple system','estimate an answer before calculating it','explain a concept to a beginner in writing','list assumptions behind a formula','sketch a free-body diagram');
QUEST_POOLS.cooking.d.push('a vegetable curry','scrambled eggs done properly','a simple tomato sauce','roast vegetables with herbs','a fresh fruit salad with a dressing','homemade soup from leftovers','a stir-fried rice dish');

GEN_POOLS.nutrition.byDetail['Lose weight'] = GEN_POOLS.nutrition.byDetail['Lose weight'].concat(['Eat your protein first at one meal','Swap one snack for fruit or veg','Plan tomorrow\u2019s meals tonight']);
GEN_POOLS.nutrition.byDetail['Meal prep'] = GEN_POOLS.nutrition.byDetail['Meal prep'].concat(['Roast a tray of vegetables for the week','Cook a batch of protein','Set up a snack box for tomorrow','Plan a no-cook meal for a busy day','Check what needs using up before it spoils','Write a shopping list by recipe']);
GEN_POOLS.digital.byDetail['Phone-free time'] = GEN_POOLS.digital.byDetail['Phone-free time'].concat(['Spend 30 minutes on a hobby with your phone out of reach','Leave your phone in your bag at a social event','Go to bed with your phone outside the bedroom','Have a phone-free breakfast','Take the first 10 minutes of a commute without your phone','Use a paper notebook instead of your phone for notes today']);
GEN_POOLS.digital.byDetail['Digital detox'] = GEN_POOLS.digital.byDetail['Digital detox'].concat(['Switch off your phone for a set block','Delete the news app for a day','Replace one screen activity with an outdoor one','Ask someone to hold you to a screen-free hour','Spend time with a hobby you do offline','Review what you actually missed after a break']);
GEN_POOLS.money.byDetail['Pay off debt'] = GEN_POOLS.money.byDetail['Pay off debt'].concat(['Celebrate one payment made, however small','Write down why you want to be debt-free','Look at your total debt falling over time','Avoid one new purchase on credit today','Check for fees or penalties on any account','Read one article on handling debt','Make an extra payment if you can']);
GEN_POOLS.money.byDetail['Investing basics'] = GEN_POOLS.money.byDetail['Investing basics'].concat(['Learn what a fund fee (OCF) is and why it matters','Read about risk and how much you can handle','Learn what inflation does to cash savings','Write your own investing rules in a few lines','Learn what a bond is in simple terms','Look up what an ISA allowance is','Read about the difference between active and passive funds']);
GEN_POOLS.money.byDetail['Budgeting'] = GEN_POOLS.money.byDetail['Budgeting'].concat(['Check that your direct debits match what you expect','Pick one \u201Cfun money\u201D amount for the week','Review your largest spending category','Check your subscriptions list']);
GEN_POOLS.study.byDetail['Exam revision'] = GEN_POOLS.study.byDetail['Exam revision'].concat(['Make a mind map of one topic','Explain a topic out loud without notes','Do 10 minutes on a topic you have been avoiding','Check the mark scheme and see what earns marks']);
GEN_POOLS.outdoors.byDetail['Gardening'] = GEN_POOLS.outdoors.byDetail['Gardening'].concat(['Water in the morning or evening instead of midday','Pull a few weeds at the root','Feed or mulch one plant','Make a plan sketch of your growing space']);
GEN_POOLS.outdoors.byDetail['Hiking'] = GEN_POOLS.outdoors.byDetail['Hiking'].concat(['Practise a hill walk at a steady pace','Learn to read one map symbol or navigation tip','Check your first aid kit','Pack and weigh your bag','Do 10 minutes of ankle and balance work','Look at photos or reports of a route you want to try']);
GEN_POOLS.connection.byDetail['Family time'] = GEN_POOLS.connection.byDetail['Family time'].concat(['Cook a family recipe together','Ask someone to teach you something','Go for a walk together','Send a photo of something that made you smile','Plan a tradition for the holidays','Read or listen to something together']);
GEN_POOLS.connection.byDetail['Volunteering'] = GEN_POOLS.connection.byDetail['Volunteering'].concat(['Learn about the impact of your cause','Offer to help a neighbour','Share your volunteering story with a friend','Sign up for another shift','Set a goal for hours this month','Thank someone you volunteer alongside']);
GEN_POOLS.connection.byDetail['Friendships'] = [].concat(GEN_POOLS.connection.list, ['Remember something a friend mentioned and follow up','Share something you found useful or funny','Suggest a regular call or walk','Say yes to an invitation','Write a long message to someone','Offer to help a friend with something']);
GEN_POOLS.custom.byDetail['Dance'] = GEN_POOLS.custom.byDetail['Dance'].concat(['Learn one new step and drill it','Practise a transition between two moves','Dance in a different style for one song','Warm up your ankles, hips and spine','Work on your counting and timing','Watch a performer and note one thing to try']);
GEN_POOLS.custom.byDetail['Climbing'] = GEN_POOLS.custom.byDetail['Climbing'].concat(['Practise reading a route from the ground','Work on a move you keep failing','Climb a route slowly and quietly','Do a short mobility routine for hips','Climb the same route three times and improve it','Rest and review your session']);
GEN_POOLS.custom.byDetail['Martial arts'] = GEN_POOLS.custom.byDetail['Martial arts'].concat(['Practise a combination slowly in front of a mirror','Work on your guard and distance','Shadow-box for three rounds','Review a belt syllabus or forms','Practise breathing with each strike','Do a short mobility routine']);
GEN_POOLS.custom.byDetail['Football'] = GEN_POOLS.custom.byDetail['Football'].concat(['Practise turning with the ball','Do a juggling challenge','Work on striking the ball cleanly','Practise receiving passes on the move','Do a short agility ladder or cone drill','Watch a match and note a position or movement']);
GEN_POOLS.custom.byDetail['Tennis'] = GEN_POOLS.custom.byDetail['Tennis'].concat(['Work on your volley against a wall','Practise your return stance','Do a short running and recovery drill','Practise consistent cross-court rallies','Work on your grip and swing path','Watch a match and note one tactic']);

GEN_POOLS.digital.byDetail['Less social media'] = GEN_POOLS.digital.byDetail['Less social media'].concat(['Replace one social check with a message to a real person','Mute notifications for a whole afternoon','Search for something specific instead of scrolling the feed','Set a timer before you open a social app','Delete an app from your phone and use the website instead','Notice what you feel after you scroll']);

function openRoutineModal(skill, quest){
  curWorkoutQuest = quest;
  const base = ROUTINES[skill.subtype] || ROUTINES.custom;
  const custom = skill.config && skill.config.routine;
  const steps = custom && custom.length ? custom.map(n => ({ n, how: '' })) : base.steps;
  const prog = workoutProgress(quest.id);
  const idx = currentMilestoneIdx(skill);
  const milestone = idx >= 0 && skill.ladder ? skill.ladder[idx] : null;
  const cards = steps.map((s, i) => {
    const on = (prog[i] || [])[0];
    return `<div class="ex-card ${on ? 'done' : ''}" id="ex-${i}">
      <div class="ex-head"><b>${esc(s.n)}</b></div>
      <div class="set-row"><button class="set-btn ${on ? 'on' : ''}" data-set="${i}:0" aria-label="Done">\u2713</button></div>
      ${s.how ? `<div class="how">${esc(s.how)}</div>` : ''}</div>`;
  }).join('');
  const sid = esc(skill.id);
  const tb = (tool, label) => `<button class="ghost tool-btn" data-tool="${sid}|${tool}">${label}</button>`;
  const logInput = (f, label, val, step) => `<div style="flex:1;min-width:90px"><label class="small dim" style="display:block;margin-bottom:4px">${label}</label><input type="number" inputmode="decimal" min="0" step="${step || 1}" value="${val || ''}" data-logf="${f}"></div>`;
  let tools = '';
  const sub = skill.subtype;
  if (sub === 'language'){
    tools += `<button class="ghost tool-btn" data-vocab="${sid}">Vocab trainer (${dueVocab(skill).length} due)</button>`;
    const ll = (skill.langLog || {})[today()] || {};
    tools += `<div class="card" style="padding:12px;margin-top:8px"><b>Practice today (minutes)</b><div class="row" style="gap:8px;margin-top:8px">${logInput('lang:listen', 'Listening', ll.listen)}${logInput('lang:speak', 'Speaking', ll.speak)}</div><div class="small dim" style="margin-top:6px">Last 7 days: ${sum7(skill.langLog, 'listen')} min listening \u00B7 ${sum7(skill.langLog, 'speak')} min speaking</div></div>`;
  }
  if (sub === 'reading'){
    tools += `<button class="ghost tool-btn" data-books="${sid}">Books tracker</button>`;
    const rl = (skill.readLog || {})[today()] || {};
    tools += `<div class="card" style="padding:12px;margin-top:8px"><b>Minutes read today</b><div class="row" style="gap:8px;margin-top:8px">${logInput('read:min', 'Minutes', rl.min)}</div><div class="small dim" style="margin-top:6px">Last 7 days: ${sum7(skill.readLog, 'min')} min</div></div>`;
  }
  if (sub === 'writing'){
    const total = Object.values(skill.wordLog || {}).reduce((a, b) => a + b, 0);
    const tgt = (skill.config && skill.config.wordTarget) || 300;
    const todayW = (skill.wordLog || {})[today()] || 0;
    let streak = 0; for (let i = (todayW >= tgt ? 0 : 1); i < 400; i++){ if (((skill.wordLog || {})[dateOffset(-i)] || 0) >= tgt) streak++; else break; }
    tools += `<div class="card" style="padding:12px;margin-top:8px"><b>Words written today</b>
      <div class="row" style="gap:8px;margin-top:8px"><input type="number" inputmode="numeric" min="0" step="10" value="${todayW || ''}" data-wordlog="1" placeholder="0"><span class="small dim">target</span><input type="number" inputmode="numeric" min="50" step="50" value="${tgt}" data-logf="cfg:wordTarget" style="width:90px"></div>
      <div class="bar"><i style="width:${Math.min(100, Math.round(todayW / tgt * 100))}%"></i></div>
      <div class="small dim" style="margin-top:6px">${todayW} / ${tgt} today \u00B7 target streak ${streak} day${streak === 1 ? '' : 's'} \u00B7 total ${total.toLocaleString()} words</div></div>`;
  }
  if (sub === 'cooking'){
    const q = encodeURIComponent((quest.text || '').replace(/^[^:]+:\s*Cook\s*/i, '') + ' recipe');
    tools += `<a class="tool-btn" style="display:block;text-align:center;padding:12px;border:1px solid var(--line);border-radius:8px;color:var(--accent);text-decoration:none;margin-top:6px" href="https://www.google.com/search?q=${q}" target="_blank" rel="noopener">Find a recipe online</a>`;
    tools += tb('recipes', `My recipes (${(skill.recipes || []).length})`);
  }
  if (sub === 'instrument') tools += tb('metronome', 'Metronome') + tb('tuner', 'Tuner');
  if (sub === 'mind') tools += tb('meditate', 'Meditation timer');
  if (sub === 'publicspeaking') tools += tb('record', 'Record yourself');
  if (sub === 'art') tools += tb('photos', 'Progress photos');
  if (sub === 'engineering') tools += tb('mistakes', `Mistake log (${(skill.mistakes || []).length})`);
  if (sub === 'business'){
    const bl = (skill.bizLog || {})[today()] || {};
    tools += `<div class="card" style="padding:12px;margin-top:8px"><b>Today\u2019s numbers</b><div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap">${logInput('biz:outreach', 'Outreach', bl.outreach)}${logInput('biz:replies', 'Replies', bl.replies)}${logInput('biz:revenue', 'Revenue', bl.revenue, 1)}</div>
      <div class="small dim" style="margin-top:6px">Last 7 days: ${sum7(skill.bizLog, 'outreach')} outreach \u00B7 ${sum7(skill.bizLog, 'replies')} replies \u00B7 ${sum7(skill.bizLog, 'revenue')} revenue</div></div>`;
  }
  if (METRICS[sub]) tools += metricCard(skill);
  if (sub === 'money') tools += savedCard(skill);
  if (sub === 'nutrition' && skill.detail === 'Lose weight') tools += tb('weight', `Weight log (${Object.keys(skill.weightLog || {}).length})`);
  if (sub === 'study') tools += tb('mistakes', `Mistake log (${(skill.mistakes || []).length})`);
  tools += `<button class="ghost tool-btn" data-tool="${sid}|routine">Edit this routine</button>`;
  const done = state.quests[today()] && state.quests[today()][quest.id];
  openModal(`
    <button class="back-btn" onclick="closeModal()">\u2039 Back</button>
    <h2>${esc(quest.text)}</h2>
    <div class="notice">${esc(skill.name)} \u00B7 daily quest</div>
    ${milestone ? `<p class="small dim">Current milestone: <b>${esc(milestone)}</b></p>` : ''}
    <div class="style-box"><b>Short on time?</b><br>${esc(base.mini)} Use Partial when you tick the quest and you still keep your streak.</div>
    <p class="small dim" style="margin-bottom:10px">Work through the steps and tick each as you go.</p>
    ${cards}
    ${tools}
    <button class="ghost tool-btn" data-focus-skill="${sid}">Start a 25-minute focus timer</button>
    <button class="primary" style="width:100%;margin-top:8px" id="finish-workout">${done ? 'Quest already ticked \u2713' : 'Complete quest & tick'}</button>
  `);
}
function startFocusFor(skillId){
  closeModal();
  if (!focusTimer.running){
    focusTimer.mode = 'focus';
    focusTimer.duration = focusDur('focus');
    focusTimer.remaining = focusTimer.duration;
    focusTimer.startedAt = null;
    focusTimer.skillId = skillId;
  }
  navTo('focus');
  if (!focusTimer.running) startTimer();
}


/* ═══ SKILL TOOLS ═══ */
const metro = { ctx: null, iv: null, on: false, bpm: 80, next: 0, beat: 0 };
function stopMetro(){ metro.on = false; if (metro.iv) clearInterval(metro.iv); metro.iv = null; }
function toggleMetro(){
  if (metro.on){ stopMetro(); const b = document.getElementById('metro-toggle'); if (b) b.textContent = 'Start'; return; }
  try {
    metro.ctx = metro.ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (metro.ctx.resume) metro.ctx.resume();
  } catch(e){ showToast('Sound not available', 'var(--danger)'); return; }
  metro.on = true; metro.beat = 0; metro.next = metro.ctx.currentTime + 0.05;
  metro.iv = setInterval(() => {
    if (!document.getElementById('metro-bpm')){ stopMetro(); return; }
    while (metro.next < metro.ctx.currentTime + 0.12){
      const o = metro.ctx.createOscillator(), g = metro.ctx.createGain();
      o.frequency.value = metro.beat % 4 === 0 ? 1400 : 1000;
      g.gain.setValueAtTime(0.4, metro.next); g.gain.exponentialRampToValueAtTime(0.001, metro.next + 0.05);
      o.connect(g); g.connect(metro.ctx.destination); o.start(metro.next); o.stop(metro.next + 0.06);
      metro.next += 60 / metro.bpm; metro.beat++;
    }
  }, 25);
  const b = document.getElementById('metro-toggle'); if (b) b.textContent = 'Stop';
}
function setBpm(v){
  metro.bpm = Math.max(30, Math.min(240, Math.round(v)));
  const e = document.getElementById('metro-bpm'); if (e) e.textContent = metro.bpm;
  const r = document.getElementById('metro-range'); if (r) r.value = metro.bpm;
}
function autoCorrelate(buf, sampleRate){
  const SIZE = buf.length; let rms = 0;
  for (let i = 0; i < SIZE; i++) rms += buf[i] * buf[i];
  rms = Math.sqrt(rms / SIZE); if (rms < 0.01) return -1;
  let r1 = 0, r2 = SIZE - 1; const thres = 0.2;
  for (let i = 0; i < SIZE / 2; i++) if (Math.abs(buf[i]) < thres){ r1 = i; break; }
  for (let i = 1; i < SIZE / 2; i++) if (Math.abs(buf[SIZE - i]) < thres){ r2 = SIZE - i; break; }
  const b = buf.slice(r1, r2), n = b.length, c = new Array(n).fill(0);
  for (let i = 0; i < n; i++) for (let j = 0; j < n - i; j++) c[i] += b[j] * b[j + i];
  let d = 0; while (d < n - 1 && c[d] > c[d + 1]) d++;
  let maxv = -1, maxp = -1;
  for (let i = d; i < n; i++) if (c[i] > maxv){ maxv = c[i]; maxp = i; }
  if (maxp <= 0) return -1;
  let T0 = maxp;
  if (maxp > 0 && maxp < n - 1){ const x1 = c[maxp - 1], x2 = c[maxp], x3 = c[maxp + 1]; const a = (x1 + x3 - 2 * x2) / 2, bb = (x3 - x1) / 2; if (a) T0 = T0 - bb / (2 * a); }
  return sampleRate / T0;
}
const NOTE_NAMES = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
function noteInfo(freq){
  const n = 12 * Math.log2(freq / 440) + 69, r = Math.round(n);
  return { name: NOTE_NAMES[((r % 12) + 12) % 12] + (Math.floor(r / 12) - 1), cents: Math.round((n - r) * 100) };
}
let tuner = { ctx: null, stream: null, raf: 0 };
function stopTuner(){ if (tuner.raf) cancelAnimationFrame(tuner.raf); tuner.raf = 0; if (tuner.stream) tuner.stream.getTracks().forEach(t => t.stop()); tuner.stream = null; if (tuner.ctx){ try { tuner.ctx.close(); } catch(e){} tuner.ctx = null; } const b = document.getElementById('tuner-toggle'); if (b) b.textContent = 'Start tuner'; }
async function toggleTuner(){
  if (tuner.stream){ stopTuner(); return; }
  try {
    tuner.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    tuner.ctx = new (window.AudioContext || window.webkitAudioContext)();
    const src = tuner.ctx.createMediaStreamSource(tuner.stream), an = tuner.ctx.createAnalyser(); an.fftSize = 2048; src.connect(an);
    const buf = new Float32Array(an.fftSize);
    const b = document.getElementById('tuner-toggle'); if (b) b.textContent = 'Stop tuner';
    const loop = () => {
      const out = document.getElementById('tuner-note');
      if (!out){ stopTuner(); return; }
      an.getFloatTimeDomainData(buf);
      const f = autoCorrelate(buf, tuner.ctx.sampleRate);
      if (f > 60 && f < 1500){ const ni = noteInfo(f); out.textContent = ni.name; document.getElementById('tuner-cents').textContent = (ni.cents > 0 ? '+' : '') + ni.cents + ' cents' + (Math.abs(ni.cents) <= 5 ? ' \u2014 in tune' : ni.cents > 0 ? ' \u2014 too sharp' : ' \u2014 too flat'); document.getElementById('tuner-hz').textContent = f.toFixed(1) + ' Hz'; }
      tuner.raf = requestAnimationFrame(loop);
    };
    loop();
  } catch(e){ stopTuner(); showToast('Microphone not available', 'var(--danger)'); }
}
let med = { end: 0, iv: null, mins: 10, start: 0, skillId: null };
function stopMed(){ if (med.iv) clearInterval(med.iv); med.iv = null; }
function startMed(skillId, mins){
  stopMed(); med.mins = mins; med.skillId = skillId; med.start = Date.now(); med.end = med.start + mins * 60000;
  const tick = () => {
    const el = document.getElementById('med-time');
    if (!el){ stopMed(); return; }
    const rem = Math.ceil((med.end - Date.now()) / 1000);
    if (rem <= 0){
      stopMed(); el.textContent = '0:00';
      const sk = state.skills.find(s => s.id === med.skillId);
      if (sk){ sk.medLog = sk.medLog || {}; sk.medLog[today()] = (sk.medLog[today()] || 0) + med.mins; persistState(); }
      beep(); vibrate();
      const ph = document.getElementById('med-phase'); if (ph) ph.textContent = 'Session complete \u2014 tick your quest';
      return;
    }
    el.textContent = Math.floor(rem / 60) + ':' + pad(rem % 60);
    const sec = (Date.now() - med.start) / 1000 % 10;
    const ph = document.getElementById('med-phase'), ci = document.getElementById('med-circle');
    if (ph) ph.textContent = sec < 4 ? 'Breathe in' : 'Breathe out slowly';
    if (ci) ci.style.transform = sec < 4 ? 'scale(1.15)' : 'scale(0.85)';
  };
  tick(); med.iv = setInterval(tick, 250);
}
let rec = { mr: null, stream: null, chunks: [] };
async function toggleRecord(){
  const btn = document.getElementById('rec-toggle');
  if (rec.mr && rec.mr.state === 'recording'){ rec.mr.stop(); return; }
  if (typeof MediaRecorder === 'undefined'){ showToast('Recording not supported here', 'var(--danger)'); return; }
  try {
    rec.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    rec.chunks = []; rec.mr = new MediaRecorder(rec.stream);
    rec.mr.ondataavailable = e => { if (e.data.size) rec.chunks.push(e.data); };
    rec.mr.onstop = () => {
      rec.stream.getTracks().forEach(t => t.stop());
      const blob = new Blob(rec.chunks, { type: rec.mr.mimeType || 'audio/mp4' });
      const au = document.getElementById('rec-audio'); if (au){ au.src = URL.createObjectURL(blob); au.classList.remove('hide'); }
      const b = document.getElementById('rec-toggle'); if (b) b.textContent = 'Record again';
    };
    rec.mr.start();
    if (btn) btn.textContent = 'Stop recording';
  } catch(e){ showToast('Microphone not available', 'var(--danger)'); }
}
/* photos in IndexedDB */
function photoDb(){
  return new Promise((res, rej) => {
    const rq = indexedDB.open('the-system-photos', 1);
    rq.onupgradeneeded = () => { const db = rq.result; const st = db.createObjectStore('photos', { keyPath: 'id' }); st.createIndex('skillId', 'skillId'); };
    rq.onsuccess = () => res(rq.result); rq.onerror = () => rej(rq.error);
  });
}
async function photoList(skillId){
  const db = await photoDb();
  return new Promise((res, rej) => { const rq = db.transaction('photos').objectStore('photos').index('skillId').getAll(skillId); rq.onsuccess = () => res(rq.result.sort((a, b) => a.date < b.date ? 1 : -1)); rq.onerror = () => rej(rq.error); });
}
async function photoAdd(skillId, file){
  const url = URL.createObjectURL(file);
  const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
  const max = 900, sc = Math.min(1, max / Math.max(img.width, img.height));
  const cv = document.createElement('canvas'); cv.width = Math.round(img.width * sc); cv.height = Math.round(img.height * sc);
  cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); URL.revokeObjectURL(url);
  const data = cv.toDataURL('image/jpeg', 0.7);
  const db = await photoDb();
  await new Promise((res, rej) => { const tx = db.transaction('photos', 'readwrite'); tx.objectStore('photos').put({ id: newId(), skillId, date: today(), data }); tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
}
async function photoDelete(id){
  const db = await photoDb();
  await new Promise((res, rej) => { const tx = db.transaction('photos', 'readwrite'); tx.objectStore('photos').delete(id); tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
}
function sum7(map, field){ let n = 0; for (let i = 0; i < 7; i++){ const e = map && map[dateOffset(-i)]; if (e) n += (field ? (e[field] || 0) : e); } return n; }
async function openToolModal(skillId, tool){
  const skill = state.skills.find(s => s.id === skillId); if (!skill) return;
  stopMetro(); stopTuner(); stopMed();
  const back = `<button class="back-btn" onclick="stopMetro();stopTuner();stopMed();closeModal()">\u2039 Back</button>`;
  if (tool === 'metronome'){
    openModal(`${back}<h2>Metronome</h2><div style="text-align:center;padding:12px 0"><div class="big mono" id="metro-bpm">${metro.bpm}</div><div class="small dim">beats per minute</div>
      <input type="range" min="30" max="240" value="${metro.bpm}" id="metro-range" data-bpm-range="1" style="margin:16px 0">
      <div class="row" style="gap:8px;justify-content:center"><button data-bpm="-5">\u22125</button><button data-bpm="-1">\u22121</button><button data-bpm="1">+1</button><button data-bpm="5">+5</button></div>
      <button class="primary" style="width:100%;margin-top:16px" id="metro-toggle" data-metro-toggle="1">Start</button></div>
      <p class="small dim">The first beat of each bar of four is higher. Practise slowly first and raise the tempo in small steps.</p>`);
  } else if (tool === 'tuner'){
    openModal(`${back}<h2>Tuner</h2><div style="text-align:center;padding:12px 0"><div class="big mono" id="tuner-note">\u2014</div><div class="small dim" id="tuner-cents" style="margin-top:8px">Play one note at a time</div><div class="small dim" id="tuner-hz"></div>
      <button class="primary" style="width:100%;margin-top:16px" id="tuner-toggle" data-tuner-toggle="1">Start tuner</button></div>
      <p class="small dim">Works best in a quiet room with the instrument close to your phone. It listens through the microphone and nothing is recorded or sent anywhere.</p>`);
  } else if (tool === 'meditate'){
    openModal(`${back}<h2>Meditation timer</h2><div style="text-align:center"><div id="med-circle" style="width:150px;height:150px;border-radius:50%;margin:20px auto;background:var(--accent-bg2);border:2px solid var(--accent);transition:transform 4s ease-in-out;display:grid;place-items:center"><span class="mono" style="font-size:28px" id="med-time">${med.mins}:00</span></div>
      <div id="med-phase" style="min-height:24px;color:var(--accent)">Choose a length</div>
      <div class="row" style="gap:8px;justify-content:center;margin-top:14px">${[5,10,15,20].map(m => `<button class="seg ${m === med.mins ? 'on' : ''}" data-med-start="${skillId}|${m}">${m} min</button>`).join('')}</div>
      <p class="small dim" style="margin-top:12px">Total this week: ${sum7(skill.medLog)} min. A bell sounds at the end.</p></div>`);
  } else if (tool === 'record'){
    openModal(`${back}<h2>Record yourself</h2><p class="small dim">Record a short practice take, then listen back. The recording stays on this screen and is not saved.</p>
      <button class="primary" style="width:100%" id="rec-toggle" data-rec-toggle="1">Start recording</button><audio id="rec-audio" controls class="hide" style="width:100%;margin-top:12px"></audio>`);
  } else if (tool === 'photos'){
    let list = []; try { list = await photoList(skillId); } catch(e){}
    openModal(`${back}<h2>Progress photos</h2><p class="small dim">Photos are resized and kept on this device only. They are not included in backups.</p>
      <label class="primary" style="display:block;text-align:center;padding:12px;border-radius:8px;background:var(--accent);color:#06121f;font-weight:600">Add photo<input type="file" accept="image/*" data-photo-input="${esc(skillId)}" style="display:none"></label>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px">${list.map(p => `<div style="position:relative"><img src="${p.data}" style="width:100%;aspect-ratio:1;object-fit:cover;border-radius:8px"><div class="small dim" style="font-size:10px">${esc(fmtDate(p.date))}</div><button class="sm danger" style="position:absolute;top:2px;right:2px;padding:0 6px;min-height:24px" data-photo-del="${esc(skillId)}|${p.id}">\u00D7</button></div>`).join('') || '<div class="small dim">No photos yet.</div>'}</div>`);
  } else if (tool === 'recipes'){
    const rs = skill.recipes || [];
    openModal(`${back}<h2>Recipes</h2>${rs.map(r => `<details><summary>${esc(r.title)}</summary><div style="padding:0 14px 14px;white-space:pre-wrap" class="small">${esc(r.notes)}</div><div style="padding:0 14px 14px"><button class="sm danger" data-recipe-del="${esc(skillId)}|${r.id}">Delete</button></div></details>`).join('') || '<div class="small dim" style="margin-bottom:10px">No recipes saved yet.</div>'}
      <div class="card"><div class="field"><label>Title</label><input id="rc-title" maxlength="80"></div><div class="field"><label>Ingredients and steps</label><textarea id="rc-notes" rows="5"></textarea></div><button class="ghost" style="width:100%" data-recipe-add="${esc(skillId)}">Save recipe</button></div>`);
  } else if (tool === 'mistakes'){
    const ms = skill.mistakes || [];
    openModal(`${back}<h2>Mistake log</h2><p class="small dim">Write down each error and why it happened. Reviewing them is one of the fastest ways to improve.</p>
      <div class="card"><div class="field"><textarea id="mk-text" rows="3" placeholder="What went wrong, and why?"></textarea></div><button class="ghost" style="width:100%" data-mistake-add="${esc(skillId)}">Add</button></div>
      ${ms.slice().reverse().map(m => `<div class="logrow"><span>${esc(m.text)} <span class="small dim">${esc(fmtDate(m.d))}</span></span><button class="sm danger" data-mistake-del="${esc(skillId)}|${m.id}">\u00D7</button></div>`).join('')}`);
  } else if (tool === 'weight'){
    openWeightModal(skill);
  } else if (tool === 'routine'){
    const r = (skill.config && skill.config.routine) || (ROUTINES[skill.subtype] || ROUTINES.custom).steps.map(s => s.n);
    openModal(`${back}<h2>Edit routine</h2><p class="small dim">One step per line. These become the tickable steps in your daily quest.</p>
      <textarea id="rt-text" rows="8">${esc(r.join('\n'))}</textarea>
      <button class="primary" style="width:100%;margin-top:10px" data-routine-save="${esc(skillId)}">Save</button>
      <button class="ghost" style="width:100%;margin-top:8px" data-routine-reset="${esc(skillId)}">Reset to default</button>`);
  }
}
function toolClick(el){
  let x;
  if ((x = el.closest('[data-weight-save]'))){ const sk = state.skills.find(s => s.id === x.getAttribute('data-weight-save')); const v = parseFloat(document.getElementById('wt-input').value); if (sk && v > 0){ sk.weightLog = sk.weightLog || {}; sk.weightLog[today()] = Math.round(fromDispW(v) * 100) / 100; save(); openWeightModal(sk); } return true; }
  if ((x = el.closest('[data-tool]'))){ const p = x.getAttribute('data-tool').split('|'); openToolModal(p[0], p[1]); return true; }
  if (el.closest('[data-metro-toggle]')){ toggleMetro(); return true; }
  if ((x = el.closest('[data-bpm]'))){ setBpm(metro.bpm + (+x.getAttribute('data-bpm'))); return true; }
  if (el.closest('[data-tuner-toggle]')){ toggleTuner(); return true; }
  if ((x = el.closest('[data-med-start]'))){ const p = x.getAttribute('data-med-start').split('|'); med.mins = +p[1]; document.querySelectorAll('[data-med-start]').forEach(b => b.classList.toggle('on', b === x)); startMed(p[0], +p[1]); return true; }
  if (el.closest('[data-rec-toggle]')){ toggleRecord(); return true; }
  if ((x = el.closest('[data-photo-del]'))){ const p = x.getAttribute('data-photo-del').split('|'); photoDelete(p[1]).then(() => openToolModal(p[0], 'photos')); return true; }
  if ((x = el.closest('[data-recipe-add]'))){ const sk = state.skills.find(s => s.id === x.getAttribute('data-recipe-add')); const ti = document.getElementById('rc-title').value.trim(); if (sk && ti){ (sk.recipes = sk.recipes || []).push({ id: newId(), title: ti, notes: document.getElementById('rc-notes').value }); persistState(); openToolModal(sk.id, 'recipes'); } return true; }
  if ((x = el.closest('[data-recipe-del]'))){ const p = x.getAttribute('data-recipe-del').split('|'); const sk = state.skills.find(s => s.id === p[0]); if (sk){ sk.recipes = (sk.recipes || []).filter(r => r.id !== p[1]); persistState(); openToolModal(sk.id, 'recipes'); } return true; }
  if ((x = el.closest('[data-mistake-add]'))){ const sk = state.skills.find(s => s.id === x.getAttribute('data-mistake-add')); const tx = document.getElementById('mk-text').value.trim(); if (sk && tx){ (sk.mistakes = sk.mistakes || []).push({ id: newId(), d: today(), text: tx }); persistState(); openToolModal(sk.id, 'mistakes'); } return true; }
  if ((x = el.closest('[data-mistake-del]'))){ const p = x.getAttribute('data-mistake-del').split('|'); const sk = state.skills.find(s => s.id === p[0]); if (sk){ sk.mistakes = (sk.mistakes || []).filter(m => m.id !== p[1]); persistState(); openToolModal(sk.id, 'mistakes'); } return true; }
  if ((x = el.closest('[data-routine-save]'))){ const sk = state.skills.find(s => s.id === x.getAttribute('data-routine-save')); const lines = document.getElementById('rt-text').value.split('\n').map(s => s.trim()).filter(Boolean).slice(0, 12); if (sk){ sk.config = sk.config || {}; sk.config.routine = lines.length ? lines : undefined; persistState(); showToast('Routine saved', 'var(--ok)'); closeModal(); } return true; }
  if ((x = el.closest('[data-routine-reset]'))){ const sk = state.skills.find(s => s.id === x.getAttribute('data-routine-reset')); if (sk && sk.config){ delete sk.config.routine; persistState(); showToast('Routine reset', 'var(--ok)'); closeModal(); } return true; }
  return false;
}
function toolChange(el){
  if (el.hasAttribute('data-metric') && curWorkoutQuest){
    const sk = state.skills.find(s => s.id === curWorkoutQuest.skillId); if (!sk) return true;
    const k = el.getAttribute('data-metric');
    if (k === 'saved'){ sk.saved = Math.max(0, parseFloat(el.value) || 0); }
    else { sk[k] = sk[k] || {}; if (el.value === '') delete sk[k][today()]; else sk[k][today()] = Math.max(0, parseFloat(el.value) || 0); }
    save(); return true;
  }
  if (el.hasAttribute('data-bpm-range')){ setBpm(+el.value); return true; }
  if (el.hasAttribute('data-photo-input')){
    const f = el.files && el.files[0]; const sid = el.getAttribute('data-photo-input');
    if (f) photoAdd(sid, f).then(() => openToolModal(sid, 'photos')).catch(() => showToast('Could not save photo', 'var(--danger)'));
    return true;
  }
  if (el.hasAttribute('data-logf') && curWorkoutQuest){
    const sk = state.skills.find(s => s.id === curWorkoutQuest.skillId); if (!sk) return true;
    const [kind, field] = el.getAttribute('data-logf').split(':'); const v = Math.max(0, parseFloat(el.value) || 0);
    const store = { biz: 'bizLog', lang: 'langLog', read: 'readLog' }[kind];
    if (kind === 'cfg'){ sk.config = sk.config || {}; sk.config[field] = v || undefined; }
    else if (store){ sk[store] = sk[store] || {}; const e = sk[store][today()] = sk[store][today()] || {}; e[field] = v; }
    persistState(); return true;
  }
  return false;
}

/* ═══ VOCAB TRAINER (spaced repetition) ═══ */
const VOCAB_GAPS = [1, 3, 7, 14, 30, 60];
let vocabSession = null;
function dueVocab(skill){ return (skill.vocab || []).filter(c => c.due <= today()); }
function openVocabModal(skillId){
  const skill = state.skills.find(s => s.id === skillId); if (!skill) return;
  const due = dueVocab(skill);
  openModal(`
    <button class="back-btn" onclick="closeModal()">\u2039 Back</button>
    <h2>Vocab \u2014 ${esc(skill.name)}</h2>
    <div class="notice">${(skill.vocab || []).length} words \u00B7 ${due.length} due today</div>
    <button class="primary" style="width:100%;margin-bottom:12px" data-vocab-start="${esc(skillId)}" ${due.length ? '' : 'disabled'}>${due.length ? 'Review ' + due.length + ' due words' : 'Nothing due \u2014 add words below'}</button>
    <div class="card"><div class="field"><label>Word or phrase</label><input id="v-word" maxlength="80"></div>
    <div class="field"><label>Meaning (and example sentence)</label><input id="v-mean" maxlength="160"></div>
    <button class="ghost" style="width:100%" data-vocab-add="${esc(skillId)}">Add word</button></div>
    ${(skill.vocab || []).slice(-8).reverse().map(c => `<div class="logrow"><span>${esc(c.w)} \u2014 <span class="dim">${esc(c.m)}</span></span><span class="small dim">box ${c.box + 1}</span></div>`).join('')}
  `);
}
function vocabAdd(skillId){
  const skill = state.skills.find(s => s.id === skillId); if (!skill) return;
  const w = document.getElementById('v-word').value.trim(), m = document.getElementById('v-mean').value.trim();
  if (!w || !m) return;
  skill.vocab = skill.vocab || [];
  skill.vocab.push({ id: newId(), w, m, box: 0, due: today() });
  persistState();
  openVocabModal(skillId);
}
function vocabStart(skillId){
  const skill = state.skills.find(s => s.id === skillId); if (!skill) return;
  vocabSession = { skillId, queue: dueVocab(skill).map(c => c.id), shown: false, count: 0 };
  renderVocabCard();
}
function renderVocabCard(){
  const sess = vocabSession; if (!sess) return;
  const skill = state.skills.find(s => s.id === sess.skillId); if (!skill) return;
  if (!sess.queue.length){ vocabFinish(skill); return; }
  const card = skill.vocab.find(c => c.id === sess.queue[0]);
  if (!card){ sess.queue.shift(); renderVocabCard(); return; }
  openModal(`
    <button class="back-btn" onclick="vocabSession=null;openVocabModal('${esc(skill.id)}')">\u2039 Stop</button>
    <div class="small dim" style="text-align:center">${sess.queue.length} left</div>
    <div class="card" style="text-align:center;padding:32px 16px;margin-top:12px"><div style="font-size:24px;font-weight:600">${esc(card.w)}</div>
    ${sess.shown ? `<div style="margin-top:16px;font-size:16px;color:var(--accent)">${esc(card.m)}</div>` : ''}</div>
    ${sess.shown ? `<div class="row" style="gap:8px"><button class="ghost" style="flex:1" data-vocab-miss="1">Missed</button><button class="primary" style="flex:1" data-vocab-know="1">Knew it</button></div>` : `<button class="primary" style="width:100%" data-vocab-show="1">Show answer</button>`}
  `);
}
function vocabAnswer(knew){
  const sess = vocabSession; if (!sess) return;
  const skill = state.skills.find(s => s.id === sess.skillId); if (!skill) return;
  const id = sess.queue.shift();
  const card = skill.vocab.find(c => c.id === id);
  if (card){
    if (knew){ card.box = Math.min(card.box + 1, VOCAB_GAPS.length - 1); card.due = addDaysStr(today(), VOCAB_GAPS[card.box]); sess.count++; }
    else { card.box = 0; sess.queue.push(id); }
  }
  sess.shown = false;
  persistState();
  renderVocabCard();
}
function vocabFinish(skill){
  const n = vocabSession ? vocabSession.count : 0;
  vocabSession = null;
  if (n > 0 && skill.vocabXpDate !== today()){
    skill.vocabXpDate = today();
    const old = rankOf(skill.level);
    addXP(3, `${skill.name}: Vocab review (${n} words)`, skill.id, { finished: true });
    addSkillXP(skill, 3);
    if (rankOf(skill.level) !== old) addXP(0, `${skill.name} \u2014 Rank ${rankOf(skill.level)}`, skill.id, { skipStreak: true });
  }
  save();
  openModal(`<h2>Review complete</h2><p>${n} word${n === 1 ? '' : 's'} reviewed. Missed words will come back sooner.</p><button class="primary" style="width:100%" onclick="closeModal()">Done</button>`);
}

/* ═══ BOOK TRACKER ═══ */
function openBooksModal(skillId){
  const skill = state.skills.find(s => s.id === skillId); if (!skill) return;
  skill.books = skill.books || [];
  const cur = skill.books.filter(b => !b.done), fin = skill.books.filter(b => b.done);
  openModal(`
    <button class="back-btn" onclick="closeModal()">\u2039 Back</button>
    <h2>Books \u2014 ${esc(skill.name)}</h2>
    <div class="notice">${fin.length} finished \u00B7 ${cur.length} in progress</div>
    ${cur.map(b => { const pct = b.pages > 0 ? Math.min(100, Math.round(b.page / b.pages * 100)) : 0; return `<div class="card">
      <b>${esc(b.title)}</b><div class="bar"><i style="width:${pct}%"></i></div>
      <div class="row" style="gap:8px;margin-top:8px"><span class="small dim">Page</span><input type="number" inputmode="numeric" min="0" style="width:90px" value="${b.page}" data-bookpage="${esc(skillId)}|${b.id}"><span class="small dim">of ${b.pages}</span>
      <button class="sm primary" style="margin-left:auto" data-bookfin="${esc(skillId)}|${b.id}">Finished</button></div></div>`; }).join('')}
    <div class="card"><div class="field"><label>Book title</label><input id="b-title" maxlength="100"></div>
    <div class="field"><label>Total pages</label><input id="b-pages" type="number" inputmode="numeric" min="1"></div>
    <button class="ghost" style="width:100%" data-bookadd="${esc(skillId)}">Add book</button></div>
    ${fin.length ? `<h2>Finished</h2>${fin.slice(-10).reverse().map(b => `<div class="logrow"><span>${esc(b.title)}</span><span class="small dim">${esc(b.finished || '')}</span></div>`).join('')}` : ''}
  `);
}
function bookAdd(skillId){
  const skill = state.skills.find(s => s.id === skillId); if (!skill) return;
  const title = document.getElementById('b-title').value.trim(), pages = parseInt(document.getElementById('b-pages').value, 10) || 0;
  if (!title) return;
  skill.books.push({ id: newId(), title, pages, page: 0, done: false });
  persistState(); openBooksModal(skillId);
}
function bookFinish(skillId, bookId){
  const skill = state.skills.find(s => s.id === skillId); if (!skill) return;
  const b = skill.books.find(x => x.id === bookId); if (!b || b.done) return;
  b.done = true; b.page = b.pages; b.finished = today();
  const old = rankOf(skill.level);
  addXP(20, `${skill.name}: Finished \u201C${b.title}\u201D`, skill.id, { finished: true });
  addSkillXP(skill, 20);
  if (rankOf(skill.level) !== old) addXP(0, `${skill.name} \u2014 Rank ${rankOf(skill.level)}`, skill.id, { skipStreak: true });
  save(); openBooksModal(skillId);
}

/* ═══ REST DAYS FOR ANY SKILL ═══ */
function openSimpleRestModal(skill, quest){
  curWorkoutQuest = quest;
  const done = state.quests[today()] && state.quests[today()][quest.id];
  openModal(`
    <button class="back-btn" onclick="closeModal()">\u2039 Back</button>
    <h2>Rest day</h2>
    <div class="notice">${esc(skill.name)}</div>
    <p class="small dim">Skills settle in while you rest. Sleep helps memory and motor learning, and a planned day off protects you from burnout. A rest day does not break your streak.</p>
    <div class="card" style="padding:12px"><div class="small" style="line-height:1.65">
      \u2022 Keep the skill light: a short video, a page of notes, or just thinking about it.<br>
      \u2022 Get enough sleep tonight.<br>
      \u2022 Note one thing you want to try on your next session.
    </div></div>
    <button class="primary" style="width:100%;margin-top:8px" id="finish-workout">${done ? 'Rest day already ticked \u2713' : 'Done \u2014 I rested'}</button>
  `);
}

/* ═══ COMMITMENT ═══ */
function commitmentActive(){
  if (!state.committedUntil || state.committedUntil < today()) return false;
  if (state.commitmentUnlockedDate){
    const d = daysSinceDate(state.commitmentUnlockedDate);
    if (d !== null && d >= 1) return false;
  }
  return true;
}
function isLocked(){ return commitmentActive() && !state.commitmentUnlockedDate; }
function commitUnlockedGrace(){
  if (!state.committedUntil || state.committedUntil < today() || !state.commitmentUnlockedDate) return false;
  const d = daysSinceDate(state.commitmentUnlockedDate);
  return d !== null && d < 1;
}
function commitRemainingDays(){
  if (!state.committedUntil) return 0;
  const d = daysSinceDate(state.committedUntil);
  return d === null ? 0 : Math.max(0, -d);
}
function doCommit(){
  if (commitmentActive() && state.commitmentUnlockedDate) state.commitmentUnlockedDate = '';
  else { state.committedUntil = dateOffset(COMMIT_DAYS); state.commitmentUnlockedDate = ''; }
  save();
}

/* ═══ WEEKLY REVIEW HELPERS ═══ */
function hasActivityOnDate(key){
  if ((state.log || []).some(e => e.date === key && e.xp > 0)) return true;
  if (Object.keys(state.quests[key] || {}).length > 0) return true;
  if ((state.focusSessions || []).some(s => s.date === key && s.mode === 'focus')) return true;
  if ((state.habits || []).some(h => h.checks && h.checks[key])) return true;
  if ((state.reflections || []).some(r => r.date === key)) return true;
  return false;
}
function daysSinceSkillActivity(skillId){
  let lastDate = null;
  (state.log || []).forEach(e => { if (e.skillId === skillId && e.date && e.xp > 0){ if (!lastDate || e.date > lastDate) lastDate = e.date; }});
  (state.focusSessions || []).forEach(s => { if (s.skillId === skillId && s.date){ if (!lastDate || s.date > lastDate) lastDate = s.date; }});
  (state.habits || []).forEach(h => { if (h.linkedSkillId === skillId && h.checks){
    Object.keys(h.checks).forEach(d => { if (h.checks[d]){ if (!lastDate || d > lastDate) lastDate = d; }});
  }});
  if (!lastDate) return null;
  return daysSinceDate(lastDate);
}
function weekStartDate(){
  const d = new Date();
  const dow = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - dow);
  return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
}
function computeWeeklyReview(){
  let activeDays = 0, totalXP = 0, totalFocusMins = 0;
  let questsCompleted = 0, habitsChecked = 0, reflectionsCount = 0;
  const skillsTouched = {};
  const skillById = {};
  state.skills.forEach(s => skillById[s.id] = s);
  for (let i = 6; i >= 0; i--){
    const key = dateOffset(-i);
    if (hasActivityOnDate(key)) activeDays++;
    const logForDay = state.log.filter(e => e.date === key && e.xp > 0);
    totalXP += logForDay.reduce((a,e) => a + e.xp, 0);
    logForDay.forEach(e => {
      if (e.skillId && e.xp > 0){
        if (!skillsTouched[e.skillId]) skillsTouched[e.skillId] = { count: 0, xp: 0 };
        skillsTouched[e.skillId].count++;
        skillsTouched[e.skillId].xp += e.xp;
      }
    });
    state.focusSessions.filter(s => s.date === key && s.mode === 'focus').forEach(s => { totalFocusMins += s.minutes; });
    questsCompleted += Object.keys(state.quests[key] || {}).length;
    habitsChecked += state.habits.filter(h => h.checks && h.checks[key]).length;
    reflectionsCount += state.reflections.filter(r => r.date === key).length;
  }
  const silentSkills = activeSkills()
    .map(s => ({ skill: s, daysSince: daysSinceSkillActivity(s.id) }))
    .filter(x => x.daysSince === null || x.daysSince > 7);
  const staleStats = ['STR','AGI','VIT','INT','PER']
    .map(k => ({ key: k, days: daysSinceDate(state.statDates[k]) }))
    .filter(x => x.days === null || x.days > 30);
  return { activeDays, totalXP, totalFocusMins, questsCompleted, habitsChecked, reflectionsCount, skillsTouched, skillById, silentSkills, staleStats };
}
function sparkline(values){
  if (!values || values.length < 2) return '';
  const height = 40, width = 300;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = Math.max(1, max - min);
  const step = width / (values.length - 1);
  const points = values.map((v, i) => {
    const x = i * step;
    const y = height - ((v - min) / range) * (height - 8) - 4;
    return `${x},${y}`;
  }).join(' ');
  const lastX = (values.length-1) * step;
  const lastY = height - ((values[values.length-1] - min) / range) * (height - 8) - 4;
  return `<svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid meet" style="display:block;width:100%;height:${height}px">
    <polyline points="${points}" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="${lastX}" cy="${lastY}" r="3" fill="var(--accent)"/>
  </svg>`;
}
function viewWeeklyReview(){
  const r = computeWeeklyReview();
  const weekKey = weekStartDate();
  const savedNote = (state.weeklyReviewNotes || {})[weekKey] || '';
  const startLabel = fmtDate(dateOffset(-6));
  const endLabel = fmtDate(today());
  const skillsList = Object.keys(r.skillsTouched).map(id => ({
    skill: r.skillById[id], ...r.skillsTouched[id]
  })).filter(x => x.skill).sort((a,b) => b.xp - a.xp);
  const skillsHtml = skillsList.length ? skillsList.map(x => `
    <div class="row between" style="padding:6px 0;border-bottom:1px solid var(--line)">
      <span>${esc(x.skill.name)}</span>
      <span class="small mono dim">${x.count} × · <span style="color:var(--accent)">+${x.xp} XP</span></span>
    </div>
  `).join('') : '<div class="small dim" style="padding:6px 0">No skills trained yet this week.</div>';
  const silentHtml = r.silentSkills.length ? r.silentSkills.map(x => `
    <div class="row between" style="padding:6px 0;border-bottom:1px solid var(--line)">
      <span>${esc(x.skill.name)}</span>
      <span class="small dim">${x.daysSince === null ? 'never touched' : `${x.daysSince}d ago`}</span>
    </div>
  `).join('') : '<div class="small dim" style="padding:6px 0">Every active skill was trained.</div>';
  const staleHtml = r.staleStats.length ? r.staleStats.map(x => `
    <div class="row between" style="padding:6px 0;border-bottom:1px solid var(--line);cursor:pointer" onclick="openStatTestModal('${x.key}')">
      <span>${x.key}</span>
      <span class="small dim">${x.days === null ? 'never tested' : `${x.days}d ago`} · <span style="color:var(--accent)">retest →</span></span>
    </div>
  `).join('') : '<div class="small dim" style="padding:6px 0">All stats tested within 30 days.</div>';
  return `
    <h1>Weekly Review</h1>
    <p class="small dim" style="margin-top:8px">${startLabel} – ${endLabel}</p>
    <div class="card" style="margin-top:12px">
      <div class="row between">
        <div><div class="small dim" style="letter-spacing:.15em">ACTIVE DAYS</div><div class="big">${r.activeDays}<span style="font-size:18px;color:var(--dim)">/7</span></div></div>
        <div style="text-align:right"><div class="small dim" style="letter-spacing:.15em">XP EARNED</div><div class="big" style="color:var(--accent)">${r.totalXP}</div></div>
      </div>
      <div class="row between" style="margin-top:12px;border-top:1px solid var(--line);padding-top:10px">
        <div class="small"><span class="dim">Quests</span> <b class="mono">${r.questsCompleted}</b></div>
        <div class="small"><span class="dim">Habits</span> <b class="mono">${r.habitsChecked}</b></div>
        <div class="small"><span class="dim">Focus</span> <b class="mono">${r.totalFocusMins}m</b></div>
        <div class="small"><span class="dim">Reflections</span> <b class="mono">${r.reflectionsCount}</b></div>
      </div>
    </div>
    <h2>Skills this week</h2>
    <div class="card">${skillsHtml}</div>
    <h2>Silent skills</h2>
    <div class="card">${silentHtml}</div>
    <h2>Stale stats</h2>
    <div class="card">${staleHtml}</div>
    <h2>Weekly reflection</h2>
    <div class="card">
      <textarea id="weekly-review-note" rows="4" placeholder="What worked this week? What to adjust next week?">${esc(savedNote)}</textarea>
      <button class="primary" style="width:100%;margin-top:10px" id="save-weekly-review">Save note</button>
    </div>
  `;
}
function computeNudges(){
  const nudges = [];
  activeSkills().forEach(s => {
    const nextRank = RANK_LEVELS.find(r => r.level > s.level);
    if (!nextRank) return;
    const gap = nextRank.level - s.level;
    const remaining = Math.max(0, (s.ladder || []).length - (s.ladderDone || []).length);
    if (gap <= 3 && remaining > 0 && remaining <= 3){
      nudges.push({ priority: remaining, text: `${remaining} milestone${remaining===1?'':'s'} to Rank ${nextRank.rank} in ${s.name}`, icon: '🎯', action: `skill:${s.id}` });
    }
  });
  state.habits.filter(h => !h.archived && !h.formedAt).forEach(h => {
    const total = habitTotal(h);
    const remaining = HABIT_TARGET - total;
    if (remaining > 0 && remaining <= 5){
      nudges.push({ priority: remaining, text: `${remaining} day${remaining===1?'':'s'} to form "${h.name}"`, icon: '🌱', action: 'habits' });
    }
  });
  const nextTitle = STREAK_TITLES.find(t => t.days > state.streak);
  if (nextTitle){
    const remaining = nextTitle.days - state.streak;
    if (remaining <= 7){
      nudges.push({ priority: remaining, text: `${remaining} day${remaining===1?'':'s'} to "${nextTitle.title}" title`, icon: '🔥', action: 'quests' });
    }
  }
  const prog = xpProgress(state.totalXP);
  if (!prog.isMax){
    const remaining = prog.xpForNext - prog.xpIntoLevel;
    if (remaining <= 50){
      nudges.push({ priority: remaining / 5, text: `${remaining} XP to Level ${prog.level + 1}`, icon: '⚡', action: 'quests' });
    }
  }
  nudges.sort((a, b) => a.priority - b.priority);
  return nudges.slice(0, 3);
}

/* ═══ UI UTIL ═══ */
function openModal(html){ document.getElementById('modal').innerHTML = `<div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal" role="dialog" aria-modal="true" tabindex="-1">${html}</div></div>`; const m = document.querySelector('#modal .modal'); if (m){ try { m.focus({ preventScroll: true }); } catch(e){} } }
function closeModal(){ document.getElementById('modal').innerHTML = ''; }
function showToast(msg, color){
  document.querySelectorAll('.levelup-toast').forEach(e => e.remove());
  const el = document.createElement('div');
  el.className = 'levelup-toast';
  el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite');
  if (color) el.style.color = color;
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}


function openTitleModal(title){
  const info = lookupTitle(title);
  const date = (state.titleDates || {})[title];
  openModal(`
    <button class="back-btn" onclick="closeModal()">‹ Back</button>
    <div style="text-align:center;padding:16px 0 24px">
      <div class="small dim" style="letter-spacing:.35em;text-transform:uppercase;font-size:10px;margin-bottom:12px">— Title —</div>
      <h2 style="font-size:26px;color:var(--gold);margin:0 0 20px;letter-spacing:.12em;font-weight:700">${esc(title)}</h2>
      <div style="font-size:15px;line-height:1.6;color:var(--txt);padding:0 12px;font-style:italic">"${esc(info.desc)}"</div>
    </div>
    <div class="card" style="background:var(--gold-bg);border-color:var(--gold-border);text-align:center">
      <div class="small dim" style="letter-spacing:.2em;text-transform:uppercase;margin-bottom:8px">How earned</div>
      <div style="font-size:13px;color:var(--txt)">${esc(info.earned)}</div>
      ${date ? `<div class="small dim" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--gold-border)">Unlocked ${fmtDate(date)}</div>` : ''}
    </div>
    <button class="primary" style="width:100%" onclick="closeModal()">Close</button>
  `);
}
function activityCountForDate(key){
  const q = state.quests[key] || {};
  const logForDate = state.log.filter(e => e.date === key && e.xp > 0);
  return Math.max(q._n !== undefined ? q._n : Object.keys(q).length, logForDate.length);
}

/* ═══ NAV ═══ */
let tab = 'status', moreView = 'menu', statusSub = null;
let logSearchQuery = '';
let logSearchRange = 'all';
function render(){
  if (!state.onboarded){ renderOnboarding(); return; }
  document.getElementById('nav').classList.remove('hide');
  document.querySelectorAll('#nav button').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  const app = document.getElementById('app');
  if (tab === 'status'){
    if (statusSub === 'skills') app.innerHTML = viewStatusWrap(viewSkillsSub());
    else if (statusSub === 'stats') app.innerHTML = viewStatusWrap(viewStatsSub());
    else if (statusSub === 'log') app.innerHTML = viewStatusWrap(viewLogSub());
    else if (statusSub === 'review') app.innerHTML = viewStatusWrap(viewWeeklyReview());
    else if (statusSub === 'progress') app.innerHTML = viewStatusWrap(viewProgress());
    else app.innerHTML = viewStatus();
  }
  if (tab === 'quests') app.innerHTML = viewQuests();
  if (tab === 'focus') app.innerHTML = viewFocus();
  if (tab === 'habits') app.innerHTML = viewHabits();
  if (tab === 'reflect') app.innerHTML = viewReflect();
  if (tab === 'more') app.innerHTML = viewMore();
  bind();
  a11yPass();
  updateMiniTimer();
  updateTimerDisplay();
}
function viewStatusWrap(inner){
  return `<button class="back-btn" onclick="statusSub=null;render()">‹ Back to Status</button>${inner}`;
}
function navTo(t){ tab = t; moreView = 'menu'; statusSub = null; render(); window.scrollTo(0, 0); }


/* ═══ VIEW: STATUS ═══ */
function viewStatus(){
  const prog = xpProgress(state.totalXP || 0);
  const lvl = prog.level;
  const week = [];
  for (let i = 6; i >= 0; i--){
    const key = dateOffset(-i);
    week.push({ key, day: dayShort(new Date(key+'T00:00:00').getDay()).slice(0,1), count: activityCountForDate(key) });
  }
  const weekHtml = week.map(d => `<div class="week-cell"><div class="week-day">${d.day}</div><div class="week-box ${d.count>0?'filled':''}">${d.count>0?d.count:''}</div></div>`).join('');
  const todaysQuests = questsForToday();
  const questsDone = todaysQuests.filter(q => state.quests[today()] && state.quests[today()][q.id]).length;
  const habitsTotal = state.habits.filter(h => !h.archived).length;
  const habitsDone = state.habits.filter(h => !h.archived && h.checks[today()]).length;
  const focusMins = state.focusSessions.filter(s => s.date === today()).reduce((a,b) => a+b.minutes, 0);
  const reflected = !!todaysReflection();
  const basics = state.dailyBasics[today()] || {};
  const skillList = activeSkills().slice(0, 5).map(s => {
    const idx = currentMilestoneIdx(s);
    const m = (idx >= 0 && s.ladder) ? s.ladder[idx] : '';
    const t = titleForSkill(s);
    return `<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--line);gap:8px">
      <div style="min-width:0;flex:1"><div style="font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(s.name)} ${t?`<span class="skill-title">${esc(t)}</span>`:''}</div>
      ${m?`<div class="small dim" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">→ ${esc(m)}</div>`:''}</div>
      <span class="small mono dim" style="white-space:nowrap;margin-left:8px">${rankOf(s.level)} · Lv ${s.level}</span>
    </div>`;
  }).join('') || '<div class="dim small" style="padding:8px 0">No skills are active yet. Add one to begin.</div>';
  const titlesHtml = state.titles.length
    ? state.titles.map(t => `<span class="skill-title clickable" data-title="${esc(t)}" style="margin:2px">${esc(t)}</span>`).join('')
    : '<span class="dim small">No titles yet. They are earned by showing up.</span>';
  const pausedBanner = state.paused ? `<div class="notice warn"><b>Paused.</b> Streak frozen. Unpause in Settings.</div>` : '';
  const staleStats = ['STR','AGI','VIT','INT','PER'].filter(k => {
    const d = daysSinceDate(state.statDates[k]);
    return d === null || d > 30;
  });
  const statNudge = staleStats.length ? `<div class="notice warn" style="cursor:pointer" onclick="openStatTestModal('${staleStats[0]}')">
    <div class="row between">
      <span>📊 <b>${staleStats.join(', ')}</b> untested for 30+ days</span>
      <span style="color:var(--accent);font-weight:600">Retest →</span>
    </div>
  </div>` : '';
  const nudges = computeNudges();
  const nudgeHtml = nudges.length ? `<h2>Next up</h2>
    <div class="card" style="padding:4px 14px">
      ${nudges.map(n => `<div class="nudge-row" data-nudge-action="${esc(n.action)}">
        <span>${n.icon}</span>
        <span style="flex:1">${esc(n.text)}</span>
        <span class="arr">→</span>
      </div>`).join('')}
    </div>` : '';
  const streakMisses = state.streakMisses || 0;
  const streakTitle = `Streak · ${state.streak} day${state.streak===1?'':'s'}${streakMisses > 0 ? ' · ' + streakMisses + ' protected' : ''}`;
  return `
    <h1>${esc(state.name || 'The System')}</h1>
    ${pausedBanner}
    ${backupBanner()}
    <div class="card" style="margin-top:12px">
      <div class="row between">
        <div><div class="small dim" style="letter-spacing:.15em">LEVEL</div><div class="big">${lvl}</div></div>
        <div style="text-align:right"><div class="small dim" style="letter-spacing:.15em">RANK</div><div class="big" style="color:var(--gold)">${rankOf(lvl)}</div></div>
      </div>
      <div class="bar"><i style="width:${prog.pct}%"></i></div>
      <div class="row between small dim mono" style="margin-top:6px">
        <span>${prog.xpIntoLevel} / ${prog.xpForNext} XP</span>
        <span>${prog.isMax ? 'MAX LEVEL' : (prog.xpForNext - prog.xpIntoLevel) + ' to Lv ' + (lvl + 1)}</span>
      </div>
      ${window.rankLine ? rankLine() : ''}
    </div>
    <div class="pill-row">
      <div class="pill-btn" id="pill-skills">${window.icon ? icon('skills') : ''}Skills</div>
      <div class="pill-btn" id="pill-stats">${window.icon ? icon('stats') : ''}Stats</div>
      <div class="pill-btn" id="pill-log">${window.icon ? icon('log') : ''}Log</div>
      <div class="pill-btn" id="pill-review">${window.icon ? icon('review') : ''}Week</div>
      <div class="pill-btn" id="pill-progress">${window.icon ? icon('progress') : ''}Progress</div>
    </div>
    <h2>Today</h2>
    <div class="card">
      <div class="row between" style="padding:6px 0;border-bottom:1px solid var(--line)"><span>Quests</span><b class="mono">${questsDone}/${todaysQuests.length}</b></div>
      <div class="row between" style="padding:6px 0;border-bottom:1px solid var(--line)"><span>Habits</span><b class="mono">${habitsDone}/${habitsTotal}</b></div>
      <div class="row between" style="padding:6px 0;border-bottom:1px solid var(--line)"><span>Focus</span><b class="mono">${focusMins} min</b></div>
      <div class="row between" style="padding:6px 0"><span>Reflection</span><b class="mono" style="color:${reflected?'var(--ok)':'var(--dim)'}">${reflected?'\u2713 done':'not yet'}</b></div>
    </div>
    <div class="row" style="gap:8px;margin-bottom:12px">
      <button class="primary" style="flex:1" id="quick-focus">${focusTimer.running?'Return to focus':'Start focus'}</button>
      <button style="flex:1" id="quick-reflect">Reflect</button>
    </div>
    <div class="row" style="gap:8px;margin-bottom:12px">
      <button style="flex:1" id="quick-quests">View quests</button>
      <button style="flex:1" id="quick-habits">View habits</button>
    </div>
    <h2>Daily basics</h2>
    <div class="card">
      <div class="basics">
        <label class="${basics.slept?'checked':''}"><input type="checkbox" data-basic="slept" ${basics.slept?'checked':''}><span>Sleep 7h</span></label>
        <label class="${basics.water?'checked':''}"><input type="checkbox" data-basic="water" ${basics.water?'checked':''}><span>2L water</span></label>
        <label class="${basics.meals?'checked':''}"><input type="checkbox" data-basic="meals" ${basics.meals?'checked':''}><span>3 meals</span></label>
      </div>
    </div>
    <details class="more"><summary>More: streak, goals, skills and titles</summary>
    <h2>${streakTitle}</h2>
    <div class="card">
      <div class="week-strip">${weekHtml}</div>
      <div class="small dim" style="margin-top:12px">Any activity keeps the streak. 1 miss per 7 days is protected automatically.</div>
    </div>
    ${statNudge}
    ${nudgeHtml}
    ${challengeCard()}
    <h2>Active skills</h2>
    <div class="card">${skillList}</div>
    <h2>Titles</h2>
    <div class="card">${titlesHtml}</div>
    </details>
  `;
}

/* ═══ VIEW: QUESTS ═══ */
function viewQuests(){
  const qs = questsForToday();
  const grouped = {};
  qs.forEach(q => { (grouped[q.skillId] = grouped[q.skillId] || []).push(q); });
  const skillById = {}; state.skills.forEach(s => skillById[s.id] = s);
  let body = '';
  Object.keys(grouped).sort((a, b) => ((skillById[a] && skillMode(skillById[a]) === 'maintain') ? 1 : 0) - ((skillById[b] && skillMode(skillById[b]) === 'maintain') ? 1 : 0)).forEach(sid => {
    const skill = skillById[sid]; if (!skill) return;
    body += `<h2>${esc(skill.name)}${skillMode(skill) === 'maintain' ? ' \u00B7 maintain' : ''}</h2><div class="card">`;
    grouped[sid].forEach(q => {
      const done = state.quests[today()] && state.quests[today()][q.id];
      const info = { id:q.id, skillId:q.skillId, kind:q.kind, text:q.text, xp:q.xp };
      QUEST_REG[q.id] = info;
      body += `<div class="quest">
        <div class="chk ${done?'done':''}" data-quest-chk="${esc(q.id)}">${done?'\u2713':''}</div>
        <div class="quest-info" style="flex:1;min-width:0" data-quest-open="${esc(q.id)}" title="Tap for details">
          <div style="font-size:14px;display:flex;align-items:center;gap:8px">
            <span style="flex:1;min-width:0">${esc(q.text)}</span>
            <span style="color:var(--dim);font-size:16px;flex:0 0 auto">›</span>
          </div>
          <div class="small dim" style="margin-top:2px">Tap for details</div>
        </div>
        <span class="xp">+${q.xp}</span>
      </div>`;
    });
    body += `</div>`;
  });
  if (!body) body = `<div class="notice">No quests today — either a rest day, or you haven't added a skill yet. Rest days are intentional. Set your workout days in the skill detail if you want to train more.</div>`;
  const hasAttempt = qs.some(q => q.kind === 'attempt');
  const r = state.records || {};
  const bests = [];
  if (r.pushups) bests.push(`${r.pushups} pushups`);
  if (r.pullups) bests.push(`${r.pullups} pullups`);
  if (r.dips) bests.push(`${r.dips} dips`);
  if (r.squats) bests.push(`${r.squats} squats`);
  if (r.plank) bests.push(`${r.plank}s plank`);
  const prBanner = hasAttempt && bests.length ? `<div class="notice gold">
    <b>🏆 Attempt day</b> — beat your previous best
    <div class="small" style="margin-top:6px">${bests.join(' · ')}</div>
  </div>` : '';
  return `<h1>Quests</h1><p class="small dim" style="margin-top:8px">Small, specific actions. First-time ticks pay double. Untick to fully reverse the reward. Tap any quest for details.</p>${prBanner}${body}`;
}

/* ═══ VIEW: FOCUS ═══ */
function viewFocus(){
  const s = state.focusSettings, mode = focusTimer.mode, rem = focusTimer.remaining;
  const pct = focusTimer.duration > 0 ? rem / focusTimer.duration : 0;
  const C = 2 * Math.PI * 108;
  const offset = C * (1 - pct);
  const todaySessions = focusSessionsToday();
  const todayMins = todaySessions.reduce((a,b) => a+b.minutes, 0);
  const totalMins = state.focusSessions.reduce((a,b) => a+b.minutes, 0);
  const days = [];
  for (let i = 6; i >= 0; i--){
    const key = dateOffset(-i);
    const mins = state.focusSessions.filter(s => s.date === key).reduce((a,b) => a+b.minutes, 0);
    days.push({ key, day: dayShort(new Date(key+'T00:00:00').getDay()), mins });
  }
  const maxMins = Math.max(1, ...days.map(d => d.mins));
  const chart = days.map(d => `<div class="col ${d.mins>0?'filled':''}" style="height:${Math.max(3, (d.mins/maxMins)*60)}px"><span class="lbl">${d.day.slice(0,1)}</span></div>`).join('');
  const logHtml = todaySessions.length ? todaySessions.map(s => `<div class="session-row"><span class="dim">${s.time}</span><span>${s.minutes} min</span></div>`).join('') : '<div class="dim small" style="padding:8px 0">No sessions yet today.</div>';
  const running = focusTimer.running;
  return `
    <h1>Focus</h1>
    <p class="small dim" style="margin-top:8px">One task, no phone. ~0.7 XP per minute.</p>
    <div class="timer-hero" style="margin-top:16px">
      <div class="mode-tabs">
        <button class="${mode==='focus'?'active':''}" data-fmode="focus" ${running?'disabled':''}>Focus</button>
        <button class="${mode==='short'?'active':''}" data-fmode="short" ${running?'disabled':''}>Short</button>
        <button class="${mode==='long'?'active':''}" data-fmode="long" ${running?'disabled':''}>Long</button>
      </div>
      <div class="timer-ring ${mode==='short'?'break':mode==='long'?'long':''}">
        <svg viewBox="0 0 240 240">
          <circle class="ring-bg" cx="120" cy="120" r="108"></circle>
          <circle class="ring-fg" id="ring-fg" cx="120" cy="120" r="108" stroke-dasharray="${C}" stroke-dashoffset="${offset}"></circle>
        </svg>
        <div class="timer-center">
          <div class="timer-time" id="timer-time">${fmtTime(rem)}</div>
          <div class="timer-label">${mode==='focus'?'Focus':mode==='short'?'Short break':'Long break'}</div>
        </div>
      </div>
      <div class="timer-actions">
        ${running ? `<button id="timer-pause" class="ghost">Pause</button>` : `<button id="timer-start" class="primary">${focusTimer.startedAt?'Resume':'Start'}</button>`}
        <button id="timer-reset" class="ghost">Reset</button>
      </div>
    </div>
    <h2>Today &middot; ${todayMins} min</h2>
    <div class="card">${logHtml}</div>
    <h2>Last 7 days</h2>
    <div class="card"><div class="bar-chart">${chart}</div><div style="height:20px"></div></div>
    <h2>All time</h2>
    <div class="card">
      <div class="row between" style="padding:6px 0;border-bottom:1px solid var(--line)"><span>Total sessions</span><b class="mono">${state.focusSessions.length}</b></div>
      <div class="row between" style="padding:6px 0"><span>Total focus</span><b class="mono">${Math.floor(totalMins/60)}h ${totalMins%60}m</b></div>
    </div>
    <h2>Settings</h2>
    <div class="card">
      <div class="field"><label>Focus length (min)</label><input type="number" id="fs-focus" min="5" max="90" value="${s.focus}"></div>
      <div class="field"><label>Short break (min)</label><input type="number" id="fs-short" min="1" max="30" value="${s.short}"></div>
      <div class="field"><label>Long break (min)</label><input type="number" id="fs-long" min="5" max="60" value="${s.long}"></div>
      <label style="display:flex;align-items:center;gap:8px;margin-top:8px"><input type="checkbox" id="fs-sound" ${s.soundOn?'checked':''}> Sound on end</label>
    </div>
  `;
}

/* ═══ VIEW: HABITS ═══ */
function viewHabits(){
  const active = state.habits.filter(h => !h.archived);
  const formed = state.habits.filter(h => h.archived || h.formedAt);
  const renderHabit = h => {
    const streak = habitStreak(h), best = habitBest(h), total = habitTotal(h);
    const isFormed = !!h.formedAt;
    const pct = Math.min(100, (total / HABIT_TARGET) * 100);
    const checkedToday = !!h.checks[today()];
    const week = [];
    for (let i = 6; i >= 0; i--){
      const key = dateOffset(-i);
      week.push({ key, day: dayShort(new Date(key+'T00:00:00').getDay()).slice(0,1), done: !!h.checks[key], isToday: key===today() });
    }
    const weekHtml = week.map(d => `<div class="habit-day ${d.done?'done':''} ${d.isToday?'today':''}">${d.day}</div>`).join('');
    const linked = h.linkedSkillId ? state.skills.find(s => s.id === h.linkedSkillId) : null;
    return `
      <div class="habit-card ${isFormed?'formed':''}">
        <div class="habit-head">
          <div class="row" style="flex:1;min-width:0">
            <div class="habit-icon">${h.icon || '\u2728'}</div>
            <div style="min-width:0">
              <div class="habit-name">${esc(h.name)}</div>
              ${h.cue ? `<div class="small dim">${esc(h.cue)}</div>` : ''}
              ${(h.freq && h.freq < 7) ? `<div class="small dim">This week: ${weekDates().filter(d => h.checks && h.checks[d]).length} / ${h.freq}</div>` : ''}
              ${linked?`<div class="small dim">Linked: ${esc(linked.name)}</div>`:''}
            </div>
          </div>
          ${isFormed?`<span class="skill-title">\u2605 Formed</span>`:''}
        </div>
        <div class="small mono dim">${total} / ${HABIT_TARGET} days</div>
        <div class="habit-progress ${isFormed?'formed':''}"><i style="width:${pct}%"></i></div>
        <div class="habit-week">${weekHtml}</div>
        <div class="habit-stats"><span>Streak <b>${streak}</b></span><span>Best <b>${best}</b></span><span>Total <b>${total}</b></span></div>
        ${window.planFor ? planFor(h) : ''}
        <div class="habit-actions">
          <button class="habit-check-btn ${checkedToday?'done primary':''}" data-habit-check="${h.id}">${checkedToday?'\u2713 Done today':'Check in'}</button>
          <button class="sm ghost danger" data-habit-archive="${h.id}">Archive</button>
        </div>
      </div>`;
  };
  const activeHtml = active.length ? active.map(renderHabit).join('') : `
    <div class="notice">No habits yet. Pick a starter below — 5 minutes, doable even on your worst day.</div>
    <div class="card">
      ${HABIT_LIBRARY.slice(0, 8).map((s, i) => `<div class="tier-row" data-habit-add-lib="${i}"><div class="habit-icon" style="width:28px;height:28px;font-size:14px">${s.icon}</div><div class="tier-desc">${esc(s.name)}</div></div>`).join('')}
    </div>`;
  return `
    <h1>Habits</h1>
    <p class="small dim" style="margin-top:8px">66 days to automaticity. Miss a day = streak resets, but total progress is kept.</p>
    <button class="primary" style="width:100%;margin-bottom:12px" id="add-habit-btn">+ New habit</button>
    ${activeHtml}
    ${formed.length ? `<h2>Formed &amp; archived</h2><div class="card">${formed.map(h => `
      <div class="skill-row" style="cursor:default">
        <div><div>${h.icon||'\u2728'} ${esc(h.name)}</div><div class="small dim">${habitTotal(h)} days${h.formedAt?` · formed ${fmtDate(h.formedAt)}`:''}${h.archived?' · archived':''}</div></div>
        <button class="sm ghost danger" data-habit-delete="${h.id}">Delete</button>
      </div>`).join('')}</div>` : ''}
  `;
}

/* ═══ VIEW: REFLECT ═══ */
function viewReflect(){
  const r = todaysReflection() || {};
  const prompt = r.prompt || dailyPrompt();
  const gratitude = Array.isArray(r.gratitude) ? r.gratitude : ['', '', ''];
  while (gratitude.length < 3) gratitude.push('');
  const recent = state.reflections.slice(0, 10);
  const moodHtml = MOODS.map(m => `<button class="mood-btn ${r.mood===m.v?'active':''}" data-mood="${m.v}"><span>${m.emoji}</span><span class="lbl">${m.lbl}</span></button>`).join('');
  const recentHtml = recent.length ? recent.map(entry => `
    <div class="reflection-entry">
      <div class="row between" style="margin-bottom:4px">
        <div><span class="reflection-mood">${(MOODS.find(m=>m.v===entry.mood)||MOODS[2]).emoji}</span><b>${fmtDate(entry.date)}</b></div>
        <span class="small dim mono">${entry.time || ''}</span>
      </div>
      ${entry.text ? `<div class="small" style="color:var(--txt);margin-top:6px">${esc(entry.text).slice(0,200)}${entry.text.length>200?'…':''}</div>` : ''}
    </div>`).join('') : '<div class="dim small" style="padding:8px 0">No reflections yet.</div>';
  return `
    <h1>Reflect</h1>
    <p class="small dim" style="margin-top:8px">A 2-minute daily check-in. +5 XP for the first save of the day.</p>
    <div class="prompt-card">
      <div class="prompt-label">Today\u2019s prompt</div>
      <div class="prompt-text">${esc(prompt)}</div>
    </div>
    <h2>How do you feel?</h2>
    <div class="card"><div class="mood-row">${moodHtml}</div></div>
    <h2>Gratitude</h2>
    <div class="card">
      <input class="gratitude-input" data-grat="0" placeholder="1." value="${esc(gratitude[0]||'')}">
      <input class="gratitude-input" data-grat="1" placeholder="2." value="${esc(gratitude[1]||'')}">
      <input class="gratitude-input" data-grat="2" placeholder="3." value="${esc(gratitude[2]||'')}">
    </div>
    <h2>Journal</h2>
    <div class="card">
      <textarea id="reflect-text" rows="5">${esc(r.text||'')}</textarea>
      <button class="primary" style="width:100%;margin-top:12px" id="reflect-save">${todaysReflection()?'Update':'Save (+5 XP)'}</button>
    </div>
    <h2>Recent</h2>
    <div class="card">${recentHtml}</div>
  `;
}

/* ═══ VIEW: SETTINGS ═══ */
function viewMore(){
  if (moreView === 'menu'){
    const item = (k, label, sub) => `<div class="menu-item" data-more="${k}"><div style="min-width:0"><div>${label}</div><div class="small dim">${sub}</div></div><span class="arr">\u203A</span></div>`;
    return `<h1>Settings</h1>
      <h2>Your practice</h2>
      ${item('profile', 'Profile &amp; Streak', 'Name, purpose, pause streak')}
      ${item('equipment', 'Training Setup', 'Units, time, equipment, workout options')}
      ${item('commitment', 'Commitment', '30-day lock-in')}
      ${item('reminders', 'Reminders', 'Calendar reminders for workouts and habits')}
      <h2>App</h2>
      ${item('appearance', 'Customise', 'Look, sound and celebrations')}
      
      <h2>Data &amp; privacy</h2>
      ${item('backup', 'Backup &amp; Data', 'Export, import, snapshots, reset')}
      ${item('privacy', 'Privacy &amp; Security', 'App lock, where your data lives')}
      ${item('about', 'About', 'Version, pledge, health notice')}
      <div class="card" style="margin-top:20px">
        <div class="small dim">Skills, Stats, Log, Progress and Weekly Review are in the <b>Status</b> tab.</div>
      </div>`;
  }
  const back = `<button class="back-btn" data-more="menu">\u2039 Back</button>`;
  if (moreView === 'profile') return back + viewProfileSub();
  if (moreView === 'equipment') return back + viewEquipmentSub();
  if (moreView === 'commitment') return back + viewCommitmentSub();
  if (moreView === 'reminders') return back + viewRemindersSub();
  if (moreView === 'appearance') return back + viewAppearanceSub();
  if (moreView === 'audio') return back + audioSettings();
  if (moreView === 'backup' || moreView === 'settings') return back + viewBackupSub();
  if (moreView === 'privacy') return back + viewPrivacySub();
  if (moreView === 'about') return back + viewAboutSub();
  return '';
}

/* ═══ ACTIVITY-DRIVEN STATS, MILESTONES, ACHIEVEMENTS, CHALLENGES ═══ */
function refreshActivityStats(){
  if (!state.stats) return;
  const since30 = dateOffset(-29);
  const mins = (state.focusSessions || []).filter(s => s.mode === 'focus' && s.date >= since30).reduce((a, b) => a + b.minutes, 0);
  const perAct = valueToTier(mins / 30, [[0,1],[5,5],[10,10],[20,20],[30,30],[45,40],[60,50],[90,60]]);
  let books = 0;
  (state.skills || []).forEach(s => (s.books || []).forEach(b => { if (b.done && b.finished && daysSinceDate(b.finished) !== null && daysSinceDate(b.finished) <= 365) books++; }));
  const intAct = books > 0 ? valueToTier(books, STAT_TESTS.INT.tests[0].tiers) : 1;
  const STR_MAP = { 'Standard pushups':'pushups', 'Bodyweight squats':'squats', 'Standard pull-ups':'pullups', 'Parallel bar dips':'dips', 'Plank':'plank' };
  const strT = [];
  (state.skills || []).forEach(s => Object.keys(STR_MAP).forEach(name => {
    const arr = (s.exLog || {})[name];
    if (arr && arr.length){ const test = STAT_TESTS.STR.tests.find(x => x.id === STR_MAP[name]); if (test) strT.push(valueToTier(Math.max(...arr.map(x => x.v)), test.tiers)); }
  }));
  if (strT.length){ const strAct = Math.round(strT.reduce((a, b) => a + b, 0) / strT.length); const strV = Math.max(computeStat('STR'), strAct); if (state.stats.STR !== strV) state.stats.STR = strV; }
  const per = Math.max(computeStat('PER'), perAct), int_ = Math.max(computeStat('INT'), intAct);
  if (state.stats.PER !== per) state.stats.PER = per;
  if (state.stats.INT !== int_) state.stats.INT = int_;
}
function skillTotals(){
  const s = state.skills || [];
  const sum = f => s.reduce((a, x) => a + f(x), 0);
  return {
    words: sum(x => Object.values(x.wordLog || {}).reduce((a, b) => a + b, 0)),
    vocab: sum(x => (x.vocab || []).length),
    books: sum(x => (x.books || []).filter(b => b.done).length),
    km: sum(x => (x.runs || []).reduce((a, r) => a + r.km, 0)),
    workouts: sum(x => x.workoutsCompleted || 0)
  };
}
function skillActiveDates(skill){
  const s = new Set();
  (state.log || []).forEach(e => { if (e.skillId === skill.id && e.xp > 0 && e.date) s.add(e.date); });
  (state.focusSessions || []).forEach(f => { if (f.skillId === skill.id && f.date) s.add(f.date); });
  return Array.from(s);
}
function consecutiveWeeksLenient(dates, min){
  const counts = {}; dates.forEach(d => { const w = weekStartOf(d); counts[w] = (counts[w] || 0) + 1; });
  let week = weekStartOf(today());
  if ((counts[week] || 0) < min) week = addDaysStr(week, -7);
  let n = 0; while (counts[week] >= min && n < 300){ n++; week = addDaysStr(week, -7); }
  return n;
}
function autoMilestones(){
  const tot = skillTotals();
  const earned = [];
  (state.skills || []).filter(s => s.active && s.pathMode !== 'quest').forEach(skill => {
    const done = skill.ladderDone || [];
    const got = [];
    (skill.ladder || []).forEach((m, i) => {
      if (done.includes(i)) return;
      let ok = false;
      const ar = autoRule(skill, m); if (ar !== undefined) ok = ar;
      if (ok){} else if (skill.subtype === 'reading'){
        const mm = m.match(/\b(\d+)\+?\s*books?\b/i);
        if (mm){ const n = +mm[1]; ok = (skill.books || []).filter(b => b.done).length >= n; }
      } else if (skill.subtype === 'writing'){
        const mm = m.match(/(\d[\d,]*)(k)?\s*words/i);
        if (mm){ let n = parseInt(mm[1].replace(/,/g, ''), 10); if (mm[2]) n *= 1000; const words = Object.values(skill.wordLog || {}).reduce((a, b) => a + b, 0); ok = words >= n && n > 0; }
      } else if (skill.subtype === 'language'){
        const mm = m.match(/(\d[\d,]*)\s*words/i);
        if (mm){ const n = parseInt(mm[1].replace(/,/g, ''), 10); ok = (skill.vocab || []).length >= n && n > 0; }
      }
      if (!ok && skill.subtype !== 'fitness' && skill.subtype !== 'reading' && skill.subtype !== 'writing'){
        const cm = m.match(/(\d+)\s*(week|month|year)s?\s*consistent/i);
        const wk = cm ? (cm[2].toLowerCase() === 'week' ? +cm[1] : cm[2].toLowerCase() === 'month' ? +cm[1] * 4 : +cm[1] * 52) : 0;
        if (wk){ ok = consecutiveWeeksLenient(skillActiveDates(skill), 3) >= wk; }
        else if (skill.subtype === 'mind' && /^first\b/i.test(m)){ ok = skillActiveDates(skill).length >= 1; }
      }
      if (ok && tickLadderMilestone(skill, i, { auto: true })) got.push(m);
    });
    if (got.length) earned.push([skill.name, got]);
  });
  if (earned.length) setTimeout(() => showGoalToast(earned[0][0], earned[0][1]), 300);
}
const ACHIEVEMENTS = [
  { id:'q1', name:'First step', desc:'Complete a quest', test:s => s.quests >= 1 },
  { id:'q50', name:'On a roll', desc:'Complete 50 quests', test:s => s.quests >= 50 },
  { id:'q250', name:'Relentless', desc:'Complete 250 quests', test:s => s.quests >= 250 },
  { id:'w1', name:'First workout', desc:'Finish a workout', test:s => s.workouts >= 1 },
  { id:'w10', name:'Getting strong', desc:'Finish 10 workouts', test:s => s.workouts >= 10 },
  { id:'w50', name:'Iron habit', desc:'Finish 50 workouts', test:s => s.workouts >= 50 },
  { id:'b1', name:'Bookworm', desc:'Finish a book', test:s => s.books >= 1 },
  { id:'b5', name:'Library card', desc:'Finish 5 books', test:s => s.books >= 5 },
  { id:'v50', name:'Word collector', desc:'Add 50 vocab words', test:s => s.vocab >= 50 },
  { id:'v250', name:'Walking dictionary', desc:'Add 250 vocab words', test:s => s.vocab >= 250 },
  { id:'wd5', name:'Writer', desc:'Log 5,000 words', test:s => s.words >= 5000 },
  { id:'wd25', name:'Novelist', desc:'Log 25,000 words', test:s => s.words >= 25000 },
  { id:'km50', name:'Road runner', desc:'Run 50 km in total', test:s => s.km >= 50 },
  { id:'f10', name:'Locked in', desc:'10 hours of focus', test:s => s.focusH >= 10 },
  { id:'f50', name:'Deep worker', desc:'50 hours of focus', test:s => s.focusH >= 50 },
  { id:'s7', name:'One week', desc:'7-day streak', test:s => s.streak >= 7 },
  { id:'s30', name:'One month', desc:'30-day streak', test:s => s.streak >= 30 },
  { id:'l10', name:'Level 10', desc:'Reach player level 10', test:s => s.level >= 10 },
  { id:'l25', name:'Level 25', desc:'Reach player level 25', test:s => s.level >= 25 },
  { id:'r10', name:'Reflective', desc:'Write 10 reflections', test:s => s.reflections >= 10 },
  { id:'hf', name:'Habit formed', desc:'Form a habit (66 days)', test:s => s.habitsFormed >= 1 }
];
function achievementSnapshot(){
  const tot = skillTotals();
  let quests = 0; Object.keys(state.quests || {}).forEach(d => { const v = state.quests[d] || {}; quests += v._n !== undefined ? v._n : Object.keys(v).length; });
  return Object.assign({}, tot, {
    quests,
    focusH: (state.focusSessions || []).filter(s => s.mode === 'focus').reduce((a, b) => a + b.minutes, 0) / 60,
    streak: Math.max(state.streak || 0, (state.records && state.records.longestStreak) || 0),
    level: computePlayerLevel(),
    reflections: (state.reflections || []).length,
    habitsFormed: (state.habits || []).filter(h => h.formedAt).length
  });
}
function checkAchievements(){
  if (!state.onboarded) return;
  state.achievements = state.achievements || {};
  const snap = achievementSnapshot();
  const fresh = [];
  ACHIEVEMENTS.forEach(a => {
    if (state.achievements[a.id]) return;
    let ok = false; try { ok = a.test(snap); } catch(e){}
    if (ok){ state.achievements[a.id] = today(); addXP(10, `Achievement: ${a.name}`, null, { skipStreak: true, finished: true }); fresh.push(a); }
  });
  if (fresh.length) setTimeout(() => showMilestoneCelebration('Achievement: ' + fresh[0].name, 10), 400);
}
function weekDates(){ const ws = weekStartOf(today()); return Array.from({ length: 7 }, (_, i) => addDaysStr(ws, i)); }
const CHALLENGES = [
  { id:'quests', text:'Complete 12 quests', goal:12, prog:ds => ds.reduce((a, d) => a + Object.keys((state.quests || {})[d] || {}).length, 0) },
  { id:'days', text:'Be active on 5 days', goal:5, prog:ds => ds.filter(d => d <= today() && hasActivityOnDate(d)).length },
  { id:'focus', text:'Focus for 120 minutes', goal:120, prog:ds => (state.focusSessions || []).filter(s => s.mode === 'focus' && ds.includes(s.date)).reduce((a, b) => a + b.minutes, 0) },
  { id:'habits', text:'Check off habits 15 times', goal:15, prog:ds => (state.habits || []).reduce((a, h) => a + ds.filter(d => h.checks && h.checks[d]).length, 0) },
  { id:'workouts', text:'Complete 3 workouts', goal:3, prog:ds => (state.skills || []).reduce((a, s) => a + (s.workoutDates || []).filter(d => ds.includes(d)).length, 0) },
  { id:'reflect', text:'Write 3 reflections', goal:3, prog:ds => (state.reflections || []).filter(r => ds.includes(r.date)).length }
];
function currentChallenge(){
  const ws = weekStartOf(today());
  const n = Math.floor(Date.UTC(+ws.slice(0, 4), +ws.slice(5, 7) - 1, +ws.slice(8, 10)) / 86400000 / 7);
  const ch = CHALLENGES[n % CHALLENGES.length];
  return { ch, ws };
}
function checkWeeklyChallenge(){
  if (!state.onboarded) return;
  const { ch, ws } = currentChallenge();
  const wc = state.weeklyChallenge;
  if (!wc || wc.week !== ws) state.weeklyChallenge = { week: ws, id: ch.id, done: false };
  if (!state.weeklyChallenge.done && ch.prog(weekDates()) >= ch.goal){
    state.weeklyChallenge.done = true;
    addXP(40, `Weekly challenge: ${ch.text}`, null, { skipStreak: true, finished: true });
    setTimeout(() => showMilestoneCelebration('Weekly challenge complete', 40), 500);
  }
}
function challengeCard(){
  if (!state.onboarded) return '';
  const { ch } = currentChallenge();
  const p = Math.min(ch.goal, ch.prog(weekDates()));
  const done = state.weeklyChallenge && state.weeklyChallenge.done;
  return `<div class="card" style="margin-top:12px;${done ? 'border-color:var(--ok-border)' : ''}"><div class="row between"><b>Weekly challenge</b><span class="small mono dim">${done ? 'Complete +40 XP' : '+40 XP'}</span></div>
    <div style="margin-top:6px">${esc(ch.text)}</div><div class="bar"><i style="width:${Math.round(p / ch.goal * 100)}%"></i></div><div class="small dim mono" style="margin-top:4px">${p} / ${ch.goal}</div></div>`;
}


function moodCard(){
  const rs = state.reflections || [];
  const byDate = {}; rs.forEach(r => { if (r.mood) byDate[r.date] = r.mood; });
  const days = Array.from({ length: 14 }, (_, i) => dateOffset(-13 + i));
  const bars = days.map(d => { const m = byDate[d]; return `<div class="col ${m ? 'filled' : ''}" style="height:${m ? 8 + m * 10 : 4}px"><span class="lbl">${m || ''}</span></div>`; }).join('');
  let act = [], rest = [];
  for (let i = 0; i < 60; i++){ const d = dateOffset(-i); if (!byDate[d]) continue; (hasActivityOnDate(d) ? act : rest).push(byDate[d]); }
  const avg = a => a.reduce((x, y) => x + y, 0) / a.length;
  const cmp = act.length >= 3 && rest.length >= 3 ? `<p class="small" style="margin-top:8px">Average mood was <b>${avg(act).toFixed(1)}</b> on active days and <b>${avg(rest).toFixed(1)}</b> on quiet days. This shows a pattern, not a cause.</p>` : '<p class="small dim" style="margin-top:8px">Log your mood in Reflect for a few weeks to see how it relates to your activity.</p>';
  return `<div class="card"><div class="bar-chart" style="margin-bottom:22px">${bars}</div><div class="small dim">Last 14 days (1 = low, 5 = great).</div>${cmp}</div>`;
}

/* ═══ PROGRESS VIEW ═══ */
function weekKeyOf(ds){ return weekStartOf(ds); }
function activeDateSet(days){
  const set = [];
  for (let i = 0; i < days; i++){ const k = dateOffset(-i); if (hasActivityOnDate(k)) set.push(k); }
  return set;
}
function viewProgress(){
  const target = state.weeklyTarget || 3;
  const dates = activeDateSet(200);
  const wkStreak = consecutiveWeeksWithMin(dates, target);
  const thisWeek = dates.filter(d => weekStartOf(d) === weekStartOf(today())).length;
  const weeks = [];
  const ws = weekStartOf(today());
  for (let i = 7; i >= 0; i--) weeks.push(addDaysStr(ws, -7 * i));
  const xpBy = {}; (state.log || []).forEach(e => { if (e.xp > 0){ const w = weekStartOf(e.date); xpBy[w] = (xpBy[w] || 0) + e.xp; } });
  const maxXp = Math.max(1, ...weeks.map(w => xpBy[w] || 0));
  const bars = weeks.map(w => { const v = xpBy[w] || 0; return `<div class="col ${v ? 'filled' : ''}" style="height:${Math.max(4, Math.round(v / maxXp * 60))}px"><span class="lbl">${v || ''}</span></div>`; }).join('');
  const start = addDaysStr(ws, -7 * 11);
  const cells = [];
  for (let i = 0; i < 84; i++){
    const k = addDaysStr(start, i);
    const future = k > today();
    const c = future ? 0 : activityCountForDate(k);
    cells.push(`<i class="${c >= 6 ? 'h4' : c >= 4 ? 'h3' : c >= 2 ? 'h2' : c >= 1 ? 'h1' : ''}" ${future ? 'style="opacity:.25"' : ''} title="${k}: ${c}"></i>`);
  }
  const r = state.records || {};
  const pbs = [
    ['Longest streak', r.longestStreak ? r.longestStreak + ' days' : null],
    ['Best day XP', r.bestDayXP], ['Best week XP', r.bestWeekXP],
    ['Best focus day', r.bestFocusDay ? r.bestFocusDay + ' min' : null],
    ['Best focus week', r.bestFocusWeek ? r.bestFocusWeek + ' min' : null],
    ['Pushups', r.pushups], ['Pullups', r.pullups], ['Dips', r.dips], ['Squats', r.squats], ['Plank', r.plank ? r.plank + 's' : null]
  ].filter(x => x[1]);
  const since = dateOffset(-29);
  const bySkill = {}; (state.log || []).forEach(e => { if (e.skillId && e.xp > 0 && e.date >= since) bySkill[e.skillId] = (bySkill[e.skillId] || 0) + e.xp; });
  const skillRows = state.skills.filter(s => bySkill[s.id]).sort((a, b) => bySkill[b.id] - bySkill[a.id]).map(s => `<div class="logrow"><span>${esc(s.name)}</span><span class="xp">+${bySkill[s.id]}</span></div>`).join('') || '<div class="small dim">No skill XP in the last 30 days.</div>';
  const personal = [];
  state.skills.forEach(s => { Object.keys(s.exLog || {}).forEach(k => { const arr = s.exLog[k]; if (arr.length) personal.push([`${k}`, Math.max(...arr.map(x => x.v))]); }); (s.runs || []).length && personal.push([`${s.name}: total distance`, dispD(Math.round(s.runs.reduce((a, b) => a + b.km, 0) * 10) / 10) + ' ' + dUnit()]); });
  return `<h1>Progress</h1>
    <div class="card" style="margin-top:12px">
      <div class="row between"><b>Weekly consistency</b><span class="mono" style="color:var(--accent)">${wkStreak} wk streak</span></div>
      <p class="small dim" style="margin:6px 0">This week: <b>${thisWeek}</b> of ${target} active days. A week counts when you are active on at least ${target} days, so a missed day does not wipe your progress.</p>
      <div class="seg-row" style="grid-template-columns:repeat(6,1fr);margin:8px 0 0">${[2,3,4,5,6,7].map(n => `<button class="seg ${n === target ? 'on' : ''}" data-wt="${n}">${n}</button>`).join('')}</div>
    </div>
    ${challengeCard()}
    <h2>XP per week</h2><div class="card"><div class="bar-chart" style="margin-bottom:22px">${bars}</div><div class="small dim">Last 8 weeks, oldest to newest.</div></div>
    <h2>Activity, last 12 weeks</h2><div class="card"><div class="heat">${cells.join('')}</div><div class="small dim" style="margin-top:8px">Each column is a week (Mon\u2013Sun). Darker means more activity.</div></div>
    <h2>Personal bests</h2><div class="card">${pbs.length ? pbs.map(p => `<div class="logrow"><span>${esc(p[0])}</span><b class="mono">${esc(p[1])}</b></div>`).join('') : '<div class="small dim">Bests appear as you train.</div>'}${personal.map(p => `<div class="logrow"><span>${esc(p[0])}</span><b class="mono">${esc(p[1])}</b></div>`).join('')}</div>
    <h2>Mood</h2>${moodCard()}
    <h2>Achievements</h2><div class="card">${ACHIEVEMENTS.map(a => { const d = (state.achievements || {})[a.id]; return `<div class="logrow" style="${d ? '' : 'opacity:.5'}"><span><b>${esc(a.name)}</b> <span class="small dim">${esc(a.desc)}</span></span><span class="small mono ${d ? '' : 'dim'}">${d ? esc(fmtDate(d)) : 'locked'}</span></div>`; }).join('')}</div>
    <h2>Skill XP, last 30 days</h2><div class="card">${skillRows}</div>`;
}

/* ═══ SKILLS SUB ═══ */
function viewSkillsSub(){
  const all = state.skills;
  const active = all.filter(s => s.active);
  const parked = all.filter(s => !s.active);
  const locked = isLocked();
  const rowHtml = s => {
    const t = titleForSkill(s);
    const idx = currentMilestoneIdx(s);
    const m = idx >= 0 ? s.ladder[idx] : null;
    const rank = rankOf(s.level);
    const nextRank = RANK_LEVELS.find(r => r.level > s.level);
    const gap = nextRank ? nextRank.level - s.level : 0;
    const isWorkout = s.type === 'workout' && s.plan;
    const goal = isWorkout ? goalOf(s) : null;
    const schedule = isWorkout ? `<div class="small dim" style="color:var(--dim);margin-top:2px">🎯 ${esc(goal.short)} · 🗓 ${(s.plan.workoutDays||[]).map(dayShort).join(' ')}${s.plan.attemptDay !== null && s.plan.attemptDay !== undefined ? ' · test '+dayShort(s.plan.attemptDay) : ''}${s.plan.cardioEnabled?' · cardio':''}</div>` : '';
    return `<div class="skill-row" data-skill-card="${s.id}">
      <div style="min-width:0;flex:1">
        <div><b>${esc(s.name)}</b> ${t?`<span class="skill-title">${esc(t)}</span>`:''}</div>
        <div class="small dim">${rank} · Lv ${s.level} · ${s.ladderDone.length}/${s.ladder.length} milestones${nextRank?` · ${gap} lvl to ${nextRank.rank}`:''}</div>
        ${m?`<div class="small dim" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">→ ${esc(m)}</div>`:''}
        ${schedule}
      </div>
      <span class="small mono dim">${s.active ? (skillMode(s) === 'maintain' ? 'Maintain' : 'Focus') : 'Parked'}</span>
    </div>`;
  };
  return `
    <h1>Skills &amp; Goals</h1>
    <p class="small dim" style="margin-top:8px">${active.length} active \u00B7 ${focusCount()} focus${locked?' \u00B7 <b style="color:var(--gold)">locked</b>':''}</p>
    ${focusCount() > SOFT_FOCUS ? `<div class="notice">You have ${focusCount()} focus skills. Most people progress faster with about ${SOFT_FOCUS}. Open a skill and switch it to <b>Maintain</b> to keep it ticking over with a short quest a few days a week.</div>` : ''}
    <div class="card">${active.map(rowHtml).join('') || '<div class="dim small" style="padding:8px 0">No active skills.</div>'}</div>
    ${!locked ? `<button class="primary" style="width:100%;margin-bottom:12px" id="add-skill-btn">+ Add skill</button>` : ''}
    ${parked.length ? `<h2>Parked</h2><div class="card">${parked.map(rowHtml).join('')}</div>` : ''}
  `;
}

/* ═══ STATS SUB ═══ */
function viewStatsSub(){
  const cards = ['STR','AGI','VIT','INT','PER'].map(k => {
    const spec = STAT_TESTS[k];
    const cur = state.stats[k];
    const days = daysSinceDate(state.statDates[k]);
    const stale = days === null || days > 30;
    const result = computeStatFromInputs(k, state.statTestValues[k] || {});
    const testRows = result.tests.map(t => `
      <div class="row between" style="padding:4px 0;font-size:12px">
        <span>${esc(t.label.replace(/\s*\(.*\)/,''))}</span>
        <span class="mono dim">${t.raw}${t.unit?` ${t.unit}`:''} → <span style="color:var(--accent)">T${t.tier}</span></span>
      </div>
    `).join('') || '<div class="small dim" style="padding:4px 0">No tests entered.</div>';
    const history = (state.statTestHistory || {})[k] || [];
    const histStats = history.map(h => h.stat);
    let chartHtml = '';
    if (histStats.length >= 2){
      const first = history[0];
      const last = history[history.length - 1];
      const delta = last.stat - first.stat;
      const deltaSign = delta > 0 ? '+' : '';
      const deltaColor = delta > 0 ? 'var(--ok)' : delta < 0 ? 'var(--danger)' : 'var(--dim)';
      const firstValues = first.values || {};
      const lastValues = last.values || {};
      const metricDeltas = [];
      Object.keys(lastValues).forEach(id => {
        const a = firstValues[id];
        const b = lastValues[id];
        if (a === undefined || a === '' || b === undefined || b === '') return;
        const numA = parseFloat(a), numB = parseFloat(b);
        if (!isNaN(numA) && !isNaN(numB) && numA !== numB){
          const t = spec.tests.find(x => x.id === id);
          if (t){
            const d = numB - numA;
            const sgn = d > 0 ? '+' : '';
            metricDeltas.push(`${t.label.split(' ')[0]} ${numA}→${numB} (${sgn}${d})`);
          }
        }
      });
      chartHtml = `
        <div style="margin-top:10px;padding-top:10px;border-top:1px solid var(--line)">
          <div class="row between small dim" style="margin-bottom:4px">
            <span>Progress</span>
            <span>${fmtDate(first.date)} → ${fmtDate(last.date)}</span>
          </div>
          ${sparkline(histStats)}
          <div class="row between small" style="margin-top:4px">
            <span class="dim">${history.length} test${history.length===1?'':'s'}</span>
            <span class="mono" style="color:${deltaColor}">${first.stat} → ${last.stat} <b>(${deltaSign}${delta})</b></span>
          </div>
          ${metricDeltas.length ? `<div class="small dim" style="margin-top:6px">${metricDeltas.join(' · ')}</div>` : ''}
        </div>`;
    }
    const statSourceLabel = k === 'STR' ? 'pattern-based' : 'avg';
    return `<div class="card">
      <div class="row between" style="margin-bottom:8px">
        <div><b>${k} · ${spec.label}</b><div class="small ${stale?'':'dim'}">${days===null?'Untested':days===0?'Tested today':`${days}d ago`}</div></div>
        <span class="mono big" style="font-size:26px">${cur}</span>
      </div>
      <div class="bar"><i style="width:${Math.min(100, cur)}%"></i></div>
      <div class="small dim" style="margin-top:6px">${cur} / 100 · ${statSourceLabel} · ${result.tests.length} test${result.tests.length===1?'':'s'}</div>
      ${chartHtml}
      <div style="margin-top:10px;border-top:1px solid var(--line);padding-top:8px">${testRows}</div>
      <button class="sm ghost" style="width:100%;margin-top:10px" data-stat-test="${k}">Update ${k} tests</button>
    </div>`;
  }).join('');
  const rec = state.records || {};
  const recordRows = [];
  if (rec.longestStreak) recordRows.push(['Longest streak', `${rec.longestStreak} days`]);
  if (rec.bestDayXP) recordRows.push(['Best day (XP)', rec.bestDayXP]);
  if (rec.bestWeekXP) recordRows.push(['Best week (XP)', rec.bestWeekXP]);
  if (rec.bestFocusDay) recordRows.push(['Best focus day', `${rec.bestFocusDay} min`]);
  if (rec.bestFocusWeek) recordRows.push(['Best focus week', `${rec.bestFocusWeek} min`]);
  if (rec.pushups) recordRows.push(['Pushups (max)', rec.pushups]);
  if (rec.pullups) recordRows.push(['Pullups (max)', rec.pullups]);
  if (rec.dips) recordRows.push(['Dips (max)', rec.dips]);
  if (rec.squats) recordRows.push(['Squats (max)', rec.squats]);
  if (rec.plank) recordRows.push(['Plank (max)', `${rec.plank}s`]);
  const recordHtml = recordRows.length ? `<h2>Personal records</h2>
    <div class="card">
      ${recordRows.map(([label, val], i) => `
        <div class="row between" style="padding:6px 0;${i < recordRows.length-1 ? 'border-bottom:1px solid var(--line)' : ''}">
          <span>${esc(label)}</span><b class="mono">${esc(String(val))}</b>
        </div>`).join('')}
    </div>` : '';
  return `<h1>Stats &amp; Tests</h1><p class="small dim" style="margin-top:8px">STR is pattern-based (highest tier per pattern, then averaged). Other stats are averages. Blank tests are skipped.</p>${cards}${recordHtml}`;
}

/* ═══ LOG SUB ═══ */
function renderLogRows(){
  let log = state.log || [];
  if (logSearchQuery){
    const q = logSearchQuery.toLowerCase();
    log = log.filter(e => (e.note || '').toLowerCase().includes(q));
  }
  if (logSearchRange !== 'all'){
    const days = parseInt(logSearchRange, 10);
    const cutoff = dateOffset(-days);
    log = log.filter(e => e.date >= cutoff);
  }
  log = log.slice(0, 100);
  if (!log.length) return '<div class="dim small" style="padding:12px 0">No entries match.</div>';
  return log.map(e => `<div class="logrow"><div style="min-width:0;flex:1"><div style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(e.note)}</div><div class="small dim mono">${e.date} ${e.time||''}</div></div><span class="xp">${e.xp>0?'+':''}${e.xp}</span></div>`).join('');
}
function viewLogSub(){
  const totalCount = (state.log || []).length;
  let matchedCount = totalCount;
  if (logSearchQuery || logSearchRange !== 'all'){
    let log = state.log || [];
    if (logSearchQuery){
      const q = logSearchQuery.toLowerCase();
      log = log.filter(e => (e.note || '').toLowerCase().includes(q));
    }
    if (logSearchRange !== 'all'){
      const days = parseInt(logSearchRange, 10);
      const cutoff = dateOffset(-days);
      log = log.filter(e => e.date >= cutoff);
    }
    matchedCount = log.length;
  }
  return `<h1>Activity Log</h1>
    <p class="small dim" style="margin-top:8px">Total XP: ${state.totalXP} · ${totalCount} entries${matchedCount !== totalCount ? ` · ${matchedCount} match${matchedCount===1?'':'es'}` : ''}</p>
    <div class="card">
      <div class="field" style="margin-bottom:8px">
        <input id="log-search" placeholder="Search log..." value="${esc(logSearchQuery)}">
      </div>
      <div class="field" style="margin-bottom:0">
        <select id="log-range">
          <option value="all" ${logSearchRange==='all'?'selected':''}>All time</option>
          <option value="7" ${logSearchRange==='7'?'selected':''}>Last 7 days</option>
          <option value="30" ${logSearchRange==='30'?'selected':''}>Last 30 days</option>
          <option value="90" ${logSearchRange==='90'?'selected':''}>Last 90 days</option>
        </select>
      </div>
    </div>
    <div class="card" id="log-rows">${renderLogRows()}</div>`;
}

/* ═══ SETTINGS SUB-VIEWS ═══ */
function viewEquipmentSub(){
  const equip = state.equipment || [], weights = state.equipmentWeights || {};
  const opts = [
    { id:'pullup_bar', label:'Pullup bar' },
    { id:'dumbbells', label:'Dumbbells', w:'dumbbell' },
    { id:'barbell', label:'Barbell + plates', w:'barbell' },
    { id:'kettlebell', label:'Kettlebell', w:'kettlebell' },
    { id:'dip_bars', label:'Dip bars' },
    { id:'bands', label:'Resistance bands' },
    { id:'mat', label:'Mat' }
  ];
  const html = opts.map(eq => {
    const checked = equip.includes(eq.id);
    const extra = (eq.w && checked) ? `<div class="equip-weight"><input type="number" min="0" step="0.5" data-eqw="${eq.w}" value="${weights[eq.w] ? dispW(weights[eq.w]) : 0}"><span class="small dim">${wUnit()}</span></div>` : '';
    return `<label style="display:flex;align-items:center;gap:8px;padding:8px 0;cursor:pointer"><input type="checkbox" data-eq="${eq.id}" ${checked ? 'checked' : ''}><span>${esc(eq.label)}</span></label>${extra}`;
  }).join('');
  const tog = (key, label, desc, on) => `<div class="toggle-row"><div><div>${label}</div><div class="small dim">${desc}</div></div><button class="toggle-btn ${on ? 'on' : ''}" data-pref="${key}|${on ? 'off' : 'on'}">${on ? 'On' : 'Off'}</button></div>`;
  return `<h1>Training Setup</h1>
    <p class="small dim" style="margin-top:8px">Settings for your exercise skills: calisthenics, weightlifting, running, yoga, Pilates and mixed fitness.</p>
    <h2>Units</h2>
    <div class="card">
      <div class="seg-row" style="grid-template-columns:1fr 1fr;margin:0">
        <button class="seg ${state.units !== 'imperial' ? 'on' : ''}" data-units="metric">kg \u00B7 km</button>
        <button class="seg ${state.units === 'imperial' ? 'on' : ''}" data-units="imperial">lb \u00B7 mi</button>
      </div>
      <div class="small dim" style="margin-top:8px">Changes how weights and distances are shown. Your logged data is not altered.</div>
    </div>
    <h2>Session length</h2>
    <div class="card"><div class="field" style="margin:0"><label>Daily time budget</label><select data-obtb>
      <option value="15" ${state.timeBudget === 15 ? 'selected' : ''}>15 min</option>
      <option value="30" ${state.timeBudget === 30 ? 'selected' : ''}>30 min</option>
      <option value="45" ${state.timeBudget === 45 ? 'selected' : ''}>45 min</option>
      <option value="60" ${state.timeBudget === 60 ? 'selected' : ''}>60+ min</option>
    </select></div></div>
    <h2>Workout behaviour</h2>
    <div class="card">
      ${tog('autoRest', 'Automatic rest timer', 'Start a countdown when you tick a set', state.autoRest !== false)}
      ${tog('deload', 'Deload weeks', 'Lighter week after four steady weeks of training', !state.noDeload)}
    </div>
    <h2>Equipment</h2>
    <div class="card">${html}</div>`;
}
function viewCommitmentSub(){
  const active = commitmentActive(), locked = isLocked();
  const remaining = commitRemainingDays();
  return `<h1>Commitment</h1>
    <div class="card">
      ${active
        ? `<div class="row between"><span class="commit-tag">${locked?'🔒 Locked':'🔓 Grace'}</span><b class="mono">${remaining} days</b></div>
           ${locked
             ? `<button class="danger sm ghost" style="width:100%;margin-top:12px" onclick="state.commitmentUnlockedDate=today();save()">Unlock (24h grace)</button>`
             : `<button class="primary" style="width:100%;margin-top:12px" onclick="doCommit()">Re-lock</button>`}
           <button class="sm ghost" style="width:100%;margin-top:8px" onclick="state.committedUntil='';state.commitmentUnlockedDate='';save()">End commitment</button>`
        : `<p>No active commitment.</p><button class="primary" style="width:100%" onclick="doCommit()">Start 30-day commitment</button>`}
    </div>`;
}

/* ═══ APPEARANCE ═══ */
const AP_DEFAULT = { accent:'', text:'', font:'system', size:100, emojis:true, radius:10, motion:true, splash:true };
const AP_FONTS = {
  system:  { label:'System',   css:'-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif' },
  rounded: { label:'Rounded',  css:'ui-rounded,"SF Pro Rounded",Nunito,"Segoe UI",system-ui,sans-serif' },
  humanist:{ label:'Humanist', css:'"Avenir Next",Avenir,Optima,Candara,"Segoe UI",sans-serif' },
  serif:   { label:'Serif',    css:'Georgia,"Times New Roman",serif' },
  mono:    { label:'Mono',     css:'ui-monospace,"SF Mono",Menlo,Consolas,monospace' }
};
const AP_TEXT = {
  theme:   { label:'Theme',     txt:'', dim:'' },
  bright:  { label:'Bright',    txt:'#ffffff', dim:'#a9b6c8' },
  soft:    { label:'Soft',      txt:'#e6e0d4', dim:'#a39b8c' },
  cool:    { label:'Cool',      txt:'#d6ecff', dim:'#8fb0cc' },
  warm:    { label:'Warm',      txt:'#f5e6d3', dim:'#b9a38c' },
  mint:    { label:'Mint',      txt:'#d8f5e6', dim:'#8fb8a2' }
};
const AP_ACCENTS = ['#4da6ff','#5ec8ff','#5ee8c8','#5ec98f','#ffc857','#ff8f5e','#ff6b6b','#ff8ab8','#ff4dff','#a06eff'];
const AP_SIZES = [[90,'Small'],[100,'Default'],[112,'Large'],[125,'Extra large']];
const AP_RADII = [[4,'Sharp'],[10,'Normal'],[18,'Round']];
function ap(){ return Object.assign({}, AP_DEFAULT, (typeof state !== 'undefined' && state.appearance) || {}); }
function applyAppearance(){
  const a = ap();
  const root = document.documentElement;
  const st = root.style;
  const font = AP_FONTS[a.font] || AP_FONTS.system;
  st.setProperty('--ff', font.css);
  const size = Math.max(90, Math.min(125, +a.size || 100));
  st.setProperty('--zoom', String(size / 100));
  const rad = Math.max(0, Math.min(18, +a.radius));
  st.setProperty('--r', (isNaN(rad) ? 10 : rad) + 'px');
  if (/^#[0-9a-f]{6}$/i.test(a.accent || '')) st.setProperty('--accent', a.accent);
  const tp = AP_TEXT[a.text];
  if (tp && tp.txt){ st.setProperty('--txt', tp.txt); st.setProperty('--dim', tp.dim); }
  root.classList.toggle('no-emoji', a.emojis === false);
  root.classList.toggle('reduce-motion', a.motion === false);
  if (a.emojis === false) scheduleEmojiStrip();
}
function apSet(key, val){
  state.appearance = Object.assign({}, state.appearance || {}, { [key]: val });
  applyTheme(state.theme || 'default');
  save();
}
function apReset(){
  state.appearance = {};
  applyTheme(state.theme || 'default');
  save();
}
const EMOJI_RE = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B50}\u{2B55}\u{23E9}-\u{23FA}\u{FE0F}\u{200D}]/gu;
function stripEmojiText(s){
  return s.replace(EMOJI_RE, ch => { const cp = ch.codePointAt(0); return (cp >= 0x2713 && cp <= 0x2716) ? ch : ''; });
}
let _stripQueued = false, _stripping = false;
function scheduleEmojiStrip(){
  if (_stripQueued) return;
  _stripQueued = true;
  requestAnimationFrame(() => { _stripQueued = false; stripEmojis(); });
}
function stripEmojis(){
  if (ap().emojis !== false) return;
  _stripping = true;
  try {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    let n;
    while ((n = w.nextNode())){
      const p = n.parentNode && n.parentNode.nodeName;
      if (p === 'SCRIPT' || p === 'STYLE' || p === 'TEXTAREA') continue;
      const v = n.nodeValue;
      if (!v || v.length === 0) continue;
      const nv = stripEmojiText(v);
      if (nv !== v) n.nodeValue = nv;
    }
  } finally { _stripping = false; }
}
new MutationObserver(() => { if (!_stripping && ap().emojis === false) scheduleEmojiStrip(); })
  .observe(document.documentElement, { childList:true, subtree:true, characterData:true });

function viewAppearanceSub(){
  const a = ap();
  const themes = Object.keys(THEMES).filter(k => !THEMES[k].season).map(k => {
    const th = THEMES[k];
    return `<div class="theme-btn ${state.theme === k ? 'active' : ''}" data-set-theme="${k}">
      <div class="theme-swatch" style="background: linear-gradient(135deg, ${th.accent}, ${th.gold})"></div>
      <div style="min-width:0;flex:1"><div style="font-weight:600;font-size:13px">${th.name}</div><div class="small dim" style="margin-top:2px">${th.desc}</div></div>
      ${state.theme === k ? '<span style="color:var(--accent);font-size:18px">\u2713</span>' : ''}
    </div>`;
  }).join('');
  const effKey = effectiveThemeKey(), curSeason = activeSeason();
  const seasonNote = (effKey !== (state.theme || 'default') && SEASON_DEFS[effKey]) ? `<div class="small" style="margin-top:8px;color:var(--accent)">${SEASON_DEFS[effKey].name} is on right now. Pick any theme above to switch it off for this season.</div>`
    : (curSeason && (state.seasonOpt || {})[curSeason.key + '-' + curSeason.year] ? `<div class="small dim" style="margin-top:8px">You turned off ${SEASON_DEFS[curSeason.key].name} for this season. Tap it below to use it.</div>` : '');
  const seasonal = Object.keys(SEASON_DEFS).map(k => {
    const th = THEMES[k], on = curSeason && curSeason.key === k;
    return `<div class="theme-btn ${state.theme === k ? 'active' : ''}" data-set-theme="${k}">${seasonThumb(k)}
      <div style="min-width:0;flex:1"><div style="font-weight:600;font-size:13px">${esc(th.name)}${on ? ' <span class="small" style="color:var(--accent)">\u00B7 in season</span>' : ''}</div><div class="small dim" style="margin-top:2px">${esc(th.desc)}</div><div class="small dim" style="margin-top:2px">${esc(SEASON_DEFS[k].dates)}</div></div>
      ${state.theme === k ? '<span style="color:var(--accent);font-size:18px">\u2713</span>' : ''}
    </div>`;
  }).join('');
  const seg = (key, opts, cur) => `<div class="seg-row">${opts.map(([v, l]) => `<button class="seg ${String(cur) === String(v) ? 'on' : ''}" data-ap="${key}|${v}">${l}</button>`).join('')}</div>`;
  const accents = `<div class="swatch-row">
    <button class="seg ${!a.accent ? 'on' : ''}" style="min-height:42px" data-ap="accent|">Theme</button>
    ${AP_ACCENTS.map(c => `<button class="swatch ${a.accent === c ? 'on' : ''}" style="background:${c}" data-ap="accent|${c}" aria-label="Accent ${c}"></button>`).join('')}
  </div>`;
  const texts = `<div class="swatch-row">${Object.keys(AP_TEXT).map(k => {
    const o = AP_TEXT[k];
    const cur = a.text === k || (!a.text && k === 'theme');
    return `<button class="txt-opt ${cur ? 'on' : ''}" data-ap="text|${k}"><i style="background:${o.txt || 'var(--txt)'}"></i>${o.label}</button>`;
  }).join('')}</div>`;
  const fonts = `<div class="seg-row">${Object.keys(AP_FONTS).map(k => `<button class="seg ${a.font === k ? 'on' : ''}" style="font-family:${AP_FONTS[k].css}" data-ap="font|${k}">${AP_FONTS[k].label}</button>`).join('')}</div>`;
  const tog = (key, label, desc, on) => `<div class="toggle-row"><div><div>${label}</div><div class="small dim">${desc}</div></div><button class="toggle-btn ${on ? 'on' : ''}" data-ap="${key}|${on ? 'false' : 'true'}">${on ? 'On' : 'Off'}</button></div>`;
  return `<h1>Appearance</h1>
    <div class="card" style="margin-top:12px">
      <div class="small dim" style="margin-bottom:6px">Preview</div>
      <h3>Today\u2019s workout</h3>
      <p class="small dim" style="margin:4px 0 10px">Sample text so you can see your colours, font and size.</p>
      <div class="bar"><i style="width:60%"></i></div>
      <button class="primary" style="margin-top:12px">Sample button</button>
    </div>
    <h2>Theme</h2><div class="theme-picker">${themes}</div>
    <h2>Seasonal themes</h2>
    <div class="card">${tog('seasonal', 'Switch automatically', 'Use a seasonal theme during its dates, then go back to your own theme', a.seasonal !== false)}
      ${seasonNote}</div>
    <div class="theme-picker">${seasonal}</div>
    
    <h2>Seasonal effects</h2>
    ${seg('seasonfx', [['auto', 'Auto'], ['full', 'Full'], ['gentle', 'Gentle'], ['static', 'Static']], a.seasonfx || 'auto')}
    ${deviceReducesMotion() && !a.seasonfx ? '<div class="small" style="margin-top:8px;color:var(--accent)">Your device has Reduce Motion turned on, so Auto shows still scenery. Choose Full or Gentle to play the effects anyway.</div>' : ''}
    <p class="small dim" style="margin-top:6px">Auto follows your device\u2019s Reduce Motion setting. Full plays every effect. Gentle slows the movement down. Static shows the scenery without any movement. Turning Animations off above also makes everything static.</p>
    <h2>Accent colour</h2>${accents}
    <h2>Text colour</h2>${texts}
    <h2>Font style</h2>${fonts}
    <h2>Text size</h2>${seg('size', AP_SIZES, a.size)}
    <h2>Corners</h2>${seg('radius', AP_RADII, a.radius)}
    <h2>Display</h2>
    <div class="card">
      ${tog('emojis', 'Emojis', 'Turn off to hide emoji icons throughout the app', a.emojis !== false)}
      ${tog('motion', 'Animations', 'Turn off to reduce movement and transitions', a.motion !== false)}
      ${tog('splash', 'Start screen', 'Show the title screen each time the app opens', a.splash !== false)}
    </div>
    <button class="ghost" style="width:100%;margin-top:4px" data-ap-reset="1">Reset appearance</button>
    <p class="small dim" style="margin-top:12px">Text size, corners and colours are limited to safe ranges so the app always stays readable.</p>`;
}

function sectionCard(title, body, note){ return `<div class="card"><b>${title}</b>${note ? `<p class="small dim" style="margin:6px 0 10px">${note}</p>` : ''}${body}</div>`; }
function viewProfileSub(){
  return `<h1>Profile &amp; Streak</h1>
    <div class="card" style="margin-top:12px">
      <div class="field"><label>Your name</label><input id="set-name" value="${esc(state.name)}" maxlength="40"></div>
      <div class="field"><label>One-sentence purpose (Telos)</label><textarea id="set-telos" rows="2">${esc(state.telos || '')}</textarea></div>
    </div>
    <div class="card">
      <label style="display:flex;align-items:center;gap:8px"><input type="checkbox" id="set-paused" ${state.paused ? 'checked' : ''}> Pause streak</label>
      <p class="small dim" style="margin-top:8px">Pausing freezes your streak while you are ill, travelling or on a break. Unpause when you are ready.</p>
    </div>`;
}
function viewRemindersSub(){
  return `<h1>Reminders</h1>
    <div class="card" style="margin-top:12px">
      <b>Calendar reminders</b>
      <p class="small dim" style="margin:6px 0 10px">Download a calendar file with repeating reminders for your workout days, daily practice and habit cues. Open it to add the events to your calendar app.</p>
      <div class="row" style="gap:8px"><input type="time" id="ics-time" value="18:00" style="max-width:140px"><button class="ghost" style="flex:1" id="btn-ics">Download reminders</button></div>
    </div>
    <p class="small dim">Built-in notifications will arrive with the store version of the app.</p>`;
}
function viewPrivacySub(){
  return `<h1>Privacy &amp; Security</h1>
    <div class="card" style="margin-top:12px">
      <b>App lock</b>
      <p class="small dim" style="margin:6px 0 10px">${lockConfig() ? 'A PIN is set. The app locks after a minute away.' : 'Add a PIN to lock the app screen. Biometric unlock will come with the store version.'}</p>
      <button class="ghost" style="width:100%" id="${lockConfig() ? 'btn-clearpin' : 'btn-setpin'}">${lockConfig() ? 'Remove PIN' : 'Set a PIN'}</button>
    </div>
    <div class="card"><b>Where your data lives</b><p class="small dim" style="margin-top:6px">Everything is stored on this device in the app\u2019s own storage. Nothing is sent to any server, and the app has no analytics or tracking. Back up from Backup &amp; Data. Deleting the app data or using Reset removes it.</p></div>`;
}
function viewBackupSub(){
  const snaps = snapshotList();
  return `<h1>Backup &amp; Data</h1>
    ${appStatusHtml()}
    <div class="card">
      <b>Your data</b>
      <button class="ghost" style="width:100%;margin:10px 0 8px" id="btn-export">Export backup</button>
      <button class="ghost" style="width:100%;margin-bottom:8px" id="btn-import">Import backup</button>
      <button class="ghost" style="width:100%;margin-bottom:8px" id="btn-csv">Export spreadsheet (CSV)</button>
      <button class="ghost" style="width:100%" id="btn-health">Run data health check</button>
    </div>
    ${snaps.length ? `<div class="card"><b>Automatic daily snapshots</b><p class="small dim" style="margin:6px 0">The app keeps your last three days as a safety net.</p>${snaps.map((s, i) => `<div class="row between" style="padding:6px 0"><span class="small">${esc(fmtDate(s.d))}</span><button class="sm ghost" data-snap-restore="${i}">Restore</button></div>`).join('')}</div>` : ''}
    <div class="card"><b>Danger zone</b><p class="small dim" style="margin:6px 0 10px">Deletes all progress, photos and snapshots on this device.</p><button class="danger ghost" style="width:100%" id="btn-reset">Reset everything</button></div>`;
}

/* ═══ EVENT BINDINGS ═══ */
function bind(){
  document.querySelectorAll('#nav button').forEach(b => b.onclick = () => navTo(b.dataset.tab));
  const qf = document.getElementById('quick-focus'); if (qf) qf.onclick = () => { navTo('focus'); if (!focusTimer.running) startTimer(); };
  const qr = document.getElementById('quick-reflect'); if (qr) qr.onclick = () => navTo('reflect');
  const qq = document.getElementById('quick-quests'); if (qq) qq.onclick = () => navTo('quests');
  const qh = document.getElementById('quick-habits'); if (qh) qh.onclick = () => navTo('habits');
  const ps = document.getElementById('pill-skills'); if (ps) ps.onclick = () => { statusSub='skills'; render(); window.scrollTo(0,0); };
  const pst = document.getElementById('pill-stats'); if (pst) pst.onclick = () => { statusSub='stats'; render(); window.scrollTo(0,0); };
  const pl = document.getElementById('pill-log'); if (pl) pl.onclick = () => { statusSub='log'; render(); window.scrollTo(0,0); };
  const prv = document.getElementById('pill-review'); if (prv) prv.onclick = () => { statusSub='review'; render(); window.scrollTo(0,0); };
  const swr = document.getElementById('save-weekly-review');
  if (swr) swr.onclick = () => {
    const note = document.getElementById('weekly-review-note').value;
    if (!state.weeklyReviewNotes) state.weeklyReviewNotes = {};
    state.weeklyReviewNotes[weekStartDate()] = note;
    save();
    showToast('Weekly note saved', 'var(--ok)');
  };
  document.querySelectorAll('[data-basic]').forEach(el => {
    el.onchange = () => {
      const t = today();
      state.dailyBasics[t] = state.dailyBasics[t] || {};
      state.dailyBasics[t][el.dataset.basic] = el.checked;
      save();
    };
  });
  document.querySelectorAll('[data-fmode]').forEach(b => b.onclick = () => setFocusMode(b.dataset.fmode));
  const tstart = document.getElementById('timer-start'); if (tstart) tstart.onclick = startTimer;
  const tpause = document.getElementById('timer-pause'); if (tpause) tpause.onclick = pauseTimer;
  const treset = document.getElementById('timer-reset'); if (treset) treset.onclick = resetTimer;
  const fs = (id, key, parse) => { const el = document.getElementById(id); if (!el) return; el.onchange = () => { state.focusSettings[key] = parse(el.value); focusTimer.duration = focusDur(focusTimer.mode); if (!focusTimer.startedAt) focusTimer.remaining = focusTimer.duration; save(); }; };
  fs('fs-focus', 'focus', v => Math.max(5, Math.min(90, parseInt(v,10)||25)));
  fs('fs-short', 'short', v => Math.max(1, Math.min(30, parseInt(v,10)||5)));
  fs('fs-long', 'long', v => Math.max(5, Math.min(60, parseInt(v,10)||15)));
  const snd = document.getElementById('fs-sound'); if (snd) snd.onchange = () => { state.focusSettings.soundOn = snd.checked; save(); };
  const ahb = document.getElementById('add-habit-btn'); if (ahb) ahb.onclick = openAddHabitModal;
  document.querySelectorAll('[data-habit-add-lib]').forEach(el => {
    el.onclick = () => {
      const lib = HABIT_LIBRARY[+el.dataset.habitAddLib]; if (!lib) return;
      const linked = lib.skill ? (state.skills.find(s => s.subtype === lib.skill && s.active) || {}).id || null : null;
      addHabit(lib.name, lib.icon, linked);
    };
  });
  document.querySelectorAll('[data-habit-check]').forEach(el => { el.onclick = () => { const h = state.habits.find(x => x.id === el.dataset.habitCheck); if (h) toggleHabit(h); }; });
  document.querySelectorAll('[data-habit-archive]').forEach(el => { el.onclick = () => { const h = state.habits.find(x => x.id === el.dataset.habitArchive); if (h && confirm(`Archive "${h.name}"?`)) { h.archived = true; save(); } }; });
  document.querySelectorAll('[data-habit-delete]').forEach(el => { el.onclick = () => { const h = state.habits.find(x => x.id === el.dataset.habitDelete); if (!h) return; if (!confirm(`Delete "${h.name}"? This cannot be undone.`)) return; state.habits = state.habits.filter(x => x.id !== h.id); save(); }; });
  document.querySelectorAll('[data-mood]').forEach(el => { el.onclick = () => { document.querySelectorAll('[data-mood]').forEach(b => b.classList.remove('active')); el.classList.add('active'); }; });
  const rs = document.getElementById('reflect-save'); if (rs) rs.onclick = () => {
    const mood = document.querySelector('[data-mood].active');
    const grat = Array.from(document.querySelectorAll('[data-grat]')).map(el => el.value.trim());
    const text = document.getElementById('reflect-text').value;
    saveReflection({ mood: mood ? +mood.dataset.mood : undefined, gratitude: grat, text });
  };
  document.querySelectorAll('[data-more]').forEach(el => { el.onclick = () => { moreView = el.dataset.more; render(); window.scrollTo(0, 0); }; });
  document.querySelectorAll('[data-stat-test]').forEach(el => { el.onclick = () => openStatTestModal(el.dataset.statTest); });
  const asb = document.getElementById('add-skill-btn'); if (asb) asb.onclick = openAddSkillModal;
  document.querySelectorAll('[data-skill-card]').forEach(el => { el.onclick = () => { const s = state.skills.find(x => x.id === el.dataset.skillCard); if (s) openSkillDetailModal(s); }; });
  document.querySelectorAll('[data-eq]').forEach(el => {
    el.onchange = () => {
      state.equipment = state.equipment || [];
      const idx = state.equipment.indexOf(el.dataset.eq);
      if (el.checked && idx < 0) state.equipment.push(el.dataset.eq);
      if (!el.checked && idx >= 0) state.equipment.splice(idx, 1);
      save();
    };
  });
  document.querySelectorAll('[data-eqw]').forEach(el => { el.onchange = () => { state.equipmentWeights[el.dataset.eqw] = Math.round(fromDispW(parseFloat(el.value) || 0) * 100) / 100; save(); }; });
  const tbSel = document.querySelector('[data-obtb]'); if (tbSel) tbSel.onchange = () => { state.timeBudget = parseInt(tbSel.value, 10); save(); };
  const sn = document.getElementById('set-name'); if (sn) sn.onchange = () => { state.name = sn.value.trim(); save(); };
  const st = document.getElementById('set-telos'); if (st) st.onchange = () => { state.telos = st.value.trim(); save(); };
  const sp = document.getElementById('set-paused'); if (sp) sp.onchange = () => { state.paused = sp.checked; save(); };
  const be = document.getElementById('btn-export'); if (be) be.onclick = exportBackup;
  const bi = document.getElementById('btn-import'); if (bi) bi.onclick = importBackup;
  const br = document.getElementById('btn-reset');
  if (br) br.onclick = () => {
    if (!confirm('Reset everything? This deletes all your progress, photos and snapshots on this device. Export a backup first if you want to keep it.')) return;
    wipeAllData();
  };
  const mt = document.getElementById('mini-timer'); if (mt) mt.onclick = () => navTo('focus');
  document.querySelectorAll('[data-set-theme]').forEach(el => {
    el.onclick = () => { seasonPick(el.dataset.setTheme); };
  });
  document.querySelectorAll('[data-nudge-action]').forEach(el => {
    el.onclick = () => {
      const act = el.dataset.nudgeAction;
      if (act.startsWith('skill:')){
        const sid = act.slice(6);
        const sk = state.skills.find(x => x.id === sid);
        if (sk) openSkillDetailModal(sk);
      } else if (act === 'habits'){ navTo('habits'); }
      else if (act === 'quests'){ navTo('quests'); }
    };
  });
  const logSearchEl = document.getElementById('log-search');
  if (logSearchEl) logSearchEl.oninput = () => {
    logSearchQuery = logSearchEl.value;
    const c = document.getElementById('log-rows');
    if (c) c.innerHTML = renderLogRows();
  };
  const logRangeEl = document.getElementById('log-range');
  if (logRangeEl) logRangeEl.onchange = () => {
    logSearchRange = logRangeEl.value;
    const c = document.getElementById('log-rows');
    if (c) c.innerHTML = renderLogRows();
  };
}

/* ═══ STAT TEST MODAL ═══ */
function openStatTestModal(statKey){
  const spec = STAT_TESTS[statKey];
  const values = state.statTestValues[statKey] || {};
  const initial = computeStatFromInputs(statKey, values);
  const renderInput = (t) => {
    if (t.options){
      return `<div class="field"><label>${esc(t.label)}</label>
        <select data-stat-input="${t.id}">
          <option value="">— Not tested —</option>
          ${t.options.map(o => `<option value="${o.v}" ${String(values[t.id])===String(o.v)?'selected':''}>${esc(o.label)}</option>`).join('')}
        </select></div>`;
    }
    const pr = statKey === 'STR' ? (state.records || {})[t.id] : null;
    const prNote = pr && !t.variation ? `<span class="small dim" style="margin-left:6px">· best ever: ${pr}</span>` : '';
    return `<div class="stat-test-row">
      <label>${esc(t.label)}${prNote}</label>
      <input type="number" step="0.1" data-stat-input="${t.id}" value="${values[t.id] ?? ''}" placeholder="${t.unit}">
      <span class="tier" data-tier-for="${t.id}">${values[t.id] !== undefined && values[t.id] !== '' ? '→T'+valueToTier(parseFloat(values[t.id]), t.tiers) : ''}</span>
    </div>`;
  };
  const baseTests = spec.tests.filter(t => !t.variation);
  const varTests = spec.tests.filter(t => t.variation);
  const hasVarValues = varTests.some(t => values[t.id] !== undefined && values[t.id] !== '');
  const baseHtml = baseTests.map(renderInput).join('');
  const varHtml = varTests.map(renderInput).join('');
  const varSection = varTests.length ? `
    <details class="var-test-details" ${hasVarValues ? 'open' : ''}>
      <summary>Advanced variations (optional) — prove higher tiers directly</summary>
      <div style="padding-top:8px">${varHtml}</div>
    </details>` : '';
  const patternHint = statKey === 'STR' ? `<div class="notice" style="margin-bottom:12px;font-size:12px">Base tests set your starting tier. Advanced variations let you prove higher tiers directly — the system uses the highest tier per pattern (push, squat, pull, dip, core) and averages those for STR. Leave any test blank to skip it.</div>` : '';
  openModal(`
    <button class="back-btn" onclick="closeModal()">‹ Back</button>
    <h2>${statKey} · ${spec.label}</h2>
    <p class="small dim">${spec.note}</p>
    ${patternHint}
    <div class="card" style="padding:10px">${baseHtml}</div>
    ${varSection}
    <div class="notice ok" style="margin-top:12px">
      <div class="row between"><span>Computed ${statKey}</span><b class="mono" style="font-size:20px" id="live-stat">${initial.stat}</b></div>
      <div class="small dim" style="margin-top:4px">${initial.tests.length} test${initial.tests.length===1?'':'s'} filled. Blank fields are skipped.</div>
    </div>
    <div class="row" style="gap:8px;margin-top:16px">
      <button class="ghost" style="flex:1" onclick="closeModal()">Cancel</button>
      <button class="primary" style="flex:2" id="save-stat">Save</button>
    </div>
  `);
  document.querySelectorAll('[data-stat-input]').forEach(el => {
    el.oninput = el.onchange = () => {
      const id = el.dataset.statInput;
      const raw = el.value;
      values[id] = raw === '' ? '' : (isNaN(parseFloat(raw)) ? raw : parseFloat(raw));
      const t = spec.tests.find(x => x.id === id);
      const tierEl = document.querySelector(`[data-tier-for="${id}"]`);
      if (tierEl && t && t.tiers && raw !== '' && !isNaN(parseFloat(raw))){
        tierEl.textContent = '→T' + valueToTier(parseFloat(raw), t.tiers);
      } else if (tierEl) tierEl.textContent = '';
      document.getElementById('live-stat').textContent = computeStatFromInputs(statKey, values).stat;
    };
  });
  document.getElementById('save-stat').onclick = () => {
    state.statTestValues[statKey] = values;
    const statVal = computeStat(statKey);
    state.stats[statKey] = statVal;
    state.statDates[statKey] = today();
    if (!state.statTestHistory) state.statTestHistory = {};
    if (!state.statTestHistory[statKey]) state.statTestHistory[statKey] = [];
    const hist = state.statTestHistory[statKey];
    const cleanValues = {};
    Object.keys(values).forEach(k => {
      const v = values[k];
      if (v !== '' && v !== undefined && v !== null) cleanValues[k] = v;
    });
    const last = hist[hist.length - 1];
    const entry = { date: today(), values: cleanValues, stat: statVal };
    if (last && last.date === today()){
      hist[hist.length - 1] = entry;
    } else {
      hist.push(entry);
      if (hist.length > 50) state.statTestHistory[statKey] = hist.slice(-50);
    }
    if (statKey === 'STR'){
      if (!state.records) state.records = {};
      ['pushups', 'pullups', 'dips', 'squats', 'plank'].forEach(id => {
        const v = parseFloat(values[id]);
        if (!isNaN(v) && v > (state.records[id] || 0)) state.records[id] = v;
      });
    }
    closeModal();
    save();
  };
}

/* ═══ SKILL MODALS ═══ */
function applyPathChoice(s, config){
  const pc = config && config.pathChoice;
  if (pc === 'quest'){ s.customQuest = s.customQuest || 'Work on it for 30 minutes'; setPathMode(s, 'quest'); }
  else if (pc === 'custom'){ setPathMode(s, 'custom'); }
  return pc;
}
function openAddSkillModal(){
  openModal(`
    <button class="back-btn" onclick="closeModal()">‹ Back</button>
    <h2>Add skill</h2>
    ${skillPickerHtml('data-add-sug')}
    <div class="notice" style="margin-top:12px"><b>Coming later:</b> expansion packs with deeper paths for web development, mobile apps, game development, data science, freelancing, e-commerce, SaaS and engineering.</div>
  `);
  document.querySelectorAll('[data-add-sug]').forEach(el => {
    el.onclick = () => {
      const [sugId, opt] = el.dataset.addSug.split('|');
      const sug = SKILL_SUGGESTIONS.find(s => s.id === sugId);
      if (!sug) return;
      openSkillConfigModal(sug, opt, (config) => {
        const s = makeSkillFromTemplate(sug, opt, config);
        if (s.type !== 'workout' && focusCount() >= SOFT_FOCUS){ s.mode = 'maintain'; setTimeout(() => showToast('Added as Maintain \u2014 you already have ' + SOFT_FOCUS + ' focus skills. Change it in the skill.', 'var(--accent)'), 300); }
        state.skills.push(s);
        const pc = applyPathChoice(s, config);
        closeModal(); save();
        if (pc === 'custom') openPathEditor(s, true);
      });
    };
  });
}
function openSkillConfigModal(sug, detail, onSave){
  const sub = sug.subtype;
  const isWorkoutDetail = sub === 'fitness' && ['Calisthenics','Weightlifting','Running','Walking','Cycling','Swimming','Yoga','Pilates','Mixed fitness'].includes(detail);
  let body = '';
  const config = {};
  const workoutDays = new Set([1,3,5]);
  if ((sub === 'custom' && detail === 'Other') || sub === 'business' || sub === 'coding' || (sub === 'study' && detail === 'Other subject')){
    const req = sub === 'custom';
    const ph = sub === 'business' ? 'e.g. Candle shop, YouTube channel, Freelance design' : sub === 'coding' ? 'e.g. Portfolio site, Budget app' : sub === 'study' ? 'e.g. Biology, Accounting, Spanish history' : 'e.g. Knitting, Skateboarding, Chess club';
    body = `<div class="field"><label>${req ? 'What is it called?' : 'Name it (optional)'}</label><input id="cfg-custom-name" maxlength="40" placeholder="${ph}"><div class="small dim" style="margin-top:6px">${req ? '' : 'Working on more than one? Give each its own name. Your daily quests will use it, and you can rename it any time from the skill page.'}</div></div>`;
  } else if (sub === 'fitness' && ['Walking','Cycling','Swimming'].includes(detail)){
    body = `<p class="small dim">No equipment needed. Your plan starts short and grows gently as you log sessions.</p>`;
  } else if (sub === 'fitness' && detail === 'Weightlifting'){
    body = `
      <div class="field"><label>Equipment you have</label>
        <label style="display:flex;align-items:center;gap:8px;padding:4px 0"><input type="checkbox" data-eq-check="barbell"> Barbell + plates</label>
        <label style="display:flex;align-items:center;gap:8px;padding:4px 0"><input type="checkbox" data-eq-check="dumbbells"> Dumbbells</label>
        <label style="display:flex;align-items:center;gap:8px;padding:4px 0"><input type="checkbox" data-eq-check="kettlebell"> Kettlebell</label>
        <label style="display:flex;align-items:center;gap:8px;padding:4px 0"><input type="checkbox" data-eq-check="bench"> Bench</label>
        <label style="display:flex;align-items:center;gap:8px;padding:4px 0"><input type="checkbox" data-eq-check="rack"> Squat rack</label>
        <label style="display:flex;align-items:center;gap:8px;padding:4px 0"><input type="checkbox" data-eq-check="pullup_bar"> Pullup bar</label>
      </div>
      <div class="field"><label>Preferred lifts (comma separated)</label>
        <input id="cfg-lifts" value="Squat, Deadlift, Bench press" placeholder="Squat, Deadlift, Bench press"></div>
      <div class="field"><label>Working weights for each lift (${wUnit()})</label>
        <p class="small dim" style="margin-bottom:8px">Enter the weight you can do 5 clean reps with. Leave blank to leave weight out.</p>
        <div id="cfg-weight-rows"></div>
      </div>`;
  } else if (sub === 'fitness' && detail === 'Running'){
    body = `
      <div class="field"><label>Target</label>
        <select id="cfg-target">
          <option value="5k">5K</option><option value="10k">10K</option>
          <option value="half">Half marathon</option><option value="marathon">Marathon</option>
          <option value="fitness">General fitness</option>
        </select></div>
      <div class="field"><label>Current longest run</label>
        <select id="cfg-current">
          <option>Under 1K</option><option>1–3K</option><option>3–5K</option><option>5–10K</option><option>10K+</option>
        </select></div>
      <div class="field"><label>Current easy pace (per km)</label>
        <select id="cfg-pace">
          <option>7+ min</option><option>6–7 min</option><option>5–6 min</option><option>Under 5 min</option>
        </select></div>`;
  } else if (sub === 'fitness' && (detail === 'Yoga' || detail === 'Pilates')){
    body = `<div class="field"><label style="display:flex;align-items:center;gap:8px;padding:4px 0"><input type="checkbox" data-eq-check="mat"> I have a mat</label></div>`;
  } else if (sub === 'fitness'){
    body = `
      <div class="field"><label>Equipment you have</label>
        <label style="display:flex;align-items:center;gap:8px;padding:4px 0"><input type="checkbox" data-eq-check="pullup_bar"> Pullup bar</label>
        <label style="display:flex;align-items:center;gap:8px;padding:4px 0"><input type="checkbox" data-eq-check="dip_bars"> Dip bars</label>
        <label style="display:flex;align-items:center;gap:8px;padding:4px 0"><input type="checkbox" data-eq-check="rings"> Rings</label>
        <label style="display:flex;align-items:center;gap:8px;padding:4px 0"><input type="checkbox" data-eq-check="bands"> Resistance bands</label>
        <label style="display:flex;align-items:center;gap:8px;padding:4px 0"><input type="checkbox" data-eq-check="mat"> Mat</label>
      </div>`;
  }
  if (isWorkoutDetail){
    const defGoal = defaultGoalFor(detail);
    body += `
      <div class="field" style="margin-top:8px;padding-top:12px;border-top:1px solid var(--line)">
        <label>Primary goal</label>
        <select id="cfg-goal">
          <option value="strength" ${defGoal==='strength'?'selected':''}>Strength — 3–6 reps, heavy, 2–3 min rest</option>
          <option value="hypertrophy" ${defGoal==='hypertrophy'?'selected':''}>Muscle growth — 8–12 reps, 60–90 s rest</option>
          <option value="endurance" ${defGoal==='endurance'?'selected':''}>Endurance — 15–25 reps, 30–60 s rest</option>
          <option value="general" ${defGoal==='general'?'selected':''}>General fitness — 8–12 reps, balanced</option>
        </select>
        <p class="small dim" style="margin-top:6px" id="cfg-goal-desc">${FITNESS_GOALS[defGoal].desc}</p>
      </div>
      <div class="field">
        <label>Workout days</label>
        <div class="day-picker" id="cfg-workout-days">
          ${[0,1,2,3,4,5,6].map(d => `<button type="button" class="${[1,3,5].includes(d)?'primary':'ghost'}" data-cfg-day="${d}">${dayShort(d)}</button>`).join('')}
        </div>
        <p class="small dim" style="margin-top:8px">Rest days matter. 3–4 days/week works for most people. Do not train every day.</p>
      </div>
      <div class="field">
        <label>Attempt day (optional)</label>
        <select id="cfg-attempt-day">
          <option value="">None</option>
          ${[0,1,2,3,4,5,6].map(d => `<option value="${d}">${dayShort(d)}</option>`).join('')}
        </select>
        <p class="small dim" style="margin-top:4px">One day a week to test your max. Picks up attempt quest.</p>
      </div>
      <label style="display:flex;align-items:center;gap:8px;padding:4px 0"><input type="checkbox" id="cfg-cardio"> Add light cardio on off days</label>
    `;
  }
  if (sub !== 'fitness'){
    body += `<div class="field" style="margin-top:10px"><label>Milestones</label><select id="cfg-path"><option value="guided">Guided \u2014 ready-made milestones</option><option value="custom">My path \u2014 write my own 10 milestones</option><option value="quest">Quest only \u2014 no milestones, one daily quest</option></select><div class="small dim" style="margin-top:6px">You can change this any time from the skill page.</div></div>`;
  }
  openModal(`
    <button class="back-btn" onclick="closeModal()">‹ Cancel</button>
    <h2>Configure "${esc(detail || sug.label)}"</h2>
    ${body || '<p class="small dim">No extra setup needed. You can configure this later from Skills.</p>'}
    <div class="row" style="gap:8px;margin-top:16px">
      <button class="ghost" style="flex:1" onclick="closeModal()">Cancel</button>
      <button class="primary" style="flex:2" id="cfg-save">Add</button>
    </div>
  `);
  const goalSel = document.getElementById('cfg-goal');
  if (goalSel) goalSel.onchange = () => {
    const desc = document.getElementById('cfg-goal-desc');
    if (desc) desc.textContent = (FITNESS_GOALS[goalSel.value] || FITNESS_GOALS.general).desc;
  };
  if (isWorkoutDetail){
    document.querySelectorAll('[data-cfg-day]').forEach(btn => {
      btn.onclick = () => {
        const d = parseInt(btn.dataset.cfgDay, 10);
        if (workoutDays.has(d)) workoutDays.delete(d);
        else workoutDays.add(d);
        btn.classList.toggle('primary', workoutDays.has(d));
        btn.classList.toggle('ghost', !workoutDays.has(d));
      };
    });
  }
  const updateWeightRows = () => {
    const liftsInput = document.getElementById('cfg-lifts');
    if (!liftsInput) return;
    const lifts = liftsInput.value.split(',').map(s => s.trim()).filter(Boolean);
    const container = document.getElementById('cfg-weight-rows');
    if (!container) return;
    container.innerHTML = lifts.map(l => `
      <div class="row" style="margin-bottom:6px;gap:8px">
        <span style="flex:1;font-size:13px">${esc(l)}</span>
        <input type="number" step="2.5" min="0" data-cfg-lift="${esc(l)}" placeholder="${wUnit()}" style="width:80px;min-height:34px;padding:4px 8px;font-size:13px">
      </div>`).join('');
  };
  const liftsInput = document.getElementById('cfg-lifts');
  if (liftsInput) liftsInput.oninput = updateWeightRows;
  updateWeightRows();
  document.getElementById('cfg-save').onclick = () => {
    const pcs = document.getElementById('cfg-path'); if (pcs) config.pathChoice = pcs.value;
    const equipChecks = {};
    document.querySelectorAll('[data-eq-check]').forEach(el => { if (el.checked) equipChecks[el.dataset.eqCheck] = true; });
    if (Object.keys(equipChecks).length) config.equipment = Object.keys(equipChecks);
    const liftsVal = document.getElementById('cfg-lifts');
    if (liftsVal){
      const lifts = liftsVal.value.split(',').map(s => s.trim()).filter(Boolean);
      config.lifts = lifts;
      config.weights = {};
      document.querySelectorAll('[data-cfg-lift]').forEach(el => {
        const w = parseFloat(el.value);
        if (!isNaN(w) && w > 0) config.weights[el.dataset.cfgLift.toLowerCase().replace(/\s+/g,'_')] = Math.round(fromDispW(w) * 100) / 100;
      });
    }
    const tgt = document.getElementById('cfg-target'); if (tgt) config.target = tgt.value;
    const cn = document.getElementById('cfg-custom-name'); if (cn && cn.value.trim()) config.customName = cn.value.trim();
    const cur = document.getElementById('cfg-current'); if (cur) config.current = cur.value;
    const pace = document.getElementById('cfg-pace'); if (pace) config.pace = pace.value;
    const gs = document.getElementById('cfg-goal'); if (gs) config.goal = gs.value;
    if (isWorkoutDetail){
      config.workoutDays = Array.from(workoutDays).sort((a,b) => a - b);
      const attVal = document.getElementById('cfg-attempt-day').value;
      config.attemptDay = attVal === '' ? null : parseInt(attVal, 10);
      config.cardioEnabled = document.getElementById('cfg-cardio').checked;
    }
    if (config.equipment){
      state.equipment = state.equipment || [];
      config.equipment.forEach(id => { if (!state.equipment.includes(id)) state.equipment.push(id); });
    }
    onSave(config);
  };
}
function openSkillDetailModal(skill){
  const done = skill.ladderDone || [];
  const curLvl = skill.level;
  const curRank = rankOf(curLvl);
  const rankRows = RANK_LEVELS.map(r => {
    const reached = curLvl >= r.level;
    const isCurrent = curRank === r.rank;
    return `<div class="rank-step ${reached?'done':''} ${isCurrent?'current':''}"><span class="r">${r.rank}</span><span class="l">Lv ${r.level}</span></div>`;
  }).join('');
  const nextRank = RANK_LEVELS.find(r => r.level > curLvl);
  const rankProgress = nextRank ? Math.round((curLvl / nextRank.level) * 100) : 100;
  const levelAfter = [];
  let cumXp = 0;
  for (let i = 0; i < skill.ladder.length; i++){
    cumXp += milestoneSkillXP(skill, i);
    let lv = 1, xp = cumXp;
    while (lv < 50 && xp >= skillXpForLevel(lv)){ xp -= skillXpForLevel(lv); lv++; }
    levelAfter.push(lv);
  }
  const rows = skill.ladder.map((m, i) => {
    const isDone = done.includes(i);
    const isCur = !isDone && i === currentMilestoneIdx(skill);
    const cls = isDone ? 'below' : isCur ? 'current' : '';
    const prevLv = i === 0 ? 1 : levelAfter[i-1];
    const thisLv = levelAfter[i];
    const prevRank = rankOf(prevLv), thisRank = rankOf(thisLv);
    const gate = skill.ladderKind === 'custom' ? CUSTOM_GATES[i] : null;
    const crosses = skill.ladderKind === 'custom' ? !!gate : thisRank !== prevRank;
    const autoTag = isDone && skill.ladderAuto && skill.ladderAuto[i] ? ' <span class="small dim">(auto)</span>' : '';
    return `<div class="tier-row ${cls}" data-ms="${skill.id}|${i}">
      <div class="chk ${isDone?'done':''}" style="width:20px;height:20px;font-size:12px">${isDone?'\u2713':''}</div>
      <div class="tier-desc">${esc(m)}${autoTag} ${crosses?`<span class="skill-title" style="margin-left:6px">→ Rank ${gate ? gate.rank : thisRank}</span>`:''}</div>
    </div>`;
  }).join('');
  const isWorkout = skill.type === 'workout' && skill.plan;
  const goal = isWorkout ? goalOf(skill) : null;
  const goalSection = isWorkout && !['Yoga','Pilates'].includes(skill.detail) ? `
    <div class="card">
      <div class="small dim" style="margin-bottom:8px;text-transform:uppercase;letter-spacing:.1em">Primary goal</div>
      <select data-m-goal>
        ${Object.keys(FITNESS_GOALS).map(k => `<option value="${k}" ${(skill.config.goal||'general')===k?'selected':''}>${FITNESS_GOALS[k].label}</option>`).join('')}
      </select>
      <div class="small dim" style="margin-top:8px">${esc(goal.desc)}</div>
      <div class="small dim" style="margin-top:6px">Rest between sets: ${esc(goal.rest)}</div>
    </div>
  ` : '';
  const scheduleSection = isWorkout ? `
    <div class="card">
      <div class="small dim" style="margin-bottom:8px;text-transform:uppercase;letter-spacing:.1em">Workout schedule</div>
      <div class="day-picker">
        ${[0,1,2,3,4,5,6].map(d => {
          const on = (skill.plan.workoutDays||[]).includes(d);
          return `<button type="button" class="${on?'primary':'ghost'}" data-mday="${d}">${dayShort(d)}</button>`;
        }).join('')}
      </div>
      <div class="field" style="margin-top:12px">
        <label>Attempt day (optional)</label>
        <select data-m-attempt>
          <option value="">None</option>
          ${[0,1,2,3,4,5,6].map(d => `<option value="${d}" ${skill.plan.attemptDay===d?'selected':''}>${dayShort(d)}</option>`).join('')}
        </select>
      </div>
      <label style="display:flex;align-items:center;gap:8px;padding:4px 0;margin-top:6px"><input type="checkbox" data-m-cardio ${skill.plan.cardioEnabled?'checked':''}> Light cardio on off days</label>
      <div class="small dim" style="margin-top:8px">Currently: ${(skill.plan.workoutDays||[]).map(dayShort).join(' ') || 'no days'}${skill.plan.attemptDay !== null && skill.plan.attemptDay !== undefined ? ` · test ${dayShort(skill.plan.attemptDay)}` : ''}${skill.plan.cardioEnabled?' · cardio':''}</div>
    </div>
  ` : '';
  const modeSection = !isWorkout ? `
    <div class="card">
      <div class="small dim" style="margin-bottom:8px;text-transform:uppercase;letter-spacing:.1em">Mode</div>
      <div class="seg-row" style="grid-template-columns:1fr 1fr;margin-bottom:8px">
        <button class="seg ${skillMode(skill) === 'focus' ? 'on' : ''}" data-skillmode="${skill.id}|focus">Focus</button>
        <button class="seg ${skillMode(skill) === 'maintain' ? 'on' : ''}" data-skillmode="${skill.id}|maintain">Maintain</button>
      </div>
      <div class="small dim">Focus gives you the full daily routine. Maintain gives one short quest on Mon, Wed and Fri to keep the skill warm without crowding your day.</div>
    </div>` : '';
  const restSection = !isWorkout ? `
    <div class="card">
      <div class="small dim" style="margin-bottom:8px;text-transform:uppercase;letter-spacing:.1em">Rest days (optional)</div>
      <div class="day-picker">${[0,1,2,3,4,5,6].map(d => { const on = ((skill.config && skill.config.restDays) || []).includes(d); return `<button type="button" class="${on ? 'primary' : 'ghost'}" data-restday="${skill.id}|${d}">${dayShort(d)}</button>`; }).join('')}</div>
      <div class="small dim" style="margin-top:8px">On rest days this skill shows a rest quest instead of practice.</div>
    </div>` : '';
  const planDisplay = isWorkout ? `
    <div class="card">
      <div class="small dim" style="margin-bottom:8px;text-transform:uppercase;letter-spacing:.1em">Current plan</div>
      <div style="font-size:13px;line-height:1.8">
        ${deriveExercisesForSkill(skill).map(e => `<div class="row between"><span>${esc(e.name)}</span><span class="mono" style="color:var(--accent)">${e.sets} × ${e.reps}${e.unit==='sec'?'s':''}</span></div>`).join('')}
      </div>
      <div class="small dim" style="margin-top:8px">Derived from your per-pattern tiers. Advanced variations override the base test for that pattern. Isometric holds are included 3×/week for tendon health.</div>
    </div>
  ` : '';
  const pm = skill.pathMode || 'guided';
  const pathDesc = pm === 'custom' ? 'Ten milestones you wrote yourself. Milestones 2, 4, 6, 8 and 10 are rank gates (D, C, B, A, S).' : pm === 'quest' ? 'No milestones. One daily quest that you write yourself, worth 8 XP.' : 'Ready-made milestones for this skill.';
  const pathSection = skill.type === 'standard' ? `<div class="card">
    <div class="small dim" style="margin-bottom:8px;text-transform:uppercase;letter-spacing:.1em">Milestones</div>
    <div class="row" style="gap:6px">${[['guided','Guided'],['custom','My path'],['quest','Quest only']].map(p => `<button type="button" class="sm ${pm === p[0] ? 'primary' : 'ghost'}" style="flex:1" data-path="${p[0]}">${p[1]}</button>`).join('')}</div>
    <div class="small dim" style="margin-top:8px">${pathDesc}</div>
    ${pm === 'custom' ? `<button type="button" class="sm ghost" style="margin-top:8px;width:100%" data-path-edit>Edit my milestones</button>` : ''}
    ${pm === 'custom' || pm === 'quest' ? `<div class="field" style="margin-top:10px"><label>${pm === 'quest' ? 'Daily quest' : 'Daily quest (optional)'}</label><input data-m-quest maxlength="80" value="${esc(skill.customQuest || '')}" placeholder="${pm === 'quest' ? 'e.g. 30 min on the game' : 'Blank = work toward your current milestone'}"></div>` : ''}
  </div>` : '';
  openModal(`
    <button class="back-btn" onclick="closeModal()">‹ Back</button>
    <h2>${esc(skill.name)}</h2>
    <div class="field" style="margin-bottom:10px"><label>Name</label><input data-m-name maxlength="40" value="${esc(skill.name)}"><div class="small dim" style="margin-top:4px">Renaming also changes how this skill appears in your daily quests.</div></div>
    <div class="row between" style="margin-bottom:12px">
      <span class="small dim">${curRank} · Lv ${curLvl} · XP ${skill.xp}/${skillXpForLevel(skill.level)}</span>
      <span class="small dim">${done.length}/${skill.ladder.length}</span>
    </div>
    ${goalSection}
    ${scheduleSection}
    ${modeSection}
    ${pathSection}
    ${restSection}
    ${planDisplay}
    <div style="margin-bottom:10px">
      <div class="small dim" style="margin-bottom:6px">Rank roadmap</div>
      <div class="rank-roadmap">${rankRows}</div>
      ${nextRank?`<div class="small dim" style="margin-top:8px">Progress to Rank ${nextRank.rank}: ${curLvl}/${nextRank.level}</div>`:''}
      <div class="bar" style="margin-top:6px"><i style="width:${rankProgress}%"></i></div>
    </div>
    ${pm === 'quest' ? '<div class="card"><div class="small dim">Milestones are off for this skill. Your milestones and progress are kept if you switch back.</div></div>' : `<div style="margin-top:14px"><div class="small dim" style="margin-bottom:6px">Milestones — tap to tick/untick. Untick fully reverses XP and skill level. ${skill.ladderKind === 'custom' ? 'Rank gates move you straight to that rank.' : 'Fitness goals auto-tick from your workouts.'}</div></div>
    <div class="card" style="padding:8px">${rows}</div>`}
    <div class="row" style="gap:8px;margin-top:12px">
      ${!isLocked() ? `<button class="sm ghost" style="flex:1" id="toggle-park">${skill.active?'Park':'Activate'}</button>
      <button class="sm ghost danger" style="flex:1" id="delete-skill">Delete</button>` : `<span class="small dim">Locked by commitment.</span>`}
    </div>
  `);
  document.querySelectorAll('[data-path]').forEach(b => { b.onclick = () => {
    const mode = b.dataset.path;
    if (mode === (skill.pathMode || 'guided')) return;
    if (mode === 'custom' && (skill.ladderKind || 'guided') !== 'custom' && !(skill.stash && skill.stash.custom)){ openPathEditor(skill, true); return; }
    setPathMode(skill, mode);
    if (mode === 'quest' && !skill.customQuest) skill.customQuest = 'Work on it for 30 minutes';
    save(); openSkillDetailModal(skill);
  }; });
  const pEdit = document.querySelector('[data-path-edit]');
  if (pEdit) pEdit.onclick = () => openPathEditor(skill, false);
  const mQuest = document.querySelector('[data-m-quest]');
  if (mQuest) mQuest.onchange = () => { skill.customQuest = mQuest.value.trim(); skill.milestoneQuests = {}; save(); };
  const mName = document.querySelector('[data-m-name]');
  if (mName) mName.onchange = () => {
    const v = mName.value.trim();
    if (!v){ mName.value = skill.name; return; }
    skill.name = v;
    save();
    const h = document.querySelector('#modal h2'); if (h) h.textContent = v;
    showToast('Renamed to ' + v, 'var(--accent)');
  };
  const mGoal = document.querySelector('[data-m-goal]');
  if (mGoal) mGoal.onchange = () => {
    skill.config.goal = mGoal.value;
    save();
    openSkillDetailModal(skill);
  };
  document.querySelectorAll('[data-mday]').forEach(btn => {
    btn.onclick = () => {
      const d = parseInt(btn.dataset.mday, 10);
      skill.plan.workoutDays = skill.plan.workoutDays || [];
      const idx = skill.plan.workoutDays.indexOf(d);
      if (idx >= 0) skill.plan.workoutDays.splice(idx, 1);
      else skill.plan.workoutDays.push(d);
      skill.plan.workoutDays.sort((a,b) => a - b);
      save();
      openSkillDetailModal(skill);
    };
  });
  const mAttempt = document.querySelector('[data-m-attempt]');
  if (mAttempt) mAttempt.onchange = () => {
    skill.plan.attemptDay = mAttempt.value === '' ? null : parseInt(mAttempt.value, 10);
    save();
    openSkillDetailModal(skill);
  };
  const mCardio = document.querySelector('[data-m-cardio]');
  if (mCardio) mCardio.onchange = () => {
    skill.plan.cardioEnabled = mCardio.checked;
    save();
    openSkillDetailModal(skill);
  };
  document.querySelectorAll('[data-ms]').forEach(el => {
    el.onclick = () => {
      const [sid, i] = el.dataset.ms.split('|');
      const sk = state.skills.find(x => x.id === sid);
      if (!sk) return;
      const idx = +i;
      if ((sk.ladderDone||[]).includes(idx)){
        untickLadderMilestone(sk, idx);
      } else {
        const ticked = tickLadderMilestone(sk, idx);
        if (sk.ladderAuto) delete sk.ladderAuto[idx];
        if (ticked){
          const xpGained = milestoneSkillXP(sk, idx);
          showMilestoneCelebration(sk.ladder[idx], xpGained);
        }
      }
      save(); openSkillDetailModal(sk);
    };
  });
  const tp = document.getElementById('toggle-park'); if (tp) tp.onclick = () => {
    if (skill.active && activeSkills().length <= 1) return alert('Cannot park only active skill.');
    skill.active = !skill.active; closeModal(); save();
  };
  const ds = document.getElementById('delete-skill'); if (ds) ds.onclick = () => {
    if (!confirm(`Delete "${skill.name}"?`)) return;
    state.skills = state.skills.filter(s => s.id !== skill.id);
    closeModal(); save();
  };
}
function openAddHabitModal(){
  openModal(`
    <button class="back-btn" onclick="closeModal()">‹ Cancel</button>
    <h2>New habit</h2>
    <div class="field"><label>Name</label><input id="new-habit-name" placeholder="e.g. Read 10 pages" maxlength="60"></div>
    <div class="field"><label>How often?</label><select id="new-habit-freq"><option value="7">Every day</option><option value="6">6 times a week</option><option value="5">5 times a week</option><option value="4">4 times a week</option><option value="3">3 times a week</option><option value="2">2 times a week</option><option value="1">Once a week</option></select></div>
    <div class="field"><label>When? (your cue)</label><input id="new-habit-cue" placeholder="e.g. After breakfast, at my desk" maxlength="80"></div>
    <div class="field"><label>Link to skill (optional)</label>
      <select id="new-habit-skill"><option value="">None</option>${state.skills.filter(s => s.active).map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}</select>
    </div>
    <div class="row" style="gap:8px;margin-top:16px">
      <button class="ghost" style="flex:1" onclick="closeModal()">Cancel</button>
      <button class="primary" style="flex:2" id="new-habit-add">Add</button>
    </div>
  `);
  document.getElementById('new-habit-add').onclick = () => {
    const n = document.getElementById('new-habit-name').value.trim();
    if (!n) return;
    addHabit(n, '\u2728', document.getElementById('new-habit-skill').value || null, document.getElementById('new-habit-cue').value.trim(), parseInt(document.getElementById('new-habit-freq').value, 10) || 7);
    closeModal();
  };
}


/* ═══ CALENDAR REMINDERS (.ics) ═══ */
function icsDate(d, time){ return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${time.replace(':', '')}00`; }
function downloadIcs(time){
  const codes = ['SU','MO','TU','WE','TH','FR','SA'];
  const ev = [];
  const nextOn = (dows) => { const d = new Date(); for (let i = 0; i < 7; i++){ if (dows.includes(d.getDay())) break; d.setDate(d.getDate() + 1); } return d; };
  const mk = (title, byday, start, rrule, desc) => `BEGIN:VEVENT\r\nUID:${newId()}@the-system\r\nDTSTAMP:${icsDate(new Date(), '00:00')}\r\nDTSTART:${icsDate(start, time)}\r\nDURATION:PT30M\r\nRRULE:${rrule}\r\nSUMMARY:${title.replace(/[,;\n]/g, ' ')}\r\nDESCRIPTION:${(desc || '').replace(/[,;\n]/g, ' ')}\r\nBEGIN:VALARM\r\nTRIGGER:PT0M\r\nACTION:DISPLAY\r\nDESCRIPTION:${title.replace(/[,;\n]/g, ' ')}\r\nEND:VALARM\r\nEND:VEVENT`;
  (state.skills || []).filter(s => s.active && s.type === 'workout' && s.plan && (s.plan.workoutDays || []).length).forEach(s => {
    const days = s.plan.workoutDays.slice().sort();
    ev.push(mk(`${s.name} workout`, days, nextOn(days), 'FREQ=WEEKLY;BYDAY=' + days.map(d => codes[d]).join(','), 'Open The System and do today\u2019s workout.'));
  });
  (state.skills || []).filter(s => s.active && s.type !== 'workout').forEach(s => {
    ev.push(mk(`${s.name} practice`, [], new Date(), 'FREQ=DAILY', 'Do today\u2019s quest in The System.'));
  });
  (state.habits || []).filter(h => !h.archived && h.cue).forEach(h => {
    ev.push(mk(`${h.name} (${h.cue})`, [], new Date(), 'FREQ=DAILY', h.cue));
  });
  if (!ev.length){ showToast('Nothing to schedule yet', 'var(--dim)'); return; }
  const body = `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//The System//EN\r\nCALSCALE:GREGORIAN\r\n${ev.join('\r\n')}\r\nEND:VCALENDAR`;
  const blob = new Blob([body], { type: 'text/calendar' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = 'the-system-reminders.ics'; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}


/* ═══ ACCESSIBILITY ═══ */
const A11Y_SEL = '.menu-item,.pill-btn,.theme-btn,.tier-row,.skill-row,[data-title],[data-quest-open],[data-more],[data-stat-test],[data-skill-card],.nudge-row,.mini-timer,[data-habit-add-lib],.mood-btn,.route-toggle';
function a11yPass(){
  document.querySelectorAll(A11Y_SEL).forEach(el => {
    if (el.tagName === 'BUTTON' || el.tagName === 'INPUT') return;
    if (!el.hasAttribute('role')) el.setAttribute('role', 'button');
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '0');
  });
  document.querySelectorAll('[data-quest-chk]').forEach(el => {
    el.setAttribute('role', 'checkbox'); el.setAttribute('tabindex', '0');
    el.setAttribute('aria-checked', el.classList.contains('done') ? 'true' : 'false');
    el.setAttribute('aria-label', 'Mark quest complete');
  });
  document.querySelectorAll('.modal').forEach(m => { m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); if (!m.hasAttribute('tabindex')) m.setAttribute('tabindex', '-1'); });
  const ps = document.getElementById('persist-state');
  if (ps && navigator.storage && navigator.storage.persisted) navigator.storage.persisted().then(p => { const e = document.getElementById('persist-state'); if (e) e.textContent = p ? 'Yes' : 'Not guaranteed'; }).catch(() => {});
}
document.addEventListener('keydown', function(e){
  if (e.key === 'Escape'){ const m = document.getElementById('modal'); if (m && m.innerHTML.trim()){ try { stopRestTimer(); stopMetro(); stopTuner(); stopMed(); } catch(_){} closeModal(); } return; }
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const el = e.target;
  if (!el || !el.getAttribute || el.tagName === 'BUTTON' || el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.tagName === 'A') return;
  const r = el.getAttribute('role');
  if (r === 'button' || r === 'checkbox'){ e.preventDefault(); el.click(); }
});
new MutationObserver(() => { if (!window.__a11yQ){ window.__a11yQ = true; requestAnimationFrame(() => { window.__a11yQ = false; a11yPass(); }); } })
  .observe(document.documentElement, { childList: true, subtree: true });

/* ═══ AUTOMATIC SNAPSHOTS ═══ */
function compactOldQuests(){
  try {
    const cutoff = dateOffset(-180);
    Object.keys(state.quests || {}).forEach(d => {
      const v = state.quests[d];
      if (d < cutoff && v && v._n === undefined){ state.quests[d] = { _n: Object.keys(v).length }; }
    });
  } catch(e){}
}
function takeSnapshot(){
  try {
    const raw = localStorage.getItem(KEY); if (!raw) return;
    let arr = []; try { arr = JSON.parse(localStorage.getItem(SNAP_KEY) || '[]'); } catch(e){}
    if (arr.length && arr[0].d === today()) return;
    const keep = raw.length < 400000 ? 3 : raw.length < 900000 ? 2 : raw.length < 1600000 ? 1 : 0;
    if (!keep){ localStorage.removeItem(SNAP_KEY); return; }
    arr.unshift({ d: today(), raw });
    arr = arr.slice(0, keep);
    localStorage.setItem(SNAP_KEY, JSON.stringify(arr));
  } catch(e){ try { localStorage.removeItem(SNAP_KEY); } catch(_){} }
}
function snapshotList(){ try { return JSON.parse(localStorage.getItem(SNAP_KEY) || '[]'); } catch(e){ return []; } }
function restoreSnapshot(i){
  const s = snapshotList()[i]; if (!s) return;
  if (!confirm('Restore the snapshot from ' + fmtDate(s.d) + '? Your current data will be replaced.')) return;
  try {
    localStorage.setItem(KEY, s.raw);
    localStorage.setItem('the-system-post-import', '1');
  } catch(e){ showToast('Could not restore: the device storage is full or blocked', 'var(--danger)'); return; }
  location.reload();
}


/* ═══ START SCREEN ═══ */
function showStartScreen(){
  if (ap().splash === false || document.getElementById('start-screen')) return;
  const returning = !!state.onboarded;
  const lvl = computePlayerLevel();
  const sub = returning ? `Level ${lvl} \u00B7 Rank ${rankOf(lvl)}${state.streak ? ' \u00B7 ' + state.streak + '-day streak' : ''}` : '';
  const el = document.createElement('div');
  el.id = 'start-screen'; el.className = 'start-screen'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'The System start screen');
  el.innerHTML = `<div class="start-inner"><div class="start-mark"></div><h1 class="start-title">The System</h1>
    <div class="start-tag">Your progress belongs to you.</div>
    ${sub ? `<div class="start-sub mono">${esc(sub)}</div>` : ''}
    <button class="primary start-btn" id="start-go">${returning ? 'Continue' : 'Start'}</button>
    ${returning ? '' : '<button class="ghost start-alt" id="start-import">Import backup</button>'}</div>
    <div class="start-ver small dim">v${APP_VERSION}</div>`;
  const sk = effectiveThemeKey();
  if (SEASON_DEFS[sk]){
    document.documentElement.classList.add('has-start');
    el.classList.add('seasonal');
    el.style.background = `linear-gradient(180deg, ${SEASON_DEFS[sk].sky[0]}, ${SEASON_DEFS[sk].sky[1]})`;
    el.style.justifyContent = 'flex-start'; el.style.paddingTop = '17vh';
  }
  document.body.appendChild(el);
  const go = document.getElementById('start-go');
  go.onclick = () => { el.classList.add('out'); setTimeout(() => { el.remove(); document.documentElement.classList.remove('has-start'); }, 320); setTimeout(announceSeason, 500); };
  const imp = document.getElementById('start-import'); if (imp) imp.onclick = importBackup;
  try { go.focus({ preventScroll: true }); } catch(e){}
}

/* ═══ PIN LOCK ═══ */
function lockConfig(){ try { return JSON.parse(localStorage.getItem(LOCK_KEY) || 'null'); } catch(e){ return null; } }
async function hashPin(pin, salt){
  const data = new TextEncoder().encode(salt + ':' + pin);
  if (window.crypto && crypto.subtle){
    const h = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(h)).map(b => b.toString(16).padStart(2, '0')).join('');
  }
  let h = 2166136261; for (const b of data){ h ^= b; h = Math.imul(h, 16777619); }
  return 'f' + (h >>> 0).toString(16);
}
function showLock(){
  const cfg = lockConfig();
  if (!cfg || document.getElementById('lock-screen')) return;
  const el = document.createElement('div');
  el.id = 'lock-screen'; el.className = 'lock-screen'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'App locked');
  el.innerHTML = `<h1>The System</h1><div class="small dim" id="lock-msg">Enter your PIN</div><div class="lock-dots" id="lock-dots"></div>
    <div class="lock-pad">${[1,2,3,4,5,6,7,8,9].map(n => `<button data-k="${n}">${n}</button>`).join('')}<button data-k="x" aria-label="Delete">\u232B</button><button data-k="0">0</button><button data-k="ok" aria-label="Unlock">\u2713</button></div>
    <button class="ghost sm" id="lock-forgot">Forgot PIN?</button>`;
  document.body.appendChild(el);
  let pin = '';
  const dots = () => { document.getElementById('lock-dots').innerHTML = Array.from({ length: Math.max(4, pin.length) }, (_, i) => `<i class="${i < pin.length ? 'on' : ''}"></i>`).join(''); };
  dots();
  const tryUnlock = async () => {
    if (pin.length < 4) return;
    const h = await hashPin(pin, cfg.salt);
    if (h === cfg.hash){ el.remove(); }
    else { pin = ''; dots(); const m = document.getElementById('lock-msg'); if (m){ m.textContent = 'Wrong PIN, try again'; m.style.color = 'var(--danger)'; } if (navigator.vibrate) navigator.vibrate(150); }
  };
  el.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.id === 'lock-forgot'){
      if (confirm('Forgot your PIN? The only way back in is to erase all data on this device, then restore from a backup file. Erase everything now?')) wipeAllData();
      return;
    }
    const k = b.getAttribute('data-k'); if (!k) return;
    if (k === 'x') pin = pin.slice(0, -1);
    else if (k === 'ok'){ tryUnlock(); return; }
    else if (pin.length < 8) pin += k;
    dots();
    if (pin.length >= 4 && k !== 'x'){ clearTimeout(window.__pinT); window.__pinT = setTimeout(() => { if (pin.length === 4) tryUnlock(); }, 350); }
  });
}
let __hiddenAt = 0;
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') __hiddenAt = Date.now();
  else if (lockConfig() && __hiddenAt && Date.now() - __hiddenAt > 60000) showLock();
});
function openPinModal(){
  openModal(`<button class="back-btn" onclick="closeModal()">\u2039 Cancel</button><h2>Set a PIN</h2>
    <p class="small dim">Locks the app screen after a minute away. Your data is not encrypted on the device, and there is no way to recover a forgotten PIN except erasing the app data and restoring from a backup.</p>
    <div class="field"><label>New PIN (4\u20138 digits)</label><input id="pin1" type="password" inputmode="numeric" maxlength="8" autocomplete="off"></div>
    <div class="field"><label>Repeat PIN</label><input id="pin2" type="password" inputmode="numeric" maxlength="8" autocomplete="off"></div>
    <button class="primary" style="width:100%" id="pin-save">Save PIN</button>`);
  document.getElementById('pin-save').onclick = async () => {
    const a = document.getElementById('pin1').value, b = document.getElementById('pin2').value;
    if (!/^\d{4,8}$/.test(a)){ showToast('Use 4\u20138 digits', 'var(--danger)'); return; }
    if (a !== b){ showToast('PINs do not match', 'var(--danger)'); return; }
    const salt = newId();
    try { localStorage.setItem(LOCK_KEY, JSON.stringify({ salt, hash: await hashPin(a, salt) })); }
    catch(e){ showToast('Could not save the PIN: storage is full or blocked', 'var(--danger)'); return; }
    closeModal(); render(); showToast('PIN set', 'var(--ok)');
  };
}
function openRemovePinModal(){
  openModal(`<button class="back-btn" onclick="closeModal()">\u2039 Cancel</button><h2>Remove PIN</h2>
    <div class="field"><label>Current PIN</label><input id="pin-cur" type="password" inputmode="numeric" maxlength="8" autocomplete="off"></div>
    <button class="primary" style="width:100%" id="pin-rm">Remove PIN</button>`);
  document.getElementById('pin-rm').onclick = async () => {
    const cfg = lockConfig(); const v = document.getElementById('pin-cur').value;
    if (cfg && (await hashPin(v, cfg.salt)) === cfg.hash){ localStorage.removeItem(LOCK_KEY); closeModal(); render(); showToast('PIN removed', 'var(--ok)'); }
    else showToast('Wrong PIN', 'var(--danger)');
  };
}
function wipeAllData(){
  ['the-system','the-system-v2','the-system-v3','the-system-v4','the-system-v5',SNAP_KEY,LOCK_KEY,'the-system-corrupt','the-system-post-import'].forEach(k => localStorage.removeItem(k));
  try { indexedDB.deleteDatabase('the-system-photos'); } catch(e){}
  location.reload();
}

/* ═══ CSV EXPORT & HEALTH CHECK ═══ */
function csvEsc(v){ v = String(v === undefined || v === null ? '' : v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
function shareOrDownload(fname, text, mime){
  try {
    const file = new File([text], fname, { type: mime });
    if (navigator.canShare && navigator.canShare({ files: [file] })){ navigator.share({ files: [file], title: fname }).catch(() => {}); return; }
  } catch(e){}
  const url = URL.createObjectURL(new Blob([text], { type: mime }));
  const a = document.createElement('a'); a.href = url; a.download = fname; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}
function exportCsv(){
  const sk = {}; (state.skills || []).forEach(s => sk[s.id] = s.name);
  const rows = [['type','date','time','skill','detail','value']];
  (state.log || []).forEach(e => rows.push(['xp', e.date, e.time, sk[e.skillId] || '', e.note, e.xp]));
  (state.focusSessions || []).forEach(s => rows.push(['focus', s.date, s.time, sk[s.skillId] || '', s.mode, s.minutes]));
  (state.habits || []).forEach(h => Object.keys(h.checks || {}).forEach(d => { if (h.checks[d]) rows.push(['habit', d, '', '', h.name, 1]); }));
  (state.skills || []).forEach(s => {
    Object.keys(s.exLog || {}).forEach(k => (s.exLog[k] || []).forEach(x => rows.push(['result', x.d, '', s.name, k, x.v])));
    (s.runs || []).forEach(r => rows.push(['run', r.d, '', s.name, 'km / minutes', r.km + ' / ' + r.min]));
    Object.keys(s.wordLog || {}).forEach(d => rows.push(['words', d, '', s.name, 'words written', s.wordLog[d]]));
    (s.books || []).filter(b => b.done).forEach(b => rows.push(['book', b.finished || '', '', s.name, b.title, b.pages]));
  });
  (state.skills || []).forEach(s => {
    Object.keys(METRICS).forEach(sub => { const m = METRICS[sub]; if (s.subtype === sub) Object.keys(s[m.key] || {}).forEach(d => rows.push(['metric', d, '', s.name, m.label, s[m.key][d]])); });
    Object.keys(s.weightLog || {}).forEach(d => rows.push(['weight', d, '', s.name, 'kg', s.weightLog[d]]));
    if (s.saved) rows.push(['money', '', '', s.name, 'saved so far', s.saved]);
  });
  (state.reflections || []).forEach(r => rows.push(['reflection', r.date, '', '', 'mood ' + (r.mood || ''), r.text || '']));
  shareOrDownload(`the-system-${today()}.csv`, rows.map(r => r.map(csvEsc).join(',')).join('\n'), 'text/csv');
}
function dataHealthCheck(){
  const fixes = [];
  if (!isFinite(state.totalXP) || state.totalXP < 0){ state.totalXP = 0; fixes.push('Reset invalid total XP'); }
  ['STR','AGI','VIT','INT','PER'].forEach(k => { if (!isFinite(state.stats[k])){ state.stats[k] = DEFAULT_STATS[k]; fixes.push('Repaired stat ' + k); } });
  (state.skills || []).forEach(s => {
    migrateSkill(s);
    const before = s.ladderDone.length;
    s.ladderDone = s.ladderDone.filter(i => Number.isInteger(i) && i >= 0 && i < s.ladder.length);
    if (s.ladderDone.length !== before) fixes.push(`${s.name}: removed ${before - s.ladderDone.length} invalid milestone(s)`);
    if (!isFinite(s.xp) || s.xp < 0){ s.xp = 0; fixes.push(`${s.name}: repaired XP`); }
    if (!(s.level >= 1)){ s.level = 1; fixes.push(`${s.name}: repaired level`); }
  });
  const logBefore = (state.log || []).length;
  state.log = (state.log || []).filter(e => e && e.date && isFinite(e.xp));
  if (state.log.length !== logBefore) fixes.push(`Removed ${logBefore - state.log.length} broken log entries`);
  save();
  alert(fixes.length ? 'Data check finished. Repaired:\n\u2022 ' + fixes.join('\n\u2022 ') : 'Data check finished. Everything looks healthy.');
}
function viewAboutSub(){
  return `<h1>About</h1>
    <div class="card" style="margin-top:12px"><b>The System \u2014 your progress belongs to you.</b>
      <div class="small" style="line-height:1.7;margin-top:8px">\u2022 No advertisements.<br>\u2022 No data selling.<br>\u2022 No mandatory accounts.<br>\u2022 No cloud dependency.<br>\u2022 No recurring payments.<br>\u2022 No artificial progression restrictions.<br>\u2022 Your data stays on your device.<br>\u2022 Export your progress whenever you want.</div></div>
    <div class="card"><b>Health notice</b><p class="small dim" style="margin-top:6px">Training, recovery and nutrition information in this app is general guidance, not medical advice. Stop if you feel pain, and speak to a health professional before starting a new programme if you have a medical condition or injury.</p></div>
    <div class="card"><div class="logrow"><span>Version</span><b>${APP_VERSION}</b></div>${SUPPORT_EMAIL ? `<div class="logrow"><span>Support</span><b>${esc(SUPPORT_EMAIL)}</b></div>` : ''}</div>`;
}

/* ═══ BACKUP ═══ */

/* ═══ BACKUP HELPERS ═══ */
function backupBanner(){
  if (!state.onboarded || !(state.totalXP > 0)) return '';
  const d = state.lastBackup ? daysSinceDate(state.lastBackup) : null;
  if (d !== null && d < 30) return '';
  if (state.backupLater && daysSinceDate(state.backupLater) < 7) return '';
  return `<div class="notice warn"><div class="row between"><span>${d === null ? 'Your progress has no backup file yet.' : 'Monthly backup due. Last saved ' + d + ' days ago.'}</span><button class="sm primary" id="backup-now">Back up</button><button class="sm" id="backup-later">Later</button></div></div>`;
}
function appStatusHtml(){
  const online = navigator.onLine ? 'Online' : 'Offline';
  const sw = ('serviceWorker' in navigator && navigator.serviceWorker.controller) ? 'Offline mode ready' : 'Offline mode not active yet';
  return `<div class="card"><div class="logrow"><span>Connection</span><b>${online}</b></div><div class="logrow"><span>Offline support</span><b>${sw}</b></div><div class="logrow"><span>Last backup</span><b>${state.lastBackup ? esc(fmtDate(state.lastBackup)) : 'Never'}</b></div><div class="logrow"><span>Storage protected</span><b id="persist-state">checking</b></div></div>`;
}
if (navigator.storage && navigator.storage.persist){ try { navigator.storage.persist(); } catch(e){} }
window.addEventListener('online', () => { if (tab === 'more') render(); });
window.addEventListener('offline', () => { if (tab === 'more') render(); });
function exportBackup(){
  state.lastBackup = today();
  persistState();
  const data = JSON.stringify(state, null, 2);
  const fname = `the-system-${today()}.json`;
  try {
    const file = new File([data], fname, { type: 'application/json' });
    if (navigator.canShare && navigator.canShare({ files: [file] })){
      navigator.share({ files: [file], title: 'The System backup' }).catch(() => {});
      return;
    }
  } catch(e){}
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = fname; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}
function importBackup(){
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json,application/json,text/plain';
  input.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
  document.body.appendChild(input);
  const cleanup = () => setTimeout(() => input.remove(), 60000);
  input.addEventListener('change', () => {
    const f = input.files && input.files[0];
    if (!f){ input.remove(); return; }
    const reader = new FileReader();
    reader.onerror = () => { alert('Could not read that file.'); input.remove(); };
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('bad');
        const summ = `XP ${data.totalXP || 0}, ${(data.skills || []).length} skills, ${(data.log || []).length} log entries`;
        if (!confirm('Replace current data with this backup (' + summ + ')?')){ input.remove(); return; }
        if (data.onboarded === undefined && ((data.skills && data.skills.length) || data.totalXP)) data.onboarded = true;
        localStorage.setItem(KEY, JSON.stringify(data));
        localStorage.setItem('the-system-post-import', '1');
        location.reload();
      } catch(err){ alert(err && err.name === 'QuotaExceededError' ? 'Not enough storage space on this device to import this backup.' : 'Invalid backup file.'); input.remove(); }
    };
    reader.readAsText(f);
  });
  input.click();
  cleanup();
}

/* ═══ ONBOARDING ═══ */
let onboardStep = 1;
const onboardDraft = {
  name: '', timeBudget: 30,
  statTestValues: { STR:{}, AGI:{}, VIT:{}, INT:{}, PER:{} },
  statActiveRoutes: { INT: {}, PER: {} },
  skills: [], habits: []
};
function renderOnboarding(){
  renderOnboardingInner();
  const app = document.getElementById('app');
  const top = onboardStep === 1
    ? `<div class="card" style="margin-top:16px;border-color:var(--accent-border2)"><b>Already use The System?</b><p class="small dim" style="margin:6px 0 10px">Import your backup file to skip setup and pick up where you left off.</p><button class="primary" style="width:100%" id="ob-import-top">Import backup</button></div>`
    : `<div class="row between" style="margin-bottom:8px"><span class="small dim">Have a backup file?</span><button class="sm ghost" id="ob-import-top">Import backup</button></div>`;
  if (onboardStep === 1 && app.querySelector('p')) app.querySelector('p').insertAdjacentHTML('afterend', top);
  else app.insertAdjacentHTML('afterbegin', top);
  const b = document.getElementById('ob-import-top'); if (b) b.onclick = importBackup;
}
function renderOnboardingInner(){
  document.getElementById('nav').classList.add('hide');
  const app = document.getElementById('app');

  if (onboardStep === 1){
    app.innerHTML = `
      <h1 style="margin-top:24px">Welcome to The System</h1>
      <p class="dim" style="margin-top:8px">A gamified tracker for real life. Skills, quests, focus sessions, habits, and reflection — all feeding one XP pool, all stored on this device.</p>
      <div class="card" style="margin-top:16px">
        <p>In the next few screens we'll ask you some <b>honest questions</b> — physical tests, learning habits — and the System will assign your starting stats from your answers.</p>
      </div>
      <div class="card">
        <div class="field"><label>Your name (optional)</label><input id="ob-name" maxlength="40"></div>
        <div class="field"><label>Units</label><select id="ob-units"><option value="metric">Metric (kg, km)</option><option value="imperial">Imperial (lb, miles)</option></select></div>
        <div class="field"><label>Daily time budget</label><select data-obtb>
          <option value="15">15 min — one small thing</option>
          <option value="30" selected>30 min — a solid daily practice</option>
          <option value="45">45 min — a full session</option>
          <option value="60">60+ min — intense</option>
        </select></div>
      </div>
      <div class="notice" style="margin-top:12px;font-size:12px">Training, recovery and nutrition information here is general guidance, not medical advice. Stop if you feel pain, and check with a health professional before starting a new programme if you have a condition or injury.</div>
      <button class="primary" style="width:100%;margin-top:8px" id="ob-next">Begin</button>
    `;
    document.getElementById('ob-next').onclick = () => {
      state.units = document.getElementById('ob-units').value;
      onboardDraft.name = document.getElementById('ob-name').value.trim();
      const tb = document.querySelector('[data-obtb]');
      onboardDraft.timeBudget = parseInt(tb.value, 10);
      onboardStep = 2; render();
    };
    return;
  }

  if (onboardStep === 2){
    const statHtml = ['STR','AGI','VIT'].map(k => {
      const spec = STAT_TESTS[k];
      const vals = onboardDraft.statTestValues[k];
      const live = computeStatFromInputs(k, vals);
      const baseTests = spec.tests.filter(t => !t.variation);
      const rows = baseTests.map(t => {
        if (t.options){
          return `<div class="field"><label>${esc(t.label)}</label>
            <select data-ob-stat="${k}|${t.id}">
              <option value="">— Not tested —</option>
              ${t.options.map(o => `<option value="${o.v}" ${String(vals[t.id])===String(o.v)?'selected':''}>${esc(o.label)}</option>`).join('')}
            </select></div>`;
        }
        return `<div class="stat-test-row">
          <label>${esc(t.label)}</label>
          <input type="number" step="0.1" data-ob-stat="${k}|${t.id}" value="${vals[t.id] ?? ''}" placeholder="${t.unit}">
          <span class="tier" id="ob-tier-${k}-${t.id}">${vals[t.id] !== undefined && vals[t.id] !== '' ? '→T'+valueToTier(parseFloat(vals[t.id]), t.tiers) : ''}</span>
        </div>`;
      }).join('');
      const note = k === 'STR' ? 'Base tests only during onboarding. You can add advanced variations later from Status → Stats.' : spec.note;
      return `<div class="card">
        <div class="row between" style="margin-bottom:8px">
          <b>${k} · ${spec.label}</b>
          <span class="mono" style="color:var(--accent);font-size:18px" id="ob-live-${k}">${live.stat}</span>
        </div>
        <p class="small dim" style="margin-bottom:12px">${note}</p>
        ${rows}
      </div>`;
    }).join('');
    app.innerHTML = `
      <h1 style="margin-top:24px">Physical tests</h1>
      <p class="dim" style="margin-top:8px">Enter honest maxes. Leave blank anything you can't or won't test — blanks are skipped. Your stat is the <b>average tier</b> across tests you fill in. Your workout plans will use these numbers.</p>
      ${statHtml}
      <div class="row" style="gap:8px;margin-top:16px">
        <button class="ghost" style="flex:1" id="ob-back">Back</button>
        <button class="primary" style="flex:2" id="ob-next">Continue</button>
      </div>
    `;
    document.querySelectorAll('[data-ob-stat]').forEach(el => {
      el.oninput = el.onchange = () => {
        const [k, id] = el.dataset.obStat.split('|');
        onboardDraft.statTestValues[k][id] = el.value === '' ? '' : (isNaN(parseFloat(el.value)) ? el.value : parseFloat(el.value));
        const spec = STAT_TESTS[k];
        const t = spec.tests.find(x => x.id === id);
        if (t && t.tiers && el.value !== '' && !isNaN(parseFloat(el.value))){
          const tierEl = document.getElementById(`ob-tier-${k}-${id}`);
          if (tierEl) tierEl.textContent = '→T' + valueToTier(parseFloat(el.value), t.tiers);
        } else {
          const tierEl = document.getElementById(`ob-tier-${k}-${id}`);
          if (tierEl) tierEl.textContent = '';
        }
        document.getElementById(`ob-live-${k}`).textContent = computeStatFromInputs(k, onboardDraft.statTestValues[k]).stat;
      };
    });
    document.getElementById('ob-back').onclick = () => { onboardStep = 1; render(); };
    document.getElementById('ob-next').onclick = () => { onboardStep = 3; render(); };
    return;
  }

  if (onboardStep === 3){
    const statHtml = ['INT','PER'].map(k => {
      const spec = STAT_TESTS[k];
      const vals = onboardDraft.statTestValues[k];
      const active = onboardDraft.statActiveRoutes[k];
      const live = computeStatFromInputs(k, vals);
      const rows = spec.tests.map(t => {
        const isActive = !!active[t.id];
        const inputHtml = t.options
          ? `<div class="field" style="margin:6px 0 0 0"><select data-ob-route-input="${k}|${t.id}">
              <option value="">— Not tested —</option>
              ${t.options.map(o => `<option value="${o.v}" ${String(vals[t.id])===String(o.v)?'selected':''}>${esc(o.label)}</option>`).join('')}
            </select></div>`
          : `<div class="stat-test-row" style="margin-top:6px">
              <label class="small">${esc(t.label)}</label>
              <input type="number" step="0.1" data-ob-route-input="${k}|${t.id}" value="${vals[t.id] ?? ''}" placeholder="${t.unit}">
              <span class="tier" id="ob-rtier-${k}-${t.id}">${vals[t.id] !== undefined && vals[t.id] !== '' ? '→T'+valueToTier(parseFloat(vals[t.id]), t.tiers) : ''}</span>
            </div>`;
        return `<div class="route-toggle ${isActive?'active':''}" data-ob-route-toggle="${k}|${t.id}">
          <input type="checkbox" ${isActive?'checked':''} style="pointer-events:none">
          <div class="lbl"><b>${esc(t.label)}</b></div>
        </div>
        ${isActive?inputHtml:''}`;
      }).join('');
      return `<div class="card">
        <div class="row between" style="margin-bottom:8px">
          <b>${k} · ${spec.label}</b>
          <span class="mono" style="color:var(--accent);font-size:18px" id="ob-live-${k}">${live.stat}</span>
        </div>
        <p class="small dim" style="margin-bottom:12px">${spec.note}</p>
        <p class="small dim" style="margin-bottom:8px"><b>Tap to enable</b> the routes you actually use. Average of active routes = your stat.</p>
        ${rows}
      </div>`;
    }).join('');
    app.innerHTML = `
      <h1 style="margin-top:24px">Mind &amp; attention</h1>
      <p class="dim" style="margin-top:8px">Both stats below are computed from the <b>routes</b> you toggle on. Books, documentaries, podcasts, courses, language, meditation, journaling — pick what applies to you.</p>
      ${statHtml}
      <div class="row" style="gap:8px;margin-top:16px">
        <button class="ghost" style="flex:1" id="ob-back">Back</button>
        <button class="primary" style="flex:2" id="ob-next">Continue</button>
      </div>
    `;
    document.querySelectorAll('[data-ob-route-toggle]').forEach(el => {
      el.onclick = () => {
        const [k, id] = el.dataset.obRouteToggle.split('|');
        onboardDraft.statActiveRoutes[k][id] = !onboardDraft.statActiveRoutes[k][id];
        if (!onboardDraft.statActiveRoutes[k][id]) onboardDraft.statTestValues[k][id] = '';
        render();
      };
    });
    document.querySelectorAll('[data-ob-route-input]').forEach(el => {
      el.oninput = el.onchange = () => {
        const [k, id] = el.dataset.obRouteInput.split('|');
        onboardDraft.statTestValues[k][id] = el.value === '' ? '' : (isNaN(parseFloat(el.value)) ? el.value : parseFloat(el.value));
        document.getElementById(`ob-live-${k}`).textContent = computeStatFromInputs(k, onboardDraft.statTestValues[k]).stat;
        const t = STAT_TESTS[k].tests.find(x => x.id === id);
        if (t && t.tiers && el.value !== '' && !isNaN(parseFloat(el.value))){
          const tierEl = document.getElementById(`ob-rtier-${k}-${id}`);
          if (tierEl) tierEl.textContent = '→T' + valueToTier(parseFloat(el.value), t.tiers);
        }
      };
    });
    document.getElementById('ob-back').onclick = () => { onboardStep = 2; render(); };
    document.getElementById('ob-next').onclick = () => { onboardStep = 4; render(); };
    return;
  }

  if (onboardStep === 4){
    const activeSkillList = onboardDraft.skills.map((s, i) => `
      <div class="skill-row" style="cursor:default">
        <div><b>${esc(s.name)}</b><div class="small dim">${s.subtype}${s.detail?` · ${s.detail}`:''}</div></div>
        <button class="sm ghost danger" data-obrm="${i}">Remove</button>
      </div>`).join('');
    const atCap = false;
    app.innerHTML = `
      <h1 style="margin-top:24px">Skills</h1>
      <p class="dim" style="margin-top:8px">Up to five at once. Each skill gets its own ladder and daily quests.</p>
      <div class="card">
        ${activeSkillList || '<div class="dim small">No skills yet.</div>'}
      </div>
      ${atCap ? `<div class="notice" style="margin-top:12px">Too many skills.</div>` : `
        <details><summary>Add a skill</summary>
          <div style="padding:10px">
            ${skillPickerHtml('data-ob-sug')}
          </div>
        </details>
      `}
      <div class="row" style="gap:8px;margin-top:16px">
        <button class="ghost" style="flex:1" id="ob-back">Back</button>
        <button class="primary" style="flex:2" id="ob-next">${onboardDraft.skills.length?'Continue':'Skip'}</button>
      </div>
    `;
    document.querySelectorAll('[data-ob-sug]').forEach(el => {
      el.onclick = () => {
        const [sugId, opt] = el.dataset.obSug.split('|');
        const sug = SKILL_SUGGESTIONS.find(s => s.id === sugId);
        if (!sug) return;
        openSkillConfigModal(sug, opt, (config) => {
          { const sk = makeSkillFromTemplate(sug, opt, config); applyPathChoice(sk, config); onboardDraft.skills.push(sk); }
          closeModal(); render();
        });
      };
    });
    document.querySelectorAll('[data-obrm]').forEach(b => { b.onclick = () => { onboardDraft.skills.splice(+b.dataset.obrm, 1); render(); }; });
    document.getElementById('ob-back').onclick = () => { onboardStep = 3; render(); };
    document.getElementById('ob-next').onclick = () => { onboardStep = 5; render(); };
    return;
  }

  if (onboardStep === 5){
    app.innerHTML = `
      <h1 style="margin-top:24px">Habits</h1>
      <p class="dim" style="margin-top:8px">Pick 1–3 daily habits. Small, doable, 5 minutes or less. 66 days to form.</p>
      <div class="card">
        ${HABIT_LIBRARY.slice(0, 12).map((s, i) => `
          <label style="display:flex;align-items:center;gap:8px;padding:10px 0;cursor:pointer;border-bottom:1px solid var(--line)">
            <input type="checkbox" data-ob-habit="${i}">
            <span style="font-size:13px">${s.icon} ${esc(s.name)}</span>
          </label>
        `).join('')}
      </div>
      <div class="row" style="gap:8px;margin-top:16px">
        <button class="ghost" style="flex:1" id="ob-back">Back</button>
        <button class="primary" style="flex:2" id="ob-next">Finish</button>
      </div>
    `;
    document.getElementById('ob-back').onclick = () => { onboardStep = 4; render(); };
    document.getElementById('ob-next').onclick = () => {
      document.querySelectorAll('[data-ob-habit]:checked').forEach(el => {
        const lib = HABIT_LIBRARY[+el.dataset.obHabit];
        if (lib) onboardDraft.habits.push(lib);
      });
      finishOnboarding();
    };
    return;
  }

  if (onboardStep === 6){
    const statHtml = ['STR','AGI','VIT','INT','PER'].map(k => {
      const result = computeStatFromInputs(k, onboardDraft.statTestValues[k]);
      return `<div class="row between" style="padding:8px 0;border-bottom:1px solid var(--line)"><span>${k} · ${STAT_TESTS[k].label}</span><b class="mono">${result.stat}</b></div>`;
    }).join('');
    app.innerHTML = `
      <h1 style="margin-top:24px">Setup complete</h1>
      <p class="dim" style="margin-top:8px">Here's what the System has assigned from your answers.</p>
      <div class="card" style="margin-top:16px">
        <div class="row between"><span class="small dim">STARTING LEVEL</span><b class="big" style="font-size:32px">1</b></div>
        <div class="row between" style="margin-top:6px"><span class="small dim">RANK</span><b style="color:var(--gold);font-size:20px">E</b></div>
        <div class="small dim" style="margin-top:8px">Everyone starts at Lv 1 · 0 XP. Every quest tick, habit check, focus session, reflection, and milestone pushes you up.</div>
      </div>
      <div class="card">${statHtml}</div>
      <p class="small dim">Skills: ${onboardDraft.skills.length} · Habits: ${onboardDraft.habits.length}. You can retest any stat from Status → Stats.</p>
      <button class="primary" style="width:100%;margin-top:16px" id="ob-finish">Enter the System</button>
    `;
    document.getElementById('ob-finish').onclick = finalizeOnboarding;
    return;
  }
}
function finishOnboarding(){ onboardStep = 6; render(); }
function finalizeOnboarding(){
  state.name = onboardDraft.name || '';
  state.timeBudget = onboardDraft.timeBudget;
  state.statTestValues = onboardDraft.statTestValues;
  state.statActiveRoutes = onboardDraft.statActiveRoutes;
  state.statTestHistory = state.statTestHistory || {};
  ['STR','AGI','VIT','INT','PER'].forEach(k => {
    state.stats[k] = computeStatFromInputs(k, onboardDraft.statTestValues[k]).stat;
    if (Object.keys(onboardDraft.statTestValues[k]).length){
      state.statDates[k] = today();
      const clean = {};
      Object.keys(onboardDraft.statTestValues[k]).forEach(id => {
        const v = onboardDraft.statTestValues[k][id];
        if (v !== '' && v !== undefined && v !== null) clean[id] = v;
      });
      if (Object.keys(clean).length){
        state.statTestHistory[k] = [{ date: today(), values: clean, stat: state.stats[k] }];
      }
    }
  });
  if (!state.records) state.records = {};
  ['pushups', 'pullups', 'dips', 'squats', 'plank'].forEach(id => {
    const v = parseFloat(onboardDraft.statTestValues.STR[id]);
    if (!isNaN(v) && v > (state.records[id] || 0)) state.records[id] = v;
  });
  state.skills = onboardDraft.skills;
  state.skills.forEach(s => ensureMilestoneQuests(s));
  onboardDraft.habits.forEach(lib => {
    const linked = lib.skill ? (state.skills.find(s => s.subtype === lib.skill) || {}).id || null : null;
    state.habits.push({
      id: newId(), name: lib.name, icon: lib.icon,
      linkedSkillId: linked, checks: {}, createdAt: today(),
      formedAt: null, archived: false, lastLogId: null, lastLogXp: 0
    });
  });
  state.totalXP = 0;
  state.startedAt = today();
  state.lastOpenedDate = today();
  state.onboarded = true;
  state.lastPlayerLevel = 1;
  state.lastPlayerRank = 'E';
  checkTitles();
  save();
  tab = 'status'; onboardStep = 1;
}

/* ═══ DELEGATED TAPS ═══ */
document.addEventListener('click', function(e){
  const el = e.target && e.target.closest ? e.target : (e.target && e.target.parentElement);
  if (!el) return;
  try {
    if (toolClick(el)) return;
    let x;
    if ((x = el.closest('[data-pref]'))){ const p = x.getAttribute('data-pref').split('|'); if (p[0] === 'autoRest') state.autoRest = p[1] === 'on'; if (p[0] === 'deload') state.noDeload = p[1] !== 'on'; save(); return; }
    if ((x = el.closest('[data-units]'))){ state.units = x.getAttribute('data-units'); save(); return; }
    if (el.closest('#btn-setpin')){ openPinModal(); return; }
    if (el.closest('#btn-clearpin')){ openRemovePinModal(); return; }
    if (el.closest('#btn-csv')){ exportCsv(); return; }
    if (el.closest('#btn-health')){ dataHealthCheck(); return; }
    if ((x = el.closest('[data-snap-restore]'))){ restoreSnapshot(+x.getAttribute('data-snap-restore')); return; }
    if ((x = el.closest('[data-skillmode]'))){ const p = x.getAttribute('data-skillmode').split('|'); const sk = state.skills.find(s => s.id === p[0]); if (sk){ sk.mode = p[1]; save(); openSkillDetailModal(sk); } return; }
    if (el.closest('[data-rest-skip]')){ stopRestTimer(); const r = document.getElementById('rest-timer'); if (r) r.classList.add('hide'); return; }
    if ((x = el.closest('[data-hold]'))){ const sk = state.skills.find(s => s.id === curWorkoutQuest.skillId); const e = sk && deriveExercisesForSkill(sk)[+x.getAttribute('data-hold')]; if (e) startCountdown(e.reps, 'Hold'); return; }
    if ((x = el.closest('[data-swap]'))){ swapExercise(+x.getAttribute('data-swap')); return; }
    if ((x = el.closest('[data-focus-skill]'))){ startFocusFor(x.getAttribute('data-focus-skill')); return; }
    if ((x = el.closest('[data-vocab-start]'))){ vocabStart(x.getAttribute('data-vocab-start')); return; }
    if ((x = el.closest('[data-vocab-add]'))){ vocabAdd(x.getAttribute('data-vocab-add')); return; }
    if (el.closest('[data-vocab-show]')){ if (vocabSession){ vocabSession.shown = true; renderVocabCard(); } return; }
    if (el.closest('[data-vocab-know]')){ vocabAnswer(true); return; }
    if (el.closest('[data-vocab-miss]')){ vocabAnswer(false); return; }
    if ((x = el.closest('[data-vocab]'))){ openVocabModal(x.getAttribute('data-vocab')); return; }
    if ((x = el.closest('[data-bookadd]'))){ bookAdd(x.getAttribute('data-bookadd')); return; }
    if ((x = el.closest('[data-bookfin]'))){ const p = x.getAttribute('data-bookfin').split('|'); bookFinish(p[0], p[1]); return; }
    if ((x = el.closest('[data-books]'))){ openBooksModal(x.getAttribute('data-books')); return; }
    if ((x = el.closest('[data-restday]'))){
      const p = x.getAttribute('data-restday').split('|'); const sk = state.skills.find(s => s.id === p[0]);
      if (sk){ sk.config = sk.config || {}; const arr = sk.config.restDays = sk.config.restDays || []; const d = +p[1]; const ix = arr.indexOf(d); if (ix >= 0) arr.splice(ix, 1); else arr.push(d); save(); openSkillDetailModal(sk); }
      return;
    }
    if (el.closest('#pill-progress')){ statusSub = 'progress'; render(); window.scrollTo(0, 0); return; }
    if (el.closest('#btn-ics')){ const tm = document.getElementById('ics-time'); downloadIcs((tm && tm.value) || '18:00'); return; }
    if (el.closest('#backup-now')){ exportBackup(); save(); return; }
    if (el.closest('#backup-later')){ state.backupLater = today(); save(); return; }
    if ((x = el.closest('[data-wt]'))){ state.weeklyTarget = +x.getAttribute('data-wt'); save(); return; }
    const apBtn = el.closest('[data-ap]');
    if (apBtn){
      const raw = apBtn.getAttribute('data-ap'); const k = raw.slice(0, raw.indexOf('|')); let v = raw.slice(raw.indexOf('|') + 1);
      if (k === 'size' || k === 'radius') v = +v;
      else if (k === 'emojis' || k === 'motion' || k === 'splash' || k === 'seasonal') v = (v === 'true');
      if (k === 'seasonfx' && v === 'auto'){ const na = Object.assign({}, state.appearance || {}); delete na.seasonfx; state.appearance = na; applyTheme(state.theme || 'default'); save(); return; }
      apSet(k, v); return;
    }
    if (el.closest('[data-ap-reset]')){ if (confirm('Reset appearance to defaults?')) apReset(); return; }
    const setBtn = el.closest('[data-set]');
    if (setBtn){ const p = setBtn.getAttribute('data-set').split(':'); toggleWorkoutSet(+p[0], +p[1]); return; }
    if (el.closest('#finish-workout')){
      const q = curWorkoutQuest; closeModal();
      if (q && !(state.quests[today()] && state.quests[today()][q.id])){
        const sk = state.skills.find(s => s.id === q.skillId);
        if (q.kind === 'workout') applyProgression(sk, q);
        toggleQuest(q);
      }
      return;
    }
    const chk = el.closest('[data-quest-chk]');
    if (chk){ const q = QUEST_REG[chk.getAttribute('data-quest-chk')]; if (q) toggleQuest(q); return; }
    const open = el.closest('[data-quest-open]');
    if (open){ const q = QUEST_REG[open.getAttribute('data-quest-open')]; if (q) openQuestDetailModal(q); return; }
    const ttl = el.closest('[data-title]');
    if (ttl){ openTitleModal(ttl.getAttribute('data-title')); return; }
  } catch (err){
    console.error(err);
    showToast('Error: ' + (err && err.message ? err.message : err), 'var(--danger)');
  }
});

document.addEventListener('change', function(e){
  const el = e.target; if (!el || !el.getAttribute) return;
  try {
    if (toolChange(el)) return;
    if (el.hasAttribute('data-exlog')){ saveExLog(+el.getAttribute('data-exlog'), el.value); return; }
    if (el.hasAttribute('data-runlog')){ saveRunLog(el.getAttribute('data-runlog'), el.value); return; }
    if (el.hasAttribute('data-wordlog') && curWorkoutQuest){
      const sk = state.skills.find(s => s.id === curWorkoutQuest.skillId); if (!sk) return;
      sk.wordLog = sk.wordLog || {}; const n = Math.max(0, parseInt(el.value, 10) || 0);
      if (n) sk.wordLog[today()] = n; else delete sk.wordLog[today()];
      persistState(); return;
    }
    if (el.hasAttribute('data-bookpage')){
      const p = el.getAttribute('data-bookpage').split('|'); const sk = state.skills.find(s => s.id === p[0]);
      const b = sk && sk.books.find(x => x.id === p[1]); if (b){ b.page = Math.max(0, Math.min(b.pages || 99999, parseInt(el.value, 10) || 0)); persistState(); openBooksModal(p[0]); }
    }
  } catch (err){ console.error(err); showToast('Error: ' + err.message, 'var(--danger)'); }
});

/* ═══ INIT ═══ */
applyTheme(state.theme || 'default');
updateRecords();
compactOldQuests();
takeSnapshot();
if (localStorage.getItem('the-system-post-import')) {
  localStorage.removeItem('the-system-post-import');
  try {
    ['STR','AGI','VIT','INT','PER'].forEach(k => {
      if (state.statTestValues && state.statTestValues[k] && Object.keys(state.statTestValues[k]).length) state.stats[k] = computeStat(k);
    });
    state.lastPlayerLevel = computePlayerLevel();
    state.lastPlayerRank = rankOf(state.lastPlayerLevel);
    if (state.onboarded) recomputeStreak();
    (state.skills || []).forEach(sk => { try { recalcMilestoneXP(sk); } catch(e){} });
    persistState();
  } catch(e){ console.error(e); }
}
if (state.onboarded) {
  recomputeStreak();
  checkTitles();
  checkLevelUp();
}
render();
showStartScreen();
showLock();
if (window.__restoredSnap) setTimeout(() => showToast('Your data was damaged, so the snapshot from ' + fmtDate(window.__restoredSnap) + ' was restored.', 'var(--gold)'), 600);
