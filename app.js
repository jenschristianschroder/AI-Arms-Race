import theme, { games } from './theme.js';
import { rules, restore, rates, settle, train, cost, buy } from './economy.js';
import { icon } from './icons.js';

const $ = id => document.getElementById(id);
const set = (id, value) => { if ($(id).textContent !== value) $(id).textContent = value; };
// Keep the original key so returning players keep their lab after the series rename.
const key = 'line-goes-up:' + new URL('.', location.href).pathname + ':' + theme.id;
let data;
try { data = JSON.parse(localStorage.getItem(key)); } catch {}
let state = restore(data);
const away = Date.now() - state.last;
const backPay = settle(state);
const compact = new Intl.NumberFormat('en', {notation: 'compact', maximumFractionDigits: 1});
const format = n => n >= 10000 ? compact.format(n) : n.toLocaleString('en', {maximumFractionDigits:2});
const count = () => rules.goals.filter(n => n <= state.total).length;
const unit = theme.unit;
let goalCount = count();
let toastTimer;
let audio;
function tell(message) {
  clearTimeout(toastTimer);
  const toast = $('toast');
  ($('dialog').open ? $('dialog') : document.body).append(toast);
  set('toast', message);
  toastTimer = setTimeout(() => set('toast',''), 3600);
}
function save() {
  try { localStorage.setItem(key, JSON.stringify(state)); }
  catch { set('save', 'Saving unavailable in this browser'); }
}
// Serialize state changes across tabs. Refresh under the lock before spending.
function transaction(change) {
  function commit() {
    try {
      const current = localStorage.getItem(key);
      if (current) state = restore(JSON.parse(current));
    } catch {}
    settle(state);
    change?.(); save(); render(); updateSoundIfNeeded();
  }
  if (navigator.locks) return navigator.locks.request(key, commit);
  commit();
}
function updateSoundIfNeeded() {
  if ($('sound').getAttribute('aria-pressed') !== String(state.sound)) updateSound();
}
window.addEventListener('storage', e => {
  if (e.key !== key || !e.newValue) return;
  try { state = restore(JSON.parse(e.newValue)); render(); updateSoundIfNeeded(); } catch {}
});
function chirp(freq = 330, duration = .07) {
  if (!state.sound) return;
  try {
    audio ??= new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === 'suspended') audio.resume().catch(() => {});
    const osc = audio.createOscillator(), gain = audio.createGain(), now = audio.currentTime;
    osc.type = 'triangle'; osc.frequency.setValueAtTime(freq,now);
    osc.frequency.exponentialRampToValueAtTime(freq*1.35,now+duration);
    gain.gain.setValueAtTime(.035,now);
    gain.gain.exponentialRampToValueAtTime(.001,now+duration);
    osc.connect(gain); gain.connect(audio.destination); osc.start(now); osc.stop(now+duration);
  } catch {}
}
function updateSound() {
  $('sound').innerHTML = icon(state.sound ? 'volume' : 'muted');
  $('sound').setAttribute('aria-pressed',String(state.sound));
  $('sound').setAttribute('aria-label',state.sound ? 'Turn sound off' : 'Turn sound on');
}
document.querySelector('meta[name="theme-color"]').content = theme.palette.bg;
document.title = theme.brand + ' · ' + theme.title;
for (const [id,value] of Object.entries({brand:theme.brand, title:theme.title, subtitle:theme.subtitle,camera:theme.camera,resource:theme.resource})) set(id,value);
document.querySelector('.unit').textContent = unit;
for (const [name, value] of Object.entries(theme.palette)) {
  document.documentElement.style.setProperty('--' + name, value);
}
document.querySelector('.heroArt').style.backgroundImage = 'url("'+theme.hero+'")';
const scene = $('labTemplate').content.firstElementChild.cloneNode(true);
const sceneArt = scene.querySelector('img');
document.querySelector('link[rel=icon]').href = theme.logo;
sceneArt.src = theme.scene;
sceneArt.alt = theme.sceneAlt;
$('train').querySelector('span').textContent = theme.action;
$('pocketTrain').querySelector('span').textContent = theme.action;
set('pocketLabel', theme.resource);
new IntersectionObserver(([entry]) => {
  $('pocket').hidden = entry.boundingClientRect.bottom > 0;
}).observe($('train'));
for (const el of document.querySelectorAll('i[data-icon]')) el.outerHTML = icon(el.dataset.icon);
updateSound();
$('sound').onclick = () => transaction(() => { state.sound = !state.sound; chirp(420); });
let headline = 0;
const next = () => { headline = (headline+1)%theme.news.length; set('news',theme.news[headline]); };
set('news', theme.news[0]);
$('nextNews').onclick = next;
setInterval(() => { if (!document.hidden && !$('dialog').open) next(); },20000);

