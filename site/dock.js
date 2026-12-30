// The dock on the project's page: a model of the app to click through. Nothing here leaves the browser.
'use strict';
{
const root = document.documentElement, desk = document.getElementById('desk');
const tr = (en, pl) => root.lang === 'pl' ? pl : en;
const both = (en, pl) => `<span lang="en">${en}</span><span lang="pl">${pl}</span>`;
const clamp = (v, low, high) => Math.max(low, Math.min(high, v));
const node = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const calm = matchMedia('(prefers-reduced-motion: reduce)'), narrow = matchMedia('(max-width: 760px)'), mouse = matchMedia('(hover: hover)');

// ---- pictures -------------------------------------------------------------------------------------------------
const gear = Array.from({ length: 32 }, (_, i) => { const a = (i - .5) * Math.PI / 16, r = i % 4 < 2 ? 7.6 : 5.9; return `${i ? 'L' : 'M'}${(10 + r * Math.cos(a)).toFixed(1)} ${(10 + r * Math.sin(a)).toFixed(1)}`; }).join('') + 'zM10 7.4a2.600 2.600 0 1 0 0 5.200 2.600 2.600 0 0 0 0-5.200z';
const glyphs = { gear, volume: 'M3 8v4h3l4 3.500v-11L6 8zM13 7.500a3.500 3.500 0 0 1 0 5M15.200 5.500a6.500 6.500 0 0 1 0 9', mute: 'M3 8v4h3l4 3.500v-11L6 8zM13.500 8l4 4M17.500 8l-4 4',
  bell: 'M4.700 14h10.600c-1.100-1.200-1.500-2.300-1.500-5a3.800 3.800 0 0 0-7.600 0c0 2.700-.4 3.800-1.500 5zM8.500 16.500a1.700 1.700 0 0 0 3 0',
  toggles: 'M6.500 3.800h7a2.600 2.600 0 0 1 0 5.200h-7a2.600 2.600 0 0 1 0-5.200zM6.500 11h7a2.600 2.600 0 0 1 0 5.200h-7a2.600 2.600 0 0 1 0-5.200zM13.400 6.400h.01M6.600 13.600h.01',
  wifi: 'M3 8.500a10 10 0 0 1 14 0M5.500 11.200a6.500 6.500 0 0 1 9 0M8 13.800a3 3 0 0 1 4 0M10 16.200h.01', bluetooth: 'M6 7l8 6-4 3.500v-13L14 7l-8 6',
  moon: 'M16 11.500A6.500 6.500 0 1 1 8.500 4a5.200 5.200 0 0 0 7.500 7.500z', quiet: 'M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM6.500 10h7', cup: 'M4 7.500h9V12a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3zM13 8.500h1.300a1.800 1.800 0 0 1 0 3.600H13M7 3v2M10 3v2',
  sun: 'M10 6.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zM10 2v1.500M10 16.500V18M2 10h1.500M16.500 10H18M4.300 4.300l1.100 1.100M14.600 14.600l1.100 1.100M4.300 15.700l1.100-1.100M14.600 5.400l1.100-1.100',
  play: 'M6.500 4.500l9 5.500-9 5.500z', pause: 'M7 4.500v11M13 4.500v11', back: 'M15.500 4.500v11L8 10zM5 4.500v11', next: 'M4.500 4.500v11L12 10zM15 4.500v11', check: 'M4.500 10.500l3.500 3.500 7.500-8', close: 'M5 5l10 10M15 5L5 15', down: 'M4.500 10h11',
  left: 'M12 5l-5 5 5 5', right: 'M8 5l5 5-5 5', note: 'M5 3h10v14H5zM7.500 7h5M7.500 10h5M7.500 13h3', task: 'M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM7 10.300l2.200 2.200L13.300 8', chart: 'M3 14l4.500-4.500 3 3L17 6M12.800 6H17v4.200',
  timer: 'M10 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM10 8v3.300M8 2.500h4', search: 'M9 3.500a5.500 5.500 0 1 0 0 11 5.500 5.500 0 0 0 0-11zM13 13l4 4', start: 'M3.500 3.500h5.500V9H3.500zM11 3.500h5.500V9H11zM3.500 11h5.500v5.500H3.500zM11 11h5.500v5.500H11z' };
const g = name => `<svg class="g" viewBox="0 0 20 20" aria-hidden="true"${name === 'start' ? ' style="fill:currentColor;stroke-width:0"' : ''}><path d="${glyphs[name]}"/></svg>`;
const picture = (body, more = '') => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><defs>${more}</defs>${body}</svg>`);
const fade = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2=".4" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const pictures = {
  files: picture('<path d="M2 6a2 2 0 0 1 2-2h5l2.500 2.500H20a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" fill="#d99a1c"/><path d="M2 10.500a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" fill="url(#a)"/>', fade('a', '#ffe08a', '#f7b733')),
  web: picture('<circle cx="12" cy="12" r="10" fill="url(#a)"/><path d="M17 7l-3.200 6.800L7 17l3.200-6.800z" fill="#fff"/><path d="M10.200 10.200l3.600 3.600L7 17z" fill="#ff8d6b"/>', fade('a', '#58d0ff', '#2b62e6')),
  photos: picture('<rect x="2" y="3.500" width="20" height="17" rx="4" fill="url(#a)"/><circle cx="8" cy="9" r="2" fill="#fff5c2"/><path d="M2 17l5.500-5 4 3.600 4-4.600 6.500 6.300a4 4 0 0 1-4 3.200H6a4 4 0 0 1-4-3.500z" fill="#0c5a66" opacity=".75"/>', fade('a', '#63e0d2', '#1b98b5')),
  calculator: picture('<rect x="4" y="2" width="16" height="20" rx="3.500" fill="url(#a)"/><rect x="6.500" y="4.500" width="11" height="4" rx="1.200" fill="#bfe9ff"/>' + [0, 1, 2, 3, 4, 5].map(i => `<rect x="${6.5 + i % 3 * 4}" y="${i < 3 ? 11 : 15.5}" width="3" height="3" rx=".9" fill="${i === 5 ? '#ff9a5c' : '#fff'}"/>`).join(''), fade('a', '#7c88a3', '#414a61')),
  notepad: picture('<path d="M5 4h14a1.500 1.500 0 0 1 1.500 1.500V17L16 22H5a1.500 1.500 0 0 1-1.500-1.500v-15A1.500 1.500 0 0 1 5 4z" fill="url(#a)"/><path d="M16 22v-3.500a1.500 1.500 0 0 1 1.500-1.500h3z" fill="#7cb8cf"/><path d="M7 10h10M7 13h10M7 16h6" stroke="#4d8ba3" stroke-width="1.200" stroke-linecap="round"/><path d="M7.500 2.500v3M12 2.500v3M16.500 2.500v3" stroke="#5a6472" stroke-width="1.500" stroke-linecap="round"/>', fade('a', '#f4fcff', '#b5dfee')),
  sunny: picture('<circle cx="9" cy="9" r="5" fill="#ffb52e"/><path d="M8 20a4 4 0 0 1-.3-8 5.500 5.500 0 0 1 10.600 1.200A3.500 3.500 0 0 1 18 20z" fill="url(#a)"/>', fade('a', '#fff', '#c9d2ec')),
  sun: picture('<circle cx="12" cy="12" r="5.500" fill="#ffb52e"/><path d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.700 1.700M17.300 17.300L19 19M5 19l1.700-1.700M17.300 6.700L19 5" stroke="#ffb52e" stroke-width="1.700" stroke-linecap="round"/>'),
  rain: picture('<path d="M7 15a4 4 0 0 1-.3-8 5.500 5.500 0 0 1 10.600 1.200A3.500 3.500 0 0 1 17 15z" fill="url(#a)"/><path d="M8.500 17.500l-1 3M12.500 17.500l-1 3M16.500 17.500l-1 3" stroke="#5db4ff" stroke-width="1.700" stroke-linecap="round"/>', fade('a', '#eef2fb', '#a9b6d3'))
};
const icon = name => `<img class="icon" src="${pictures[name]}" alt="" draggable="false">`;

// ---- what the dock can show -----------------------------------------------------------------------------------
// The page's order of the looks; the last number is the theme's place in the app (LookCode.h).
const looks = [['glass-dark', 'Dark glass', 'Szkło ciemne', 0, '#8fb7ff', 'zorza', 3], ['black', 'Black', 'Czarny', 0, '#fff', 'orbita', 0], ['slab', 'Obsidian', 'Obsydian', 0, '#e9e9ee', 'malachit', 10], ['dark-blush', 'Dark blush', 'Ciemny róż', 0, '#ff9fb8', 'dalia', 6], ['neon', 'Neon', 'Neon', 0, '#b48cff', 'puls', 7],
  ['prism', 'Prism', 'Pryzmat', 0, '#cfd8ff', 'dyspersja', 5], ['outline', 'Outline', 'Kontur', 0, '#fff', 'uskok', 8], ['clear', 'Clear', 'Przezroczysty', 0, '#ffd27a', 'polcien', 4], ['glass-light', 'Light glass', 'Szkło jasne', 1, '#2c6e63', 'laguna', 2], ['white', 'White', 'Biały', 1, '#1b1c1f', 'magnolia', 1], ['blush', 'Blush', 'Róż', 1, '#b0405f', 'magnolia', 9]]
  .map(([id, en, pl, light, ring, wall, theme]) => ({ id, en, pl, light, ring, wall, theme }));
const walls = { zorza: 10, orbita: 2, dalia: 41, puls: 11, dyspersja: 19, uskok: 1, polcien: 13, laguna: 7, magnolia: 22, malachit: 17 }; // their places in the app
const apps = { files: ['Files', 'Pliki'], web: ['Browser', 'Przeglądarka'], photos: ['Photos', 'Zdjęcia'], calculator: ['Calculator', 'Kalkulator'], notepad: ['Notepad', 'Notatnik'] };
const widgets = { music: [3, 'Music', 'Muzyka'], resources: [1, 'PC usage', 'Zużycie komputera'], volume: [2, 'Volume', 'Głośność'], toggles: [24, 'Quick settings', 'Szybkie ustawienia'], weather: [25, 'Weather', 'Pogoda'], stocks: [41, 'Stocks', 'Notowania'],
  tasks: [43, 'Tasks', 'Zadania'], notes: [22, 'Notes', 'Notatki'], timer: [10, 'Timer', 'Minutnik'], pet: [58, 'Cat', 'Kot'], notifications: [21, 'Notifications', 'Powiadomienia'], clock: [0, 'Clock', 'Zegar'] };
const fresh = () => ({ look: 'glass-dark', wall: '', size: 'standard', width: 'fit', place: 'bottom', outlines: 'auto', magnify: true, start: true, gear: true, zones: false,
  apps: narrow.matches ? ['files', 'web', 'notepad'] : Object.keys(apps), before: narrow.matches ? [] : ['music'], after: narrow.matches ? ['volume', 'toggles', 'clock'] : ['volume', 'toggles', 'weather', 'notifications', 'clock'] });
let state = fresh();
const lookOf = id => looks.find(l => l.id === id), wallOf = s => s.wall || lookOf(s.look).wall;

// What the pretend computer is doing.
const pc = { volume: 64, muted: false, mixer: { web: 72, photos: 45 }, light: 100, wifi: true, bluetooth: true, night: false, quiet: false, awake: false, track: 0, at: 84, playing: false, load: 9, boost: 0, until: 0, note: '', text: '', month: 0, news: [0, 1, 2],
  tasks: [['Reply to Anna', 'Odpisać Ani', true], ['Book a train', 'Kupić bilet na pociąg', false], ['Water the plants', 'Podlać kwiaty', false]] };
const tracks = [['Evening Drive', 'The Demo Tapes', 214, '#1c3b57,#e07a5f'], ['Paper Lanterns', 'North Window', 187, '#3d2c5e,#f2b880'], ['Low Tide', 'Small Hours', 241, '#0f4c4c,#8fd3c1']];
const news = [['Calendar', 'Kalendarz', 'Dentist tomorrow at 9:00', 'Dentysta jutro o 9:00'], ['Browser', 'Przeglądarka', 'Download finished: map.pdf', 'Pobrano plik: mapa.pdf'], ['Mail', 'Poczta', 'Alex sent you 3 photos', 'Alex przesyła 3 zdjęcia']];
const stocks = [['ACME', '128.40', 1.8], ['NOVA', '54.12', -.6], ['ORBIT', '311.75', .9], ['LUMEN', '17.08', 3.2]];
const time = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const day = (date, options) => new Intl.DateTimeFormat(root.lang === 'pl' ? 'pl-PL' : 'en-US', options).format(date);
const hour = () => new Date().toLocaleTimeString(root.lang === 'pl' ? 'pl-PL' : 'en-GB', { hour: '2-digit', minute: '2-digit' });
const left = () => Math.max(0, Math.ceil((pc.until - Date.now()) / 1000));

// ---- the bar --------------------------------------------------------------------------------------------------
const dock = node('<div class="dock" role="toolbar" aria-label="FluidBar"></div>'), tip = node('<div class="tip" aria-hidden="true"></div>'), dim = node('<div class="veil dim"></div>'), warm = node('<div class="veil warm"></div>');
const range = (name, value, label) => `<input type="range" min="0" max="100" value="${value}" data-level="${name}" style="--v:${value}%" aria-label="${label}">`;
const faces = {
  music: () => { const [title, who, , colors] = tracks[pc.track]; return `<button class="cover" style="background:linear-gradient(150deg,${colors})" aria-label="${tr('Music', 'Muzyka')}"></button><div class="two"><span>${title}</span><small class="who">${who}</small><div class="line" data-live="line"></div></div><button data-do="play" aria-label="${tr('Play or pause', 'Odtwórz lub wstrzymaj')}">${g(pc.playing ? 'pause' : 'play')}</button>`; },
  resources: () => '<div class="two"><span data-live="cpu"></span><small data-live="gpu"></small></div><div class="two"><span data-live="ram"></span><small>RAM</small></div>',
  volume: () => `<button data-do="mute" aria-label="${tr('Mute', 'Wycisz')}">${g(pc.muted ? 'mute' : 'volume')}</button>${range('volume', pc.volume, tr('Volume', 'Głośność'))}<button data-live="volume" aria-label="${tr('Volume mixer', 'Mikser głośności')}"></button>`,
  toggles: () => g('toggles'), weather: () => `${icon('sunny')}<div class="two"><span>12° ${tr('Lisbon', 'Lizbona')}</span><small>↑14° ↓8°</small></div>`,
  notifications: () => g(pc.quiet ? 'quiet' : 'bell') + (pc.news.length && !pc.quiet ? `<span class="badge">${pc.news.length}</span>` : ''), clock: () => '<div class="two mid"><span data-live="time"></span><span data-live="date"></span></div>',
  stocks: () => `<div class="two"><span>${stocks[0][0]} ${stocks[0][1]}</span><small class="up" style="opacity:1">+${stocks[0][2]}%</small></div>`, tasks: () => `${g('task')}<span>${pc.tasks.filter(t => !t[2]).length}</span>`, notes: () => g('note'),
  timer: () => `${g('timer')}<span data-live="timer"></span>`, pet: () => '<canvas width="102" height="72" style="width:34px;height:24px"></canvas>'
};
const holds = { music: 1, volume: 1 }; // tiles with controls of their own cannot be buttons
const names = { ...Object.fromEntries(Object.entries(widgets).map(([id, [, en, pl]]) => [id, [en, pl]])), ...apps, start: ['Start', 'Start'], gear: ['Dock settings', 'Ustawienia docka'] };
const tile = (id, kind, inside) => {
  const t = node(holds[id] ? `<div class="tile ${id}">${inside}</div>` : `<button type="button" class="tile ${kind}" aria-label="${tr(...names[id])}">${inside}</button>`);
  t.dataset.id = id; t.dataset.kind = kind; return t;
};
const tileOf = id => dock.querySelector(`[data-id="${id}"]`);
const gap = () => node('<div class="gap"></div>');
const draw = () => {
  shut(true);
  for (const key of ['look', 'size', 'width', 'place', 'outlines']) desk.dataset[key] = state[key];
  desk.toggleAttribute('data-magnify', state.magnify); desk.toggleAttribute('data-zones', state.zones); desk.toggleAttribute('data-light', !!lookOf(state.look).light);
  dock.replaceChildren(...state.start ? [tile('start', 'system', g('start'))] : [], ...state.before.map(id => tile(id, 'widget', faces[id]())), gap(),
    ...state.apps.map(id => tile(id, 'app', icon(id))), gap(), ...state.after.map(id => tile(id, 'widget', faces[id]())), ...state.gear ? [tile('gear', 'system', g('gear'))] : []);
  live(); mark(); fit(); paint();
};
// A dock wider than the desk gets smaller as a whole.
const fit = () => {
  dock.style.zoom = 1;
  const own = [...dock.children].filter(c => !c.matches('.gap')), space = state.size === 'minimal' ? 3 : 5;
  const wide = own.reduce((sum, c) => sum + c.offsetWidth + space, space), scale = Math.min(1, (desk.clientWidth - (state.width === 'full' ? 0 : 12)) / wide);
  dock.style.zoom = scale; desk.style.setProperty('--fit', scale);
};
const refresh = id => { const t = tileOf(id); if (t) { t.innerHTML = faces[id](); live(); fit(); } };
const put = (name, value) => { for (const e of desk.querySelectorAll(`[data-live="${name}"]`)) if (e.textContent !== value) e.textContent = value; };
const live = () => {
  put('time', hour()); put('date', `${day(new Date(), { weekday: 'short' })} ${new Date().getDate()}`);
  put('cpu', `CPU ${pc.load}%`); put('gpu', `GPU ${Math.round(pc.load * .7 + 4)}%`); put('ram', `${46 + Math.round(pc.load / 9)}%`);
  put('volume', pc.muted ? tr('Muted', 'Wyciszone') : pc.volume + '%'); put('timer', time(left())); put('at', time(pc.at));
  for (const e of desk.querySelectorAll('[data-live=line]')) e.style.setProperty('--v', pc.at / tracks[pc.track][2] * 100 + '%');
};

// ---- windows --------------------------------------------------------------------------------------------------
const windows = new Map(); // app -> its window; `away` when minimized
let stack = [];
const rooms = {
  files: () => `<div class="in folders">${[['Documents', 'Dokumenty'], ['Pictures', 'Obrazy'], ['Music', 'Muzyka'], ['Downloads', 'Pobrane'], ['Projects', 'Projekty'], ['Travel', 'Podróże']].map(n => `<div>${icon('files')}${tr(...n)}</div>`).join('')}</div>`,
  web: () => `<div class="in"><h3>${tr('This desk is a demo', 'To pulpit pokazowy')}</h3><p>${tr('The real FluidBar shows your own windows, plays with your own sound and has 67 widgets.', 'Prawdziwy FluidBar pokazuje Twoje okna, steruje Twoim dźwiękiem i ma 67 widgetów.')}</p><p><a href="https://github.com/Szybcior24/fluidbar/releases/latest">${tr('Download the beta', 'Pobierz betę')}</a></p></div>`,
  photos: () => `<div class="in flush"><img src="site/wall-${wallOf(state)}.webp" alt="" draggable="false"></div>`,
  calculator: () => `<div class="in keys"><output>0</output>${['C', '(', ')', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', '0', '.', '⌫', '='].map(k => `<button type="button" data-key="${k}">${k}</button>`).join('')}</div>`,
  notepad: () => `<div class="in"><textarea aria-label="${tr('Notepad', 'Notatnik')}" spellcheck="false" data-text></textarea></div>`
};
const mark = () => { for (const id of state.apps) { const w = windows.get(id), t = tileOf(id); t.classList.toggle('running', !!w); t.classList.toggle('front', stack.at(-1) === id); } };
const lift = id => { stack = stack.filter(x => x !== id); if (windows.has(id) && !windows.get(id).classList.contains('away')) stack.push(id); stack.forEach((x, i) => windows.get(x).style.zIndex = 10 + i); mark(); };
const hide = id => { windows.get(id).classList.add('away'); lift(id); };
const close = id => { windows.get(id)?.remove(); windows.delete(id); stack = stack.filter(x => x !== id); mark(); };
const fill = id => { const w = windows.get(id); w.querySelector('b').textContent = tr(...apps[id]); w.querySelector('.in')?.remove(); w.append(node(rooms[id]())); const text = w.querySelector('[data-text]'); if (text) text.value = pc.text || tr('Drag this window by its title.\nIts dot on the dock shows it is open.', 'Przesuń to okno za tytuł.\nKropka na docku mówi, że jest otwarte.'); };
const open = id => {
  let w = windows.get(id);
  if (!w) {
    w = node(`<div class="win" role="group" aria-label="${tr(...apps[id])}"><header>${icon(id)}<b></b><button type="button" data-win="hide" aria-label="${tr('Minimize', 'Minimalizuj')}">${g('down')}</button><button type="button" data-win="close" aria-label="${tr('Close', 'Zamknij')}">${g('close')}</button></header></div>`);
    w.dataset.app = id; windows.set(id, w); fill(id); desk.append(w);
    const n = Object.keys(apps).indexOf(id), bar = state.place === 'top' ? dock.offsetHeight : 0;
    w.style.left = clamp(24 + n * (desk.clientWidth - w.offsetWidth - 48) / 4.2, 8, desk.clientWidth - w.offsetWidth - 8) + 'px'; w.style.top = 34 + bar + n % 3 * 46 + 'px';
  }
  w.classList.remove('away'); lift(id);
};
const press = id => stack.at(-1) === id ? hide(id) : open(id);
const sum = text => { // only digits and signs reach the evaluation
  const clean = text.replace(/÷/g, '/').replace(/×/g, '*').replace(/−/g, '-').replace(/,/g, '.');
  if (!/^[\d.+\-*/() ]+$/.test(clean) || !/\d/.test(clean)) return null;
  try { const v = Function(`return (${clean})`)(); return Number.isFinite(v) ? String(+v.toPrecision(12)) : null; } catch { return null; }
};
const key = (k, out) => {
  const now = out.textContent;
  out.textContent = k === 'C' ? '0' : k === '⌫' ? now.slice(0, -1) || '0' : k === '=' ? sum(now) ?? tr('Error', 'Błąd') : (/^(0|Error|Błąd)$/.test(now) && !'.÷×−+'.includes(k) ? '' : /[ęd-r]/i.test(now) ? '' : now) + k;
  out.scrollLeft = 9999;
};

// ---- popups ---------------------------------------------------------------------------------------------------
let pop = null, popId = '';
const head = (title, action = '') => `<div class="head"><b>${title}</b>${action}</div>`;
const pill = (what, text, label = '') => `<button type="button" class="pill" data-do="${what}"${label ? ` aria-label="${label}"` : ''}>${text}</button>`;
const levels = (name, value, picture_, title) => `<div class="line-1">${picture_}<div class="grow">${title ? `<div>${title}</div>` : ''}${range(name, value, title || tr(...names.volume))}</div><span class="num" data-num="${name}">${value}%</span></div>`;
const change = v => `<span class="${v < 0 ? 'down' : 'up'}">${v < 0 ? '−' : '+'}${Math.abs(v).toFixed(1)}%</span>`;
const switches = () => [['wifi', 'wifi', 'Wi-Fi', 'Wi-Fi'], ['bluetooth', 'bluetooth', 'Bluetooth', 'Bluetooth'], ['night', 'moon', 'Night light', 'Światło nocne'], ['quiet', 'quiet', 'Do not disturb', 'Nie przeszkadzać'], ['awake', 'cup', 'Stay awake', 'Nie usypiaj'], ['muted', 'mute', 'Mute', 'Wycisz']]
  .map(([id, glyph, en, pl]) => `<button type="button" class="switch" data-switch="${id}" aria-pressed="${pc[id]}"><span>${g(glyph)}</span><span>${tr(en, pl)}<span class="quiet">${pc[id] ? tr('On', 'Włączone') : tr('Off', 'Wyłączone')}</span></span></button>`).join('');
const found = text => { // rows of the search: [picture, title, note, what a click does]
  const q = text.trim().toLowerCase(), rows = [], number = /(\d+)\s*%?$/.exec(q)?.[1];
  if (!q) return rows;
  const is = (...words) => words.some(w => q === w || q.startsWith(w + ' '));
  if (is('volume', 'głośność', 'glosnosc') && number <= 100) rows.push([g('volume'), tr(`Volume ${number}%`, `Głośność ${number}%`), tr('Sets the volume', 'Ustawia głośność'), () => level('volume', +number)]);
  if (is('timer', 'minutnik') && number > 0 && number < 600) rows.push([g('timer'), tr(`Timer: ${number} min`, `Minutnik: ${number} min`), tr('Shows on the dock', 'Widać go na docku'), () => count(+number)]);
  if (is('theme', 'motyw')) for (const l of looks) if (!q.includes(' ') || tr(l.en, l.pl).toLowerCase().includes(q.slice(q.indexOf(' ') + 1))) rows.push([g('sun'), tr(l.en, l.pl), tr('Changes the theme', 'Zmienia motyw'), () => set({ look: l.id })]);
  const value = /[+\-*/÷×−]/.test(q.slice(1)) ? sum(q) : null;
  if (value !== null) rows.push([icon('calculator'), value, q, null]);
  if (/\d+ *[a-z]{3} (in|na|to) [a-z]{3}$/.test(q)) rows.push([g('chart'), tr('The app answers with today\'s rate', 'Aplikacja odpowie po dzisiejszym kursie'), tr('This demo does not go online', 'To demo nie łączy się z internetem'), null]);
  for (const id of Object.keys(apps)) if (apps[id].some(n => n.toLowerCase().includes(q))) rows.push([icon(id), tr(...apps[id]), tr('App', 'Aplikacja'), () => open(id)]);
  for (const id of Object.keys(widgets)) if (names[id].some(n => n.toLowerCase().startsWith(q)) && !tileOf(id)) rows.push([g('check'), tr(...names[id]), tr('Adds the widget', 'Dodaje widget'), () => toggle(id)]);
  return rows;
};
let hits = [];
const listed = text => {
  hits = found(text).slice(0, 5);
  if (text.trim()) return `<div class="box" style="gap:2px">${hits.map(([p, title, note], i) => `<button type="button" class="row-b${i ? '' : ' first'}" data-hit="${i}">${p}<span><div>${title}</div><div class="quiet hit"></div></span></button>`).join('') || `<p class="quiet">${tr('Nothing found. Try “volume 30”, “theme neon” or “12*4”.', 'Nic nie znaleziono. Spróbuj „głośność 30”, „motyw neon” albo „12*4”.')}</p>`}</div>`;
  return `<div class="box"><span class="quiet">${tr('Pinned', 'Przypięte')}</span><div class="box pinned" style="padding:0">${Object.keys(apps).map(id => `<button type="button" data-app="${id}">${icon(id)}${tr(...apps[id])}</button>`).join('')}</div><span class="quiet">${tr('Or type', 'Albo wpisz')}: ${tr('volume 30 · timer 5 · theme neon', 'głośność 30 · minutnik 5 · motyw neon')}</span></div>`;
};
const cards = {
  start: () => `<input class="field" type="text" autocomplete="off" spellcheck="false" aria-label="${tr('Search', 'Szukaj')}" placeholder="${tr('Type to search…', 'Wpisz, aby wyszukać…')}"><div class="found scroll">${listed('')}</div>`,
  music: () => { const [title, who, length, colors] = tracks[pc.track]; return `${head(tr('Music', 'Muzyka'))}<div class="box"><div class="line-1"><div style="width:64px;height:64px;flex:none;border-radius:8px;background:linear-gradient(150deg,${colors})"></div><div class="grow"><div style="font-size:15px;font-weight:600">${title}</div><div class="quiet">${who}</div></div></div><div class="line" style="height:4px;border-radius:2px;background:linear-gradient(90deg,var(--mark) var(--v,0%),var(--track) 0)" data-live="line"></div><div class="line-1 quiet"><span class="grow" data-live="at"></span><span>${time(length)}</span></div><div class="play"><button type="button" data-do="back" aria-label="${tr('Previous', 'Poprzedni')}">${g('back')}</button><button type="button" class="main" data-do="play" aria-label="${tr('Play or pause', 'Odtwórz lub wstrzymaj')}">${g(pc.playing ? 'pause' : 'play')}</button><button type="button" data-do="next" aria-label="${tr('Next', 'Następny')}">${g('next')}</button></div></div><div class="foot quiet">${tr('A silent demo. The app controls Spotify, browsers and other players.', 'Demo bez dźwięku. Aplikacja steruje Spotify, przeglądarkami i innymi odtwarzaczami.')}</div>`; },
  volume: () => `${head(tr('Sound', 'Dźwięk'), pill('mute', pc.muted ? tr('Unmute', 'Włącz dźwięk') : tr('Mute', 'Wycisz')))}<div class="box${pc.muted ? ' off' : ''}">${levels('volume', pc.volume, g(pc.muted ? 'mute' : 'volume'), tr('Speakers', 'Głośniki'))}</div><div class="foot quiet">${tr('Apps', 'Aplikacje')} · 2</div><div class="box">${levels('web', pc.mixer.web, icon('web'), tr(...apps.web))}${levels('photos', pc.mixer.photos, icon('photos'), tr(...apps.photos))}</div>`,
  toggles: () => `${head(tr('Quick settings', 'Szybkie ustawienia'))}<div class="switches">${switches()}</div><div class="box">${levels('volume', pc.volume, g('volume'))}${levels('light', pc.light, g('sun'))}</div>`,
  weather: () => `${head(tr('Lisbon', 'Lizbona'))}<div class="box line-1"><img class="icon" src="${pictures.sunny}" alt="" style="width:44px;height:44px"><div class="grow"><div class="big">12°</div><div class="quiet">${tr('Partly cloudy', 'Częściowe zachmurzenie')}</div></div><div class="quiet">↑14° ↓8°<br>${tr('Rain 10%', 'Deszcz 10%')}</div></div><div class="box days">${['sunny', 'sun', 'sun', 'rain', 'sunny'].map((p, i) => `<div><span class="quiet">${day(new Date(Date.now() + i * 864e5), { weekday: 'short' })}</span>${icon(p)}<span>${[14, 15, 16, 12, 13][i]}°</span><span class="quiet">${[8, 7, 9, 8, 6][i]}°</span></div>`).join('')}</div><div class="foot quiet">${tr('Example data. The app shows your city.', 'Dane przykładowe. Aplikacja pokaże Twoje miasto.')}</div>`,
  notifications: () => `${head(tr('Notifications', 'Powiadomienia'), pc.news.length ? pill('clear', tr('Clear all', 'Wyczyść')) : '')}<div class="box scroll" style="gap:2px">${pc.news.map(i => `<div class="row-b"><span class="grow" style="flex:1"><div class="quiet">${tr(news[i][0], news[i][1])}</div><div>${tr(news[i][2], news[i][3])}</div></span><button type="button" data-read="${i}" aria-label="${tr('Dismiss', 'Odrzuć')}">${g('close')}</button></div>`).join('') || `<p class="quiet">${tr('Nothing new', 'Nic nowego')}</p>`}</div>`,
  clock: () => {
    const now = new Date(), first = new Date(now.getFullYear(), now.getMonth() + pc.month, 1), start = (first.getDay() + 6) % 7, title = day(first, { month: 'long', year: 'numeric' });
    const dayAt = i => new Date(first.getFullYear(), first.getMonth(), 1 - start + i);
    return `${head(title[0].toUpperCase() + title.slice(1), pill('earlier', '‹', tr('Previous month', 'Poprzedni miesiąc')) + pill('later', '›', tr('Next month', 'Następny miesiąc')))}<div class="box month">${[...Array(7)].map((_, i) => `<span class="quiet">${day(new Date(2024, 0, 1 + i), { weekday: 'short' }).slice(0, 2)}</span>`).join('')}${[...Array(42)].map((_, i) => { const d = dayAt(i); return `<span class="${d.getMonth() !== first.getMonth() ? 'out' : ''}${d.toDateString() === now.toDateString() ? ' now' : ''}">${d.getDate()}</span>`; }).join('')}</div><div class="line-1 foot"><span class="grow quiet">${day(now, { weekday: 'long', day: 'numeric', month: 'long' })}</span>${pill('today', tr('Today', 'Dziś'))}</div>`;
  },
  resources: () => `${head(tr('PC usage', 'Zużycie komputera'))}<div class="box">${[['cpu', pc.load], ['gpu', Math.round(pc.load * .7 + 4)], ['ram', 47]].map(([id, v]) => `<div class="line-1"><span style="width:86px"${id === 'ram' ? '' : ` data-live="${id}"`}>${id === 'ram' ? 'RAM 47%' : ''}</span><div class="grow meter" data-meter="${id}" style="--v:${v}%"></div></div>`).join('')}</div><div class="line-1 foot"><span class="grow quiet">${tr('Made-up numbers', 'Zmyślone liczby')}</span>${pill('work', tr('Give it work', 'Daj mu pracę'))}</div>`,
  stocks: () => `${head(tr('Stocks', 'Notowania'))}<div class="box">${stocks.map(([n, p, v]) => `<div class="line-1"><span class="grow">${n}</span><span>${p}</span><span class="num" style="width:52px">${change(v)}</span></div>`).join('')}</div><div class="foot quiet">${tr('Invented companies. The app shows real prices.', 'Zmyślone spółki. Aplikacja pokaże prawdziwe kursy.')}</div>`,
  tasks: () => `${head(tr('Tasks', 'Zadania'))}<div class="box scroll tasks" style="gap:2px">${pc.tasks.map((t, i) => `<button type="button" class="row-b${t[2] ? ' done' : ''}" data-task="${i}"><i class="tick">${g('check')}</i><span class="name"></span></button>`).join('')}</div><input class="field" type="text" data-new maxlength="60" autocomplete="off" placeholder="${tr('Add a task', 'Dodaj zadanie')}" aria-label="${tr('Add a task', 'Dodaj zadanie')}">`,
  notes: () => `${head(tr('Notes', 'Notatki'))}<textarea data-note aria-label="${tr('Notes', 'Notatki')}" placeholder="${tr('Write something…', 'Napisz coś…')}" spellcheck="false"></textarea><div class="foot quiet">${tr('In the app, notes stay on your computer.', 'W aplikacji notatki zostają na Twoim komputerze.')}</div>`,
  timer: () => `${head(tr('Timer', 'Minutnik'), left() ? pill('stop', tr('Stop', 'Zatrzymaj')) : '')}<div class="box" style="justify-items:center"><div class="big" data-live="timer"></div><div class="play">${[1, 5, 25].map(m => pill('count' + m, m + ' min')).join('')}</div></div>`,
  pet: () => `${head(tr('Cat', 'Kot'))}<div class="box"><p>${tr('It walks when your PC has little to do and runs when it works hard.', 'Spaceruje, gdy komputer ma mało pracy, a biega, gdy ma jej dużo.')}</p></div><div class="line-1 foot"><span class="grow quiet" data-live="cpu"></span>${pill('work', tr('Give it work', 'Daj mu pracę'))}</div>`
};
const wide = { start: 380, clock: 316, toggles: 348, timer: 280, pet: 290, resources: 300, stocks: 280, tasks: 300, notes: 300, preview: 216 };
const shut = (now = false) => {
  clearTimeout(resting); tip.classList.remove('on');
  if (!pop) return;
  const old = pop; tileOf(popId)?.classList.remove('open'); pop = null; popId = '';
  if (now || calm.matches) return old.remove();
  old.classList.add('leaving'); old.addEventListener('animationend', () => old.remove(), { once: true });
};
// Where a popup stands: over its tile, inside the dock so that it grows out of it, or on its own when the dock is too short.
const settle = () => {
  const d = desk.getBoundingClientRect(), b = dock.getBoundingClientRect(), t = tileOf(popId).getBoundingClientRect(), w = pop.offsetWidth, middle = t.left + t.width / 2 - d.left;
  const low = b.left - d.left + 30, high = b.right - d.left - 30 - w, loose = state.look === 'clear' || low > high || (popId in apps);
  const x = Math.round(loose ? clamp(middle - w / 2, 8, d.width - w - 8) : clamp(middle - w / 2, low, high));
  pop.classList.toggle('loose', loose); pop.style.left = x + 'px'; pop.style.setProperty('--from', middle - x + 'px');
};
const words = () => { // text from the visitor goes in as text
  pop.querySelectorAll('.tasks .name').forEach((e, i) => e.textContent = tr(pc.tasks[i][0], pc.tasks[i][1]));
  pop.querySelectorAll('.hit').forEach((e, i) => e.textContent = hits[i][2]);
  const note = pop.querySelector('[data-note]'); if (note) note.value = pc.note;
};
const show = (id, inside, byKey = false) => {
  shut(true);
  const t = tileOf(id); if (!t) return;
  pop = node(`<div class="pop" role="dialog" tabindex="-1" aria-label="${tr(...names[id])}"><i></i>${inside}<i></i></div>`); popId = id;
  pop.style.width = (wide[id in apps ? 'preview' : id] || 340) + 'px'; desk.append(pop); t.classList.add('open'); words(); live(); settle();
  const field = pop.querySelector('.field'); if (field && mouse.matches) field.focus({ preventScroll: true }); else if (byKey) pop.focus({ preventScroll: true });
};
const again = () => { if (!pop || !cards[popId]) return; const mine = document.activeElement?.closest?.('[data-do],[data-switch],[data-task],[data-new]'), same = mine && pop.contains(mine) ? Object.entries(mine.dataset)[0] : null;
  pop.innerHTML = `<i></i>${cards[popId]()}<i></i>`; words(); live(); settle();
  if (same) pop.querySelector(`[data-${same[0]}="${same[1]}"]`)?.focus({ preventScroll: true }); };
const toast = text => { if (pc.quiet) return; const t = node('<div class="toast" role="status"></div>'); t.textContent = text; desk.append(t); setTimeout(() => t.remove(), 5000); };

// ---- what clicks do -------------------------------------------------------------------------------------------
const level = (name, v) => {
  if (name in pc.mixer) pc.mixer[name] = v; else pc[name] = v;
  if (name === 'volume' && pc.muted) { pc.muted = false; refresh('volume'); if (popId === 'volume' && !pop.contains(document.activeElement)) again(); }
  if (name === 'light') dim.style.opacity = (100 - v) / 100 * .6;
  for (const e of desk.querySelectorAll(`[data-level="${name}"]`)) { e.value = v; e.style.setProperty('--v', v + '%'); }
  for (const e of desk.querySelectorAll(`[data-num="${name}"]`)) e.textContent = v + '%';
  live();
};
const count = minutes => { pc.until = Date.now() + minutes * 60000; if (!tileOf('timer')) { state.after.unshift('timer'); draw(); panel(); } live(); again(); };
const song = step => { pc.track = (pc.track + step + tracks.length) % tracks.length; pc.at = 0; };
const does = {
  mute: () => { pc.muted = !pc.muted; refresh('volume'); }, play: () => { pc.playing = !pc.playing; refresh('music'); }, back: () => { song(-1); refresh('music'); }, next: () => { song(1); refresh('music'); }, clear: () => { pc.news = []; refresh('notifications'); },
  earlier: () => --pc.month, later: () => ++pc.month, today: () => pc.month = 0, stop: () => pc.until = 0, work: () => { pc.boost = 12; beat(); }, count1: () => count(1), count5: () => count(5), count25: () => count(25)
};
const run = i => { const hit = hits[i]; if (!hit?.[3]) return; shut(); hit[3](); };
let moved = false, resting = 0;
desk.addEventListener('click', e => {
  if (moved) { moved = false; return; }
  const on = name => e.target.closest(`[data-${name}]`);
  let b;
  if (b = on('win')) { const id = b.closest('.win').dataset.app; b.dataset.win === 'hide' ? hide(id) : close(id); }
  else if (b = on('key')) key(b.dataset.key, b.parentNode.querySelector('output'));
  else if (b = on('do')) { does[b.dataset.do](); again(); }
  else if (b = on('switch')) { const id = b.dataset.switch; pc[id] = !pc[id]; warm.style.opacity = pc.night ? .3 : 0; if (id === 'muted') refresh('volume'); if (id === 'quiet') refresh('notifications'); again(); }
  else if (b = on('read')) { pc.news = pc.news.filter(i => i !== +b.dataset.read); refresh('notifications'); again(); }
  else if (b = on('task')) { const t = pc.tasks[b.dataset.task]; t[2] = !t[2]; refresh('tasks'); again(); }
  else if (b = on('hit')) run(+b.dataset.hit);
  else if (b = on('app')) { if (!b.matches('.win')) { shut(); open(b.dataset.app); } }
  else if (e.target.matches('input')) return;
  else if (b = e.target.closest('.tile')) {
    const id = b.dataset.id;
    if (b.dataset.kind === 'app') { shut(true); press(id); }
    else if (id === 'gear') { shut(true); setup.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth', block: narrow.matches ? 'start' : 'nearest' }); setup.classList.remove('look-here'); void setup.offsetWidth; setup.classList.add('look-here'); }
    else if (popId === id) shut();
    else { if (id === 'clock') pc.month = 0; show(id, cards[id](), !e.detail); }
  }
});
document.addEventListener('pointerdown', e => { if (pop && !pop.contains(e.target) && !e.target.closest?.('.tile')) shut(); });
desk.addEventListener('pointerdown', e => { const w = e.target.closest('.win'); if (w) lift(w.dataset.app); });
desk.addEventListener('input', e => {
  const t = e.target;
  if (t.dataset.level) level(t.dataset.level, +t.value);
  else if (t.dataset.note !== undefined) pc.note = t.value;
  else if (t.dataset.text !== undefined) pc.text = t.value;
  else if (popId === 'start') { pop.querySelector('.found').innerHTML = listed(t.value); words(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && pop) { const t = tileOf(popId); shut(); (t.matches('button') ? t : t.querySelector('button')).focus({ preventScroll: true }); } });
desk.addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  if (popId === 'start' && e.target.matches('.field')) run(0);
  else if (e.target.dataset.new !== undefined && e.target.value.trim()) { const name = e.target.value.trim(); pc.tasks.push([name, name, false]); refresh('tasks'); again(); pop.querySelector('.field').focus({ preventScroll: true }); }
});

// A pointer at rest on a tile: its name, or a small picture of the app's window.
desk.addEventListener('pointerover', e => {
  const t = e.target.closest('.tile'), id = t?.dataset.id;
  if (!t) { clearTimeout(resting); tip.classList.remove('on'); if (popId in apps && !e.target.closest('.pop')) shut(); return; }
  if (e.pointerType !== 'mouse' || held || tip.dataset.on === id && tip.classList.contains('on')) return;
  clearTimeout(resting); tip.classList.remove('on');
  if (popId in apps && popId !== id) shut(true);
  resting = setTimeout(() => {
    if (pop || held) return;
    const w = windows.get(id);
    if (w) {
      show(id, `<div class="quiet" style="text-align:center">${tr(...apps[id])}</div><button type="button" class="shot" data-app="${id}" aria-label="${tr(...apps[id])}"></button>`);
      const small = w.cloneNode(true), text = small.querySelector('textarea'); small.classList.remove('away'); small.inert = true; if (text) text.value = w.querySelector('textarea').value;
      const shot = pop.querySelector('.shot'), scale = shot.clientWidth / w.offsetWidth; small.style.width = w.offsetWidth + 'px'; small.style.transform = `scale(${scale})`; shot.style.height = w.offsetHeight * scale + 'px'; shot.append(small); return;
    }
    const d = desk.getBoundingClientRect(), r = t.getBoundingClientRect();
    tip.textContent = tr(...names[id]); tip.dataset.on = id; tip.classList.add('on');
    tip.style.left = clamp(r.left + r.width / 2 - d.left - tip.offsetWidth / 2, 6, d.width - tip.offsetWidth - 6) + 'px'; tip.style.top = (state.place === 'top' ? r.bottom - d.top + 10 : r.top - d.top - tip.offsetHeight - 14) + 'px';
  }, 420);
});
desk.addEventListener('pointerleave', () => { clearTimeout(resting); tip.classList.remove('on'); if (popId in apps) shut(); });

// Dragging: tiles along the dock, windows by their title.
let held = null;
desk.addEventListener('pointerdown', e => {
  moved = false;
  if (e.button || e.target.closest('input, textarea')) return;
  const bar = e.target.closest('.win header'), t = e.target.closest('.tile');
  if (bar && !e.target.closest('button')) { const w = bar.parentNode; held = { w, x: e.clientX - w.offsetLeft, y: e.clientY - w.offsetTop }; bar.setPointerCapture(e.pointerId); }
  else if (t && t.dataset.kind !== 'system') held = { t, x: e.clientX, on: false };
});
addEventListener('pointermove', e => {
  if (!held) return;
  if (held.w) { const { w, x, y } = held; w.style.left = clamp(e.clientX - x, 60 - w.offsetWidth, desk.clientWidth - 60) + 'px'; w.style.top = clamp(e.clientY - y, 0, desk.clientHeight - 90) + 'px'; return; }
  const { t } = held;
  if (!held.on) { if (Math.abs(e.clientX - held.x) < 7) return; held.on = true; shut(true); t.classList.add('held'); try { t.setPointerCapture(e.pointerId); } catch {} }
  const others = [...dock.querySelectorAll('.tile:not(.held):not([data-kind=system])')], after = others.filter(o => { const r = o.getBoundingClientRect(); return r.left + r.width / 2 < e.clientX; }).at(-1);
  const place = after ? after.nextSibling : others[0];
  if (place !== t && t.nextSibling !== place) dock.insertBefore(t, place);
  t.style.translate = 0; const r = t.getBoundingClientRect(); t.style.translate = (e.clientX - r.left - r.width / 2) / (dock.style.zoom || 1) + 'px 0';
});
const drop = () => {
  if (held?.on) {
    moved = true; setTimeout(() => moved = false); // the click that follows a drag is not a click
    const row = [...dock.querySelectorAll('.tile:not([data-kind=system])')], first = row.findIndex(t => t.dataset.kind === 'app'), is = kind => (t, i) => t.dataset.kind === kind ? [t.dataset.id] : [];
    state.apps = row.flatMap(is('app')); state.before = row.slice(0, Math.max(first, 0)).flatMap(is('widget')); state.after = row.slice(Math.max(first, 0)).flatMap(is('widget')); draw(); panel();
  }
  held = null;
};
addEventListener('pointerup', drop); addEventListener('pointercancel', drop);

// ---- the cat (PaintCat in the app's DockPets.h, the same curves) ------------------------------------------------
const pet = { step: 0, breath: 0, rest: 0 };
const paint = () => {
  const canvas = tileOf('pet')?.firstElementChild; if (!canvas) return;
  const c = canvas.getContext('2d'), wave = t => Math.sin(t * 2 * Math.PI), ground = 22.6;
  c.setTransform(3, 0, 0, 3, 0, 0); c.clearRect(0, 0, 34, 24); c.fillStyle = c.strokeStyle = getComputedStyle(canvas).color; c.lineCap = c.lineJoin = 'round';
  const shape = (x, y, ...curves) => { c.beginPath(); c.moveTo(x, y); for (const k of curves) c.bezierCurveTo(...k); c.closePath(); c.fill(); };
  const curve = (x, y, a, b, d, e, f, h, w) => { c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(a, b, d, e, f, h); c.lineWidth = w; c.stroke(); };
  const face = (x, y) => { c.beginPath(); c.ellipse(x, y, 4.1, 3.5, 0, 0, 7); c.fill();
    shape(x - 3.7, y - 1.2, [x - 3.8, y - 3.4, x - 3.6, y - 5.4, x - 3.1, y - 5.6], [x - 2, y - 5, x - .9, y - 4.4, x - .3, y - 3.1], [x - 1.4, y - 2.4, x - 2.6, y - 1.8, x - 3.7, y - 1.2]);
    shape(x + .2, y - 3.1, [x + .9, y - 4.4, x + 1.9, y - 5, x + 3, y - 5.6], [x + 3.6, y - 5, x + 3.9, y - 3, x + 3.7, y - 1], [x + 2.4, y - 1.6, x + 1.2, y - 2.4, x + .2, y - 3.1]); };
  if (calm.matches || pc.load < 6) {
    const sway = wave(pet.breath);
    shape(10, ground, [8.4, 16.6, 12.6, 11.6, 18, 9.4], [21.6, 9, 22.8, 12, 22.4, 16], [22.2, 18.6, 22.6, 21, 23, ground], [19, ground + .3, 14, ground + .3, 10, ground]);
    face(21.2, 7.6); curve(11, 21.6, 7, 22.4, 4.4, 20.6, 3.6 + sway * .5, 16.6 - Math.abs(sway) * .6, 2.1); return;
  }
  const fast = pc.load >= 45, turn = pet.step, gather = fast ? wave(turn) : 0, rise = fast ? -1.1 * wave(turn + .2) : -.3 * Math.abs(wave(turn));
  const back = 9 + gather * 1.1, front = 23 - gather * .9, s = 13.4 + rise, dip = gather * 1.3;
  const leg = (x, phase, hind, w) => { const lift_ = Math.max(0, Math.cos(phase * 2 * Math.PI)), y = s + 1.6, px = x + wave(phase) * (fast ? 6.2 : 3.1) + (hind ? -.4 : .5), py = ground - 1 - lift_ * (fast ? 4.4 : 2.1), kx = (x + px) / 2 + (hind ? 1.7 : -1) * (.5 + lift_ * .7), ky = (y + py) / 2 + .3; curve(x, y, kx, ky, kx, ky, px, py, w); };
  if (fast) { leg(back + 1, turn + .06, 1, 2.3); leg(back + 1.6, turn - .06, 1, 2.3); leg(front - 1.4, turn + .5, 0, 2); leg(front - .8, turn + .38, 0, 2); }
  else { leg(back + .6, turn, 1, 2.2); leg(back + 1.8, turn + .5, 1, 2.2); leg(front - 1.6, turn + .27, 0, 1.9); leg(front - .6, turn + .77, 0, 1.9); }
  shape(back - 3.2, s + 1, [back - 3.4, s - 3.4, back + 1, s - 4 - dip, back + 5, s - 3.6 - dip], [back + 9, s - 3.4 - dip, front - 2, s - 4.6, front + 1.6, s - 4.2], [front + 4, s - 2, front + 2.4, s + 3, front - .6, s + 3.6],
    [front - 5, s + 3.2 - dip * .6, back + 6, s + 2.4 - dip * .6, back + 2.4, s + 4], [back - 1, s + 4.4, back - 3, s + 3.4, back - 3.2, s + 1]);
  face(front + 4.9, s - 4.8 + (fast ? gather * .7 : .35 * wave(turn * 2)));
  const tail = wave(turn + .3);
  if (fast) curve(back - 2, s - 1.4, back - 5, s - 3, back - 6, s - 2.6 + tail * 1.4, back - 8.2, s - 3.4 + tail * 1.6, 2); else curve(back - 2, s - 1, back - 5.4, s - 1.6, back - 3.6, s - 7, back - 6 + tail * .8, s - 8.6, 2);
};
let seen = true;
if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => seen = e.isIntersecting).observe(desk);
setInterval(() => {
  if (!seen || document.hidden || calm.matches || !tileOf('pet')) return;
  if (pc.load < 6) { if (pet.rest > 0) { --pet.rest; return; } pet.breath += .035; if (pet.breath >= 1) { pet.breath = 0; pet.rest = 60; } }
  else pet.step = (pet.step + (pc.load >= 45 ? .11 + .0004 * pc.load : .045)) % 1;
  paint();
}, 45);

// Once a second.
const beat = () => {
  if (pc.boost > 0) --pc.boost;
  const goal = pc.boost ? 88 : 5 + 9 * (1 + Math.sin(Date.now() / 9000)); pc.load = Math.round(clamp(pc.load + clamp(goal - pc.load, -14, 40), 2, 97));
  if (pc.playing && ++pc.at >= tracks[pc.track][2]) { song(1); refresh('music'); }
  if (pc.until && Date.now() >= pc.until) { pc.until = 0; toast(tr('The timer is done', 'Minutnik skończył odliczać')); if (popId === 'timer') again(); }
  desk.querySelectorAll('[data-meter]').forEach(m => { if (m.dataset.meter !== 'ram') m.style.setProperty('--v', (m.dataset.meter === 'cpu' ? pc.load : pc.load * .7 + 4) + '%'); });
  live();
};
setInterval(beat, 1000);

// ---- the panel under the desk ---------------------------------------------------------------------------------
const setup = document.getElementById('setup');
const set = next => { Object.assign(state, next); draw(); panel(); };
const toggle = id => { const has = tileOf(id); state.before = state.before.filter(w => w !== id); state.after = state.after.filter(w => w !== id);
  if (!has) id === 'music' ? state.before.push(id) : state.after.includes('clock') && id !== 'clock' ? state.after.splice(state.after.indexOf('clock'), 0, id) : state.after.push(id);
  draw(); panel(); };
const seen_ = {}; // wallpapers already on the desk
const panel = () => {
  const look = lookOf(state.look), wall = wallOf(state);
  root.toggleAttribute('data-light', !!look.light); root.style.setProperty('--glow', look.ring);
  if (!seen_[wall]) { const w = seen_[wall] = Object.assign(new Image, { className: 'wall', alt: '', src: `site/wall-${wall}.webp` }); desk.prepend(w); }
  const next = seen_[wall]; next.decode().catch(() => {}).then(() => { if (wallOf(state) === wall) for (const w of Object.values(seen_)) w.classList.toggle('on', w === next); });
  const photo = windows.get('photos'); if (photo) fill('photos');
  const pressed = (selector, on) => { for (const b of document.querySelectorAll(selector)) b.setAttribute('aria-pressed', on(b)); };
  pressed('[data-look-is]', b => b.dataset.lookIs === state.look); pressed('[data-wall-is]', b => b.dataset.wallIs === wall); pressed('[data-widget-is]', b => !!tileOf(b.dataset.widgetIs)); pressed('[data-set]', b => state[b.dataset.set] === b.value);
  for (const box of setup.querySelectorAll('input')) box.checked = state[box.name];
  document.getElementById('zones-row').hidden = state.width !== 'full';
  document.getElementById('my-code').textContent = codeOf(state);
};

// The arranged dock as a look code the app reads (LookCode.h).
const codeOf = s => {
  let bits = '';
  const add = (v, count) => bits += v.toString(2).padStart(count, '0'), int = (v, low, high) => add(v - low, Math.floor(Math.log2(high - low)) + 1), flags = list => bits += list.map(Number).join('');
  const small = s.size === 'minimal', full = s.width === 'full';
  int(1, 0, 255); int(lookOf(s.look).theme, 0, 31); int(0, 0, 31); int(+(s.place === 'top'), 0, 1); int(full ? 1 : 2, 0, 2); int(small ? 32 : 48, 0, 120); int(small ? 16 : 24, 16, 64); int(small ? 2 : 4, 0, 16); int(0, 0, 32); int(0, 0, 32); int(100, 20, 100); int(0, 0, 5);
  int({ auto: -1, off: 0, on: 1 }[s.outlines], -1, 1); int(7, 0, 7); int(0, 0, 3); int(walls[wallOf(s)], 0, 255);
  // clearTiles clearDark clearInkFixed labels zones start settings magnify skyFall wallpaperAccent visualizerCover desktopStrip searchText volumeSlider volumePercent musicArtist musicCompact networkCompact resourceBars dateWeatherTime clockWeatherSeconds
  flags([1, 0, 0, 0, full && s.zones, s.start, s.gear, s.magnify, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 1, 0, 0]);
  for (const list of [s.before, s.after]) { add(list.length, 7); for (const id of list) { add(widgets[id][0], 7); flags([0, 0]); } }
  let check = 0; for (const bit of bits) check = (check << 1 & 255) ^ ((check >> 7 & 1) !== +bit ? 7 : 0);
  add(check, 8);
  return 'fluidbar-' + bits.match(/.{1,5}/g).map(five => '0123456789ABCDEFGHJKMNPQRSTVWXYZ'[parseInt(five.padEnd(5, '0'), 2)]).join('');
};

const button = (data, value, inside) => { const b = node(`<button type="button">${inside}</button>`); b.dataset[data] = value; return b; };
document.getElementById('looks').append(...looks.map(l => { const li = document.createElement('li'); li.append(button('lookIs', l.id, both(l.en, l.pl))); return li; }));
document.getElementById('walls').append(...Object.keys(walls).map((id, i) => { const b = button('wallIs', id, ''); b.style.backgroundPositionY = i * 100 / 9 + '%'; b.ariaLabel = `Wallpaper / Tapeta ${i + 1}`; return b; }));
document.getElementById('chips').append(...Object.entries(widgets).map(([id, [, en, pl]]) => button('widgetIs', id, both(en, pl))));
document.addEventListener('click', e => {
  const b = e.target.closest?.('button'); if (!b) return;
  if (b.dataset.lookIs) set({ look: b.dataset.lookIs });
  else if (b.dataset.wallIs) set({ wall: b.dataset.wallIs });
  else if (b.dataset.widgetIs) toggle(b.dataset.widgetIs);
  else if (b.dataset.set) set({ [b.dataset.set]: b.value });
  else if (b.id === 'start-over') { for (const id of [...windows.keys()]) close(id); set(fresh()); }
});
setup.addEventListener('change', e => { if (e.target.matches('input')) set({ [e.target.name]: e.target.checked }); });
new ResizeObserver(() => { if (desk.clientWidth < 100) return; fit(); if (pop) settle(); for (const w of windows.values()) w.style.left = clamp(w.offsetLeft, 60 - w.offsetWidth, Math.max(8, desk.clientWidth - w.offsetWidth - 8)) + 'px'; }).observe(desk);
new MutationObserver(() => { draw(); for (const id of windows.keys()) fill(id); }).observe(root, { attributeFilter: ['lang'] });

desk.append(dock, tip, dim, warm); draw(); panel();
// For the rest of the page: put on a look, or type into the dock's search.
window.dockDemo = {
  wear: look => { set({ ...fresh(), wall: '', before: [], ...look }); desk.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth', block: 'center' }); },
  type: text => { if (!state.start) set({ start: true }); desk.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth', block: 'center' }); show('start', cards.start()); const f = pop.querySelector('.field'); f.value = text; f.dispatchEvent(new Event('input', { bubbles: true })); },
  codeOf, fresh
};
}
