// Saturday 5 December 2026: the stories on the page, with the drawn scene for each.
// Every item happened, or was first reported, on Sat 5 Dec 2026 (checked against the
// Wikipedia current-events portal for that day and the outlets named in `src`).
// Scenes are functions (w, h, uid) -> SVG markup, built from the kit in front.html;
// leads are drawn about 329 x 78 and cards about 195 x 62, so scenes scale with w and h.

const DAY = { name: 'Saturday 5 December 2026', pre: 'Saturday', gold: '5 December', post: '2026', word: 'Saturday', dm: '5 DECEMBER' };
const SUMMARY = 'Russian strikes kill 8 in Ukraine · Pakistan mine siege ends · US executes Fort Hood gunman · Gambia votes';

const NUMS = [
  ['148', 'drones and missiles fired at Ukraine', '#5b3a8c'],
  ['8', 'hostages dead at Reko Diq mine', '#b0245a'],
  ['1961', 'last US military execution', '#1f4e79'],
  ['5', 'tankers ablaze, Iran says', '#b07a12'],
  ['1.15m', 'Gambians registered to vote', '#2a7a3b'],
];

// [UTC time, event, row (0 above the line, 1 below)]
const UTC = [
  ['≈04:00', 'Tianwen-2 touches asteroid', 0],
  ['04:56', 'Tanker hit off Fujairah', 1],
  ['08:00', 'Gambia polls open', 0],
  ['12:30', 'Chelsea 3–0 Liverpool', 1],
  ['14:00', 'Hadjar takes F1 pole', 0],
  ['17:00', 'Gambia polls close', 1],
  ['19:17', 'Hasan executed', 0],
  ['21:00', 'SpaceX NROL-132', 1],
];

/* ---- props drawn only for today's scenes ---- */
const dam = (w, y, hgt = 16) => `<rect x="0" y="${y}" width="${w}" height="${hgt}" fill="#9aa3ad"/>` +
  Array.from({ length: Math.floor(w / 22) }, (_, i) => `<rect x="${6 + i * 22}" y="${y + 4}" width="12" height="${hgt - 4}" fill="#6f7884"/><rect x="${4 + i * 22}" y="${y - 7}" width="16" height="7" fill="#b9c0c8"/>`).join('') +
  `<rect x="0" y="${y - 2}" width="${w}" height="3" fill="#d7dce1"/>`;
const tent = (x, base, s = 1, c = '#e9e2d0') => `<g transform="translate(${x} ${base}) scale(${s})"><polygon points="-18,0 0,-22 18,0" fill="${c}" stroke="#8a8170"/><polygon points="-3,0 0,-10 3,0" fill="#5a5245"/></g>`;
const coin = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f2a900" stroke="#b37a00" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${r * .78}" fill="none" stroke="#ffd36b" stroke-width="1.5"/>` +
  `<text x="${x}" y="${y + r * .38}" text-anchor="middle" font-family="Bahnschrift" font-weight="700" font-size="${r * 1.1}" fill="#fff">₿</text>`;
const f1car = (x, y, s = 1, c = '#1e2a78') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-30" y="-4" width="60" height="8" rx="3" fill="${c}"/><rect x="-6" y="-10" width="16" height="7" rx="3" fill="${c}"/><circle cx="2" cy="-10" r="3.6" fill="#f2c230"/>` +
  `<rect x="-36" y="-8" width="6" height="12" fill="#d0342c"/><rect x="28" y="-2" width="10" height="4" fill="#d0342c"/><circle cx="-20" cy="5" r="6" fill="#111"/><circle cx="20" cy="5" r="6" fill="#111"/></g>`;
const drum = (x, base, c, w = 22) => `<rect x="${x}" y="${base - w * 1.2}" width="${w}" height="${w * 1.2}" rx="2" fill="${c}" stroke="#0004"/><ellipse cx="${x + w / 2}" cy="${base - w * 1.2}" rx="${w / 2}" ry="3" fill="#0006"/>` +
  `<rect x="${x + w / 2 - 3}" y="${base - w * 1.2 - 2}" width="6" height="4" fill="#111"/>`;