const shop = [];
for (const p of rules.paths) {
  const visual = theme.paths[p.id];
  const card = document.createElement('article');
  card.className = 'card';
  card.style.setProperty('--accent',visual.color);
  card.style.setProperty('--pale',visual.pale);
  const effect = p.effect === 'boost' ? '+' + p.amount*100 + '% output' : '+' + p.amount + ' ' + unit + (p.effect === 'tap' ? '/tap' : '/sec');
  card.innerHTML = '<div class="cardBody"><span class="category"></span><h3></h3><span class="level"></span><div class="portrait"><img alt=""></div><p></p></div><div class="purchase"><span class="benefit">'+icon('trend')+'</span><button class="buy"></button></div>';
  card.querySelector('.category').textContent = visual.category;
  card.querySelector('.portrait img').src = visual.art;
  card.querySelector('h3').textContent = visual.name;
  card.querySelector('p').textContent = visual.joke;
  card.querySelector('.benefit').append(effect);
  const button = card.querySelector('button');
  const prop = new Image(); prop.alt = ''; prop.className = 'prop'; prop.hidden = true;
  if (visual.prop) { prop.src = visual.prop; scene.append(prop); }
  button.onclick = () => transaction(() => {
    if (buy(state,p)) { chirp(530,.12); tell(theme.purchases[p.id]); }
    else { tell('Need '+format(Math.ceil(cost(state,p)-state.balance))+' more '+unit+' for '+visual.name+'.'); }
  });
  shop.push({p, button, level:card.querySelector('.level'),prop});
  $('shop').append(card);
}
const pokes = new Map();
for (const secret of theme.secrets) {
  const button = document.createElement('button');
  button.className = 'spot'; button.setAttribute('aria-label',secret.action);
  ['left','top','width','height'].forEach((style,i) => button.style[style] = secret.area[i]+'%');
  button.onclick = () => transaction(() => {
    const n = (pokes.get(secret.id)||0)+1;
    pokes.set(secret.id,n);
    if (!state.seen.includes(secret.id) && n < secret.count) return tell(theme.hints[(n-1)%theme.hints.length]);
    if (!state.seen.includes(secret.id)) { state.seen.push(secret.id); chirp(800,.15); }
    tell(secret.joke);
  });
  scene.append(button);
}
function render() {
  const directive = theme.directive;
  const board = $('board');
  const unlocked = state.total >= rules.focusThreshold;
  const boardKey = unlocked ? (state.focus || 'neutral') : 'locked';
  if (board.dataset.mode !== boardKey) {
    board.dataset.mode = boardKey;
    board.replaceChildren();
    if (unlocked) {
      const pick = document.createElement('button'); pick.innerHTML = icon('flag');
      pick.append(directive.title+' · '+directive[boardKey]+' ›'); pick.onclick = chooseFocus; board.append(pick);
    } else {
      board.innerHTML = icon('flag');
      board.append(directive.unlock+' '+rules.focusThreshold+' '+unit);
    }
  }
  const score = format(Math.floor(state.balance));
  set('score',score);
  set('pocketScore',score+' '+unit);
  const rate = rates(state);
  set('idle','+'+format(rate.idle));
  set('power','+'+format(rate.tap));
  for (const {p,button,level,prop} of shop) {
    level.textContent = 'LV. '+String(state.levels[p.id]).padStart(2,'0');
    const price = cost(state,p);
    const label = 'Buy · '+format(price)+' '+unit;
    if (button.textContent !== label) {
      button.textContent = label;
      button.setAttribute('aria-label','Buy '+theme.paths[p.id].name+' for '+price+' '+unit);
    }
    button.dataset.ready = String(state.balance >= price);
    prop.hidden = !state.levels[p.id];
  }
  const done = count(), nextGoal = rules.goals[done] ?? rules.goals.at(-1);
  if (done > goalCount) { tell(theme.names[done-1]+'! '+theme.goalJokes[done-1]); chirp(720,.22); }
  goalCount = done;
  set('goalCount',done+'/'+rules.goals.length);
  set('nextGoal',done === rules.goals.length ? theme.victory : theme.milestoneTitle+' · '+theme.names[done]);
  set('goalValue',format(Math.floor(state.total))+' / '+format(nextGoal)+' '+unit);
  $('progress').max = nextGoal; $('progress').value = state.total;
  $('progress').setAttribute('aria-label',$('nextGoal').textContent);
}
function trainingRun(event) {
  const button = event.currentTarget;
  transaction(() => {
    const earned = train(state);
    if (state.taps % rules.bonusInterval === 0) tell(theme.bonus+'! +'+format(earned)+' '+unit+' including the presentation bonus.');
    chirp(280+(state.taps%5)*30);
    const pop = document.createElement('span');
    pop.className = 'float'; pop.setAttribute('aria-hidden','true'); pop.textContent = '+'+format(earned)+' '+unit;
    button.append(pop); setTimeout(() => pop.remove(),760);
  });
}
$('train').onclick = trainingRun;
$('pocketTrain').onclick = trainingRun;
function entry(name, detail, earned) {
  const row = document.createElement('div'), label=document.createElement('strong'), body=document.createElement('span');
  row.className='entry'+(earned?' earned':''); label.textContent=name; body.textContent=detail;
  row.append(label,body); return row;
}
function show(title) {
  set('dlgTitle',title); $('dlgBody').replaceChildren(); set('toast','');
  if (!$('dialog').open) $('dialog').showModal();
}
function chooseFocus() {
  const d = theme.directive;
  show(d.title);
  const text = document.createElement('p'); text.textContent = d.description; $('dlgBody').append(text);
  for (const mode of ['neutral','tap','idle']) {
    const button = document.createElement('button'); button.className = 'policy';
    const active = (state.focus || 'neutral') === mode;
    button.setAttribute('aria-pressed',String(active));
    button.append(entry(d[mode]+(active?' ✓':''), d[mode+'Detail'],active));
    button.onclick = () => transaction(() => {
      state.focus = mode === 'neutral' ? null : mode;
      $('dialog').close(); tell(d[mode]+' · '+d[mode+'Detail']); chirp(450);
    });
    $('dlgBody').append(button);
  }
}
function ledger(secrets=false) {
  show('Field records');
  const tabs = document.createElement('div'); tabs.className='dlgTabs';
  for (const [label,selected,go] of [['Milestones',!secrets,false],['Secrets '+state.seen.length+'/'+theme.secrets.length,secrets,true]]) {
    const btn=document.createElement('button'); btn.textContent=label; btn.classList.toggle('active',selected); btn.setAttribute('aria-pressed',selected); btn.onclick=()=>{ledger(go); $('dlgBody').querySelector('.active').focus();}; tabs.append(btn);
  }
  $('dlgBody').append(tabs);
  if (secrets) {
    for (const s of theme.secrets) { const found=state.seen.includes(s.id); $('dlgBody').append(entry(found?s.name:'Undiscovered',found?s.joke:s.clue,found)); }
  } else {
    rules.goals.forEach((g,i) => { const earned=state.total>=g; $('dlgBody').append(entry((earned?'✓ ':'')+theme.names[i]+' · '+format(g)+' '+unit,earned?theme.goalJokes[i]:'Reach '+format(g)+' lifetime '+unit+'.',earned)); });
  }
}
$('records').onclick = () => ledger();
$('games').onclick = () => {
  show('Switch game');
  for (const game of games) {
    const link = document.createElement('a');
    const url = new URL(location.href);
    url.searchParams.set('theme', game.id);
    link.href = url.href;
    link.className = 'gameChoice';
    if (game.id === theme.id) link.setAttribute('aria-current', 'page');
    const image = new Image();
    image.src = game.hero;
    image.alt = '';
    const name = document.createElement('strong');
    name.textContent = game.title;
    const label = document.createElement('span');
    label.textContent = game.id === theme.id ? 'Playing' : 'Play →';
    link.append(image, name, label);
    $('dlgBody').append(link);
  }
  const note = document.createElement('p');
  note.className = 'switchNote';
  note.textContent = 'Each game keeps its own progress on this device.';
  $('dlgBody').append(note);
};
$('guide').onclick = () => {
  show('Field guide');
  const intro=document.createElement('p'); intro.textContent=theme.manual;
  $('dlgBody').append(intro,entry(theme.bonus,'Every '+rules.bonusInterval+' '+theme.bonusAction+', earn an extra '+rules.bonusTaps+' taps and '+rules.bonusSeconds+' seconds of production.'),entry('Away earnings','Your upgrades keep earning for up to '+rules.offlineHours+' hours while the game is closed.'),entry(theme.lab,theme.sceneHint+' Field records keep your clues and discoveries.'));
};
$('close').onclick = () => $('dialog').close();
$('dialog').onclick = e => { if(e.target === $('dialog')) { const rect=$('dialog').getBoundingClientRect(); if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom) $('dialog').close(); } };
$('labButton').onclick = () => {
  show(theme.lab);
  $('dlgBody').append(scene);
  const clue = document.createElement('p');
  clue.textContent = theme.sceneHint;
  $('dlgBody').append(clue);
};
render(); transaction();
if (away>60000 && backPay>=1) tell('Welcome back. You earned '+format(Math.floor(backPay))+' '+unit+' while you were away.');
setInterval(()=>{if(!document.hidden) transaction();},1000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)transaction();});