const probe = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-7" y="-7" width="14" height="14" fill="#d8b04a" stroke="#7a5c2e"/><rect x="-30" y="-4" width="21" height="8" fill="#2a4c8f" stroke="#9fb4cc"/><rect x="9" y="-4" width="21" height="8" fill="#2a4c8f" stroke="#9fb4cc"/><line x1="0" y1="7" x2="0" y2="18" stroke="#c9ced6" stroke-width="2"/></g>`;
const rocks = (x, y, n, seed = 4, spread = 50) => { const r = seeded(seed); let s = ''; for (let i = 0; i < n; i++) s += `<ellipse cx="${(x + r() * spread).toFixed(1)}" cy="${(y + r() * 20).toFixed(1)}" rx="${(2 + r() * 2.5).toFixed(1)}" ry="${(1.6 + r() * 2).toFixed(1)}" fill="#7a6a55"/>`; return s; };
const car = (x, base, c = '#2b3540', s = 1) => `<g transform="translate(${x} ${base}) scale(${s})"><rect x="-20" y="-12" width="40" height="9" rx="3" fill="${c}"/><path d="M-12 -12 L-8 -20 L8 -20 L12 -12 Z" fill="${c}"/><rect x="-7" y="-18" width="14" height="5" fill="#9fc3df"/><circle cx="-11" cy="-2" r="4" fill="#111"/><circle cx="11" cy="-2" r="4" fill="#111"/></g>`;
const usFlag = (x, y, w = 34, h = 20) => flag(x, y, ['#b22234', '#fff', '#b22234', '#fff', '#b22234', '#fff', '#b22234'], w, h) + `<rect x="${x}" y="${y}" width="${w * .42}" height="${h * .55}" fill="#3c3b6e"/>`;
const chequers = (w, y) => Array.from({ length: Math.ceil(w / 6) }, (_, i) => `<rect x="${i * 6}" y="${y}" width="6" height="4" fill="${i % 2 ? '#111' : '#fff'}"/>`).join('');
const hut = (x, base, w = 18, c = '#c9a46c') => `<rect x="${x}" y="${base - w * .6}" width="${w}" height="${w * .6}" fill="${c}"/><rect x="${x - 2}" y="${base - w * .7}" width="${w + 4}" height="${w * .14}" fill="#7a5c3e"/>`;
const tower = (x, base, h, c = '#4a4f57') => `<path d="M${x - h * .25} ${base} L${x} ${base - h} L${x + h * .25} ${base} M${x - h * .17} ${base - h * .35} H${x + h * .17}" stroke="${c}" stroke-width="2.6" fill="none"/>`;
const truck = (x, base, c = '#5d6b3a') => `<rect x="${x}" y="${base - 12}" width="30" height="10" rx="2" fill="${c}"/><rect x="${x + 22}" y="${base - 17}" width="10" height="7" fill="${c}"/><circle cx="${x + 6}" cy="${base - 2}" r="3.5" fill="#222"/><circle cx="${x + 25}" cy="${base - 2}" r="3.5" fill="#222"/>`;

const LEADS = [
  { kick: 'Ukraine · War', head: 'Russian strikes kill at least 8 across Ukraine',
    deck: '123 drones and 25 cruise missiles overnight; the road over Kaniv’s Dnipro dam is shut.',
    why: 'EU: may amount to war crimes.',
    src: 'Euronews · Kyiv Post · Zelensky', sure: 'CONFIRMED', label: '8 KILLED',
    region: 'RUSSIA–UKR.', field: 'war', ll: [31.5, 49.75], pin: 'Kaniv',
    art: (w, h, u) => sky(u, w, h, 'night') + stars(w, h, 30, 4) +
      missile(10, 54, 120, 14) + missile(60, 60, 220, 22) + drone(268, 16, 1, '#c9ced6') + drone(296, 30, .8, '#c9ced6') + drone(240, 34, .7, '#c9ced6') +
      burst(120, 14, 9) + burst(220, 22, 8, '#ff7b39') + sea(w, h, 66, '#22476a') + dam(w, 54, 14) +
      `<g transform="translate(270 47)"><rect x="-26" y="-9" width="52" height="13" rx="2" fill="#c0161f" stroke="#fff" stroke-width="1.2"/>${say(0, 1, 'ROAD SHUT', 9.5)}</g>` + fire(160, 54, .55) + smoke(150, 40, .5, '#555') },
  { kick: 'Pakistan · Attack', head: 'Pakistan mine siege ends: 8 hostages dead',
    deck: 'Troops kill all 7 gunmen at the Reko Diq camp; 3 foreigners are among the dead.',
    why: 'Barrick halts the huge mine.',
    src: 'Govt · Dawn · Al Jazeera', sure: 'OFFICIAL', label: '8 HOSTAGES DEAD',
    region: 'SOUTH ASIA', field: 'terror', ll: [62.2, 29.1], pin: 'Reko Diq',
    art: (w, h, u) => sky(u, w, h, 'heat') + mountains(w, 58, '#b98a55', '#9a6f43') + ground(w, h, 58, '#c9a46c') +
      hut(30, 62, 30, '#e9e2d0') + hut(70, 62, 24, '#d8c7a4') + hut(104, 62, 26, '#e9e2d0') + tower(250, 62, 44) + smoke(60, 34, .6, '#4d4d4d') + smoke(110, 30, .5, '#5b5b5b') +
      truck(150, 74) + truck(190, 74) },
  { kick: 'United States · Justice', head: 'Firing squad executes Fort Hood gunman',
    deck: 'Nidal Hasan killed 13 people at the Texas base in 2009.',
    why: 'Army’s first since 1961.',
    src: 'US Army · Al Jazeera · AP', sure: 'CONFIRMED', label: 'FIRST SINCE 1961',
    region: 'N. AMERICA', field: 'justice', ll: [-97.8, 31.1], pin: 'Fort Hood',
    art: (w, h, u) => sky(u, w, h, 'grey') + `<rect x="20" y="26" width="${w - 40}" height="44" fill="#b8ae98"/><polygon points="16,26 ${w / 2},10 ${w - 16},26" fill="#a79c84"/>` +
      say(w / 2, 52, 'FORT HOOD · TEXAS', 15, '#3a3326') + usFlag(w - 60, 6, 34, 20) + ground(w, h, 70, '#8c8f86') },
];

const CARDS = [
  { kick: 'The Gambia · Vote', head: 'Gambians vote by dropping marbles', deck: 'Barrow seeks a third term against six rivals.',
    src: 'IEC · Al Jazeera', sure: 'CONFIRMED', label: 'MARBLE VOTE', region: 'AFRICA', field: 'election', ll: [-16.6, 13.45], pin: 'Banjul',
    art: (w, h, u) => sky(u, w, h, 'day') + sun(170, 14, 9) + ground(w, h, 52, '#c9a46c') + drum(40, 56, '#1f4e9e', 26) + drum(84, 56, '#2a7a3b', 26) + drum(128, 56, '#c8102e', 26) +
      `<circle cx="97" cy="12" r="5" fill="#dfe9f3" stroke="#6b7a8a"/>` },
  { kick: 'Sudan · War', head: 'Drones killed 35 civilians in Sudan', deck: 'Reported Sat: wedding guests among the dead.',
    src: 'Al Jazeera · AFP', sure: 'CONFIRMED', label: '35 KILLED', region: 'AFRICA', field: 'war', ll: [29.7, 12.9], pin: 'Kordofan',
    art: (w, h, u) => sky(u, w, h, 'dusk') + ground(w, h, 46, '#b98a55') + hut(20, 50, 22) + hut(56, 50, 18, '#d8b97f') + hut(150, 50, 22) + drone(120, 14, 1.1, '#2b2f36') + burst(100, 40, 10) + smoke(84, 28, .45, '#4d4d4d') },
  { kick: 'Iran · Gulf', head: 'Iran says 5 tankers burned in Gulf', deck: 'UKMTO: tanker hit off Fujairah; crew safe.',
    src: 'IRGC · UKMTO · AJ', sure: 'CLAIM', label: '5 TANKERS', region: 'MIDDLE EAST', field: 'shipping', ll: [56.6, 25.9], pin: 'Hormuz',
    art: (w, h, u) => sky(u, w, h, 'dusk') + sea(w, h, 34, '#2d5f86') + ship(14, 40, 70, '#7a2b22') + ship(110, 48, 66, '#5b2d28') + fire(56, 40, .5) + fire(148, 48, .45) + smoke(44, 24, .4, '#3d3d3d') + smoke(136, 30, .35, '#3d3d3d') },
  { kick: 'Gaza · Weather', head: 'Rain floods 12 tent camps in Gaza', deck: 'More than 4,000 displaced people are hit.',
    src: 'Gaza media office · AJ', sure: 'OFFICIAL', label: 'CAMPS FLOODED', region: 'MIDDLE EAST', field: 'humanitarian', ll: [34.4, 31.4], pin: 'Gaza',
    art: (w, h, u) => sky(u, w, h, 'storm') + rain(w, 46, 40, 5) + tent(30, 46) + tent(72, 44, .9, '#dcd3bf') + tent(114, 46) + tent(156, 45, .85, '#dcd3bf') + `<rect x="0" y="46" width="${w}" height="${h - 46}" fill="#7a8a96"/>` + wave(w, 52, '#5f7f99') },
  { kick: 'Qatar · Diplomacy', head: 'Iran at Doha Forum: US war failed', deck: 'Guterres urges free passage via Hormuz.',
    src: 'Al Jazeera · Euronews', sure: 'CONFIRMED', label: 'DOHA FORUM', region: 'MIDDLE EAST', field: 'diplomacy', ll: [51.5, 25.3], pin: 'Doha',
    art: (w, h, u) => sky(u, w, h, 'dusk') + skyline(w, 46, 15, '#4a3a5a', '#f6d55c', 26) + `<rect x="0" y="46" width="${w}" height="${h - 46}" fill="#2d3f5c"/>` + `<rect x="40" y="40" width="${w - 80}" height="8" fill="#5a3c2a"/>` + person(70, 40, '#14202e', .6) + person(98, 40, '#1f4e79', .6) + person(126, 40, '#14202e', .6) },
  { kick: 'China · Space', head: 'Tianwen-2 collects asteroid samples', deck: 'Over 1 billion km away; it heads home in 2027.',
    src: 'CNSA · CCTV · Reuters', sure: 'OFFICIAL', label: 'FIRST SAMPLES', region: 'EAST ASIA', field: 'space', ll: [116.4, 39.9], pin: 'Beijing',
    art: (w, h, u) => `<rect width="${w}" height="${h}" fill="#070d1c"/>` + stars(w, h * 2, 30, 3) + `<ellipse cx="${w / 2}" cy="${h + 6}" rx="${w * .55}" ry="22" fill="#6b5e50"/>` + rocks(40, 48, 9, 2, 110) + probe(w / 2, 22, .9) },
  { kick: 'Venezuela · Politics', head: 'Stones thrown at Machado’s convoy', deck: 'The opposition leader was unhurt.',
    src: 'Reuters · France 24', sure: 'CONFIRMED', label: 'CONVOY HIT', region: 'LATIN AM.', field: 'politics', ll: [-69.7, 9.05], pin: 'Guanare',
    art: (w, h, u) => sky(u, w, h, 'day') + mountains(w, 40, '#6f9a6a', '#5a8256') + ground(w, h, 40, '#8f8a7a') + car(52, 56, '#2b3540') + car(100, 56, '#5a6672') + car(148, 56, '#2b3540') + rocks(40, 22, 10, 8, 120) },
  { kick: 'UAE · Formula 1', head: 'Hadjar takes his first F1 pole', deck: 'Red Bull driver starts Abu Dhabi finale first.',
    src: 'Formula1.com · F24', sure: 'CONFIRMED', label: 'POLE', region: 'MIDDLE EAST', field: 'sport', ll: [54.6, 24.45], pin: 'Abu Dhabi',
    art: (w, h, u) => sky(u, w, h, 'dusk') + `<rect x="0" y="34" width="${w}" height="${h - 34}" fill="#3d4046"/>` + chequers(w, 30) + f1car(110, 50, 1) + say(58, 26, 'P1', 22, '#fff') },
  { kick: 'England · Football', head: 'Chelsea beat 10-man Liverpool 3–0', deck: 'Liverpool had a man sent off.',
    src: 'ESPN · Al Jazeera', sure: 'CONFIRMED', label: 'CHE 3–0 LIV', region: 'W. EUROPE', field: 'sport', ll: [-0.19, 51.48], pin: 'London',
    art: (w, h, u) => pitch(w, h) + ball(70, 32, 10) + `<rect x="128" y="18" width="12" height="16" rx="1" fill="#d0342c" transform="rotate(12 134 26)"/>` },
  { kick: 'Global · AI & crypto', head: 'AI labs: crypto flaws not urgent', deck: 'OpenAI, Anthropic say; Bitcoin $44,600.',
    src: 'TechCrunch · CoinDesk', sure: 'OFFICIAL', label: 'BTC $44,600', region: 'SPACE/GLOBAL', field: 'tech', ll: [-122.4, 37.8], pin: 'San Francisco',
    art: (w, h, u) => sky(u, w, h, 'night') + stars(w, h, 14, 7) + coin(56, 31, 22) + `<path d="M48 10 L60 30 L52 38 L64 52" stroke="#14202e" stroke-width="2.4" fill="none"/>` +
      `<rect x="100" y="16" width="80" height="30" rx="4" fill="#0f1c33" stroke="#9fb4cc"/>` + say(140, 36, '$44,600 ▲', 13, '#55e07a') },
];

const BRIEFS = [
  ['RUSSIA–UKR.', 'Ukraine', 'IAEA truce to fix Zaporizhzhia plant power', 'IAEA'],
  ['W. EUROPE', 'Estonia', 'France to halve visas for Russians', 'France 24'],
  ['W. EUROPE', 'Italy', '1,000+ march in Rome against new law', 'Al Jazeera'],
  ['W. EUROPE', 'UK', 'MI6 chief warns of “catastrophic” AI', 'Al Jazeera'],
  ['W. EUROPE', 'England', 'Fans block Man Utd bus; Utd win 3–1', 'France 24'],
  ['W. EUROPE', 'England', 'Women beat Ukraine 3–0, reach 2027 WC', 'France 24'],
  ['MIDDLE EAST', 'Saudi', 'Houthi missile hits Farasan pier', 'Al Jazeera'],
  ['MIDDLE EAST', 'Lebanon', 'Hezbollah vows protests “indefinitely”', 'France 24'],
  ['MIDDLE EAST', 'Qatar', 'Hormuz crisis cost “billions”: minister', 'Euronews'],
  ['SOUTH ASIA', 'Pakistan', 'First winter rain kills 2 in Karachi', 'Dawn'],
  ['SOUTH ASIA', 'Afghan.', 'Landslide in Kunar kills 3', 'Xinhua'],
  ['SOUTH ASIA', 'India', '“Man-eater” tiger missing from Chennai zoo', 'AFP'],
  ['EAST ASIA', 'China', 'Shanghai 25.2°C beats 1921 Dec. record', 'Xinhua'],
  ['SE ASIA', 'Vietnam', 'Gas blast fells HCMC eatery, 6 hurt', 'VnExpress'],
  ['OCEANIA', 'Nauru', 'HIV tests for travellers from Fiji', 'ABC'],
  ['AFRICA', 'Uganda', 'Bus–taxi crash in Kassanda kills 10', 'Xinhua'],
  ['LATIN AM.', 'Ecuador', 'Flash flood in Manabí kills 3', 'El Universo'],
  ['LATIN AM.', 'Brazil', 'Bolsonaro leaves hospital', 'Reuters'],
  ['N. AMERICA', 'US', 'Mangione asks for 25 years: “not a hero”', 'Al Jazeera'],
  ['N. AMERICA', 'US', 'SpaceX launches NROL-132 spy satellites', 'SF Now'],
  ['W. EUROPE', 'Belgium', 'De Wever calls crisis budget talks', 'Reuters'],
  ['SOUTH ASIA', 'India', 'SpiceJet grounds scheduled flights to 10 Dec', 'Biz Today'],
].map(([region, place, text, src]) => ({ region, place, text, src }));

const CHECK = '<b>Date check · left out, not 5 Dec:</b> US F-16 down near Hormuz · Fujian tunnel fire · Waltz named press secretary · Bolton sentenced (all 4 Dec) · Plateau raids (3–4 Dec) · chess (5 Dec was a rest day)';
const FOOT = 'A record, not a forecast: compiled 6 Dec from reports of 5 Dec';
