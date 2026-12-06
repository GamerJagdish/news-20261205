// Saturday 5 December 2026: the stories on the page, with the drawn scene for each.
// Every item happened, or was first reported, on Sat 5 Dec 2026 (checked against the
// Wikipedia current-events portal for that day and the outlets named in `src`).
// Scenes are functions (w, h, uid) -> SVG markup, built from the kit in front.html.

const DAY = { name: 'Saturday 5 December 2026', word: 'Saturday', dm: '5 DECEMBER' };
const SUMMARY = 'Russia pounds Kyiv and Kaniv dam · Pakistan mine siege ends · US executes Fort Hood gunman';

const NUMS = [
  ['148', 'drones + cruise missiles · 1'],
  ['8 dead', 'hostages, Reko Diq mine · 2'],
  ['1961', 'last US military execution · 4'],
  ['1.15m', 'Gambians registered · 5'],
  ['1 bn km', 'Tianwen-2 from Earth · 9'],
  ['1:23.956', 'Hadjar’s pole lap · 10'],
];

const UTC = [
  ['≈04:00', 'Tianwen-2 touches asteroid'],
  ['04:56', 'Tanker hit off Fujairah'],
  ['08:00', 'Gambia polls open'],
  ['14:00', 'Hadjar on pole'],
  ['19:17', 'Hasan executed'],
  ['21:00', 'SpaceX NROL-132'],
];

/* ---- props drawn only for today's scenes ---- */
const dam = (w, y, hgt = 26) => `<rect x="0" y="${y}" width="${w}" height="${hgt}" fill="#9aa3ad"/>` +
  Array.from({ length: Math.floor(w / 26) }, (_, i) => `<rect x="${8 + i * 26}" y="${y + 6}" width="14" height="${hgt - 6}" fill="#6f7884"/><rect x="${6 + i * 26}" y="${y - 10}" width="18" height="10" fill="#b9c0c8"/>`).join('') +
  `<rect x="0" y="${y - 3}" width="${w}" height="4" fill="#d7dce1"/>`;
const tent = (x, base, s = 1, c = '#e9e2d0') => `<g transform="translate(${x} ${base}) scale(${s})"><polygon points="-18,0 0,-22 18,0" fill="${c}" stroke="#8a8170"/><polygon points="-3,0 0,-10 3,0" fill="#5a5245"/></g>`;
const coin = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f2a900" stroke="#b37a00" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${r * .78}" fill="none" stroke="#ffd36b" stroke-width="1.5"/>` +
  `<text x="${x}" y="${y + r * .38}" text-anchor="middle" font-family="Bahnschrift" font-weight="700" font-size="${r * 1.1}" fill="#fff">₿</text>`;
const f1car = (x, y, s = 1, c = '#1e2a78') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-30" y="-4" width="60" height="8" rx="3" fill="${c}"/><rect x="-6" y="-10" width="16" height="7" rx="3" fill="${c}"/><circle cx="2" cy="-10" r="3.6" fill="#f2c230"/>` +
  `<rect x="-36" y="-8" width="6" height="12" fill="#d0342c"/><rect x="28" y="-2" width="10" height="4" fill="#d0342c"/><circle cx="-20" cy="5" r="6" fill="#111"/><circle cx="20" cy="5" r="6" fill="#111"/></g>`;
const drum = (x, base, c, w = 22) => `<rect x="${x}" y="${base - w * 1.3}" width="${w}" height="${w * 1.3}" rx="2" fill="${c}" stroke="#0004"/><ellipse cx="${x + w / 2}" cy="${base - w * 1.3}" rx="${w / 2}" ry="3" fill="#0006"/>` +
  `<rect x="${x + w / 2 - 3}" y="${base - w * 1.3 - 2}" width="6" height="4" fill="#111"/>`;
const probe = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-7" y="-7" width="14" height="14" fill="#d8b04a" stroke="#7a5c2e"/><rect x="-30" y="-4" width="21" height="8" fill="#2a4c8f" stroke="#9fb4cc"/><rect x="9" y="-4" width="21" height="8" fill="#2a4c8f" stroke="#9fb4cc"/><line x1="0" y1="7" x2="0" y2="20" stroke="#c9ced6" stroke-width="2"/></g>`;
const rocks = (x, y, n, seed = 4) => { const r = seeded(seed); let s = ''; for (let i = 0; i < n; i++) s += `<ellipse cx="${(x + r() * 50).toFixed(1)}" cy="${(y + r() * 26).toFixed(1)}" rx="${(2 + r() * 2.5).toFixed(1)}" ry="${(1.6 + r() * 2).toFixed(1)}" fill="#7a6a55"/>`; return s; };
const car = (x, base, c = '#2b3540', s = 1) => `<g transform="translate(${x} ${base}) scale(${s})"><rect x="-20" y="-12" width="40" height="9" rx="3" fill="${c}"/><path d="M-12 -12 L-8 -20 L8 -20 L12 -12 Z" fill="${c}"/><rect x="-7" y="-18" width="14" height="5" fill="#9fc3df"/><circle cx="-11" cy="-2" r="4" fill="#111"/><circle cx="11" cy="-2" r="4" fill="#111"/></g>`;
const warn = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><polygon points="0,-18 19,14 -19,14" fill="#f2c230" stroke="#222" stroke-width="2"/>${say(0, 11, '!', 22, '#222')}</g>`;
const fortWall = (w, top) => `<rect x="0" y="${top + 6}" width="${w}" height="44" fill="#b8ae98"/>` +
  Array.from({ length: Math.ceil(w / 16) }, (_, i) => `<rect x="${i * 16}" y="${top}" width="10" height="8" fill="#b8ae98"/>`).join('');
const usFlag = (x, y) => flag(x, y, ['#b22234', '#fff', '#b22234', '#fff', '#b22234'], 26, 16) + `<rect x="${x}" y="${y}" width="11" height="9" fill="#3c3b6e"/>`;
const chequers = (w, y) => Array.from({ length: Math.ceil(w / 5) }, (_, i) => `<rect x="${i * 5}" y="${y}" width="5" height="4" fill="${i % 2 ? '#111' : '#fff'}"/>`).join('');
const screen = (x, y, w, h, lines, col = '#55e07a') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#0f1c33" stroke="#9fb4cc" stroke-width="2"/>` +
  lines.map((t, i) => `<text x="${x + 6}" y="${y + 14 + i * 10}" font-family="Consolas" font-size="8" fill="${col}">${t}</text>`).join('');

const LEAD = {
  kick: 'Kyiv · Kaniv · Zaporizhzhia · War',
  head: 'Russia pounds Kyiv and the Kaniv dam; at least 8 dead',
  deck: '123 drones, 25 cruise missiles and ballistic missiles, Zelensky says. The road over Kaniv’s Dnipro dam is shut. Strikes kill 4 in Zaporizhzhia and 4 elsewhere.',
  why: 'EU’s Kallas: such strikes “could amount to war crimes”.',
  when: 'Sat 5 Dec',
  src: 'Zelensky · Euronews · Reuters · Moscow Times',
  sure: 'CONFIRMED', label: '148 DRONES & MISSILES · DAM SHUT',
  region: 'RUSSIA–UKR.', field: 'war', ll: [31.5, 49.75], pin: 'Kaniv',
  art: (w, h, u) => sky(u, w, h, 'night') + stars(w, h, 34, 4) +
    missile(-10, 100, 96, 30) + missile(40, 150, 210, 52) +
    drone(250, 36, 1.1, '#c9ced6') + drone(222, 22, .9, '#c9ced6') + drone(272, 62, .8, '#c9ced6') +
    burst(96, 30, 11) + burst(210, 52, 10, '#ff7b39') +
    say(14, 66, '123', 30, '#f2b544', 'start') + say(72, 66, 'DRONES', 14, '#f4ead2', 'start', 600) +
    say(14, 94, '25', 26, '#ff8a80', 'start') + say(52, 94, 'CRUISE MISSILES', 13, '#f4ead2', 'start', 600) +
    sea(w, h, 128, '#22476a') + dam(w, 116, 28) +
    `<g transform="translate(232 98)"><rect x="-26" y="-12" width="52" height="16" rx="2" fill="#c0161f" stroke="#fff" stroke-width="1.5"/>${say(0, 1, 'ROAD SHUT', 10.5)}</g>` +
    smoke(110, 106, .6, '#555') + fire(126, 116, .7),
};

const CARDS = [
  { kick: 'Balochistan · Attack', head: 'Pakistan mine siege ends; 8 hostages dead', deck: 'An Australian and 2 South Africans among them; 7 gunmen killed.',
    src: 'Govt · Dawn · Al Jazeera', sure: 'OFFICIAL', label: '8 HOSTAGES DEAD', region: 'SOUTH ASIA', field: 'terror', ll: [62.2, 29.1], pin: 'Reko Diq',
    art: (w, h, u) => sky(u, w, h, 'heat') + mountains(w, 84, '#b98a55', '#9a6f43') + ground(w, h, 84, '#c9a46c') + `<rect x="10" y="62" width="30" height="22" fill="#e9e2d0"/><rect x="44" y="66" width="24" height="18" fill="#d8c7a4"/>` + `<path d="M70 84 L80 44 L90 84" stroke="#4a4f57" stroke-width="3" fill="none"/>` + smoke(24, 44, .55, '#4d4d4d') },
  { kick: 'Strait of Hormuz · Shipping', head: 'Iran says 5 tankers are ablaze in Hormuz', deck: 'UKMTO: a projectile hit a tanker off Fujairah; crew safe.',
    src: 'IRGC · UKMTO · Al Jazeera', sure: 'CLAIM', label: '5 TANKERS', region: 'MIDDLE EAST', field: 'shipping', ll: [56.6, 25.9], pin: 'Hormuz',
    art: (w, h, u) => sky(u, w, h, 'dusk') + sea(w, h, 66, '#2d5f86') + ship(2, 70, 46, '#7a2b22') + ship(44, 92, 44, '#5b2d28') + fire(30, 70, .55) + fire(70, 92, .5) + smoke(20, 46, .45, '#3d3d3d') + smoke(58, 70, .4, '#3d3d3d') },
  { kick: 'Texas · Justice', head: 'US Army executes Fort Hood gunman', deck: 'By firing squad: its first execution since 1961. Hasan killed 13 in 2009.',
    src: 'US Army · Al Jazeera · AP', sure: 'CONFIRMED', label: 'FIRST SINCE 1961', region: 'N. AMERICA', field: 'justice', ll: [-97.8, 31.1], pin: 'Fort Hood',
    art: (w, h, u) => sky(u, w, h, 'grey') + fortWall(w, 48) + usFlag(60, 14) + say(30, 84, '1961', 20, '#14202e') + ground(w, h, 98, '#8c8f86') },
  { kick: 'The Gambia · Election', head: 'Gambians vote by dropping marbles in drums', deck: 'Barrow seeks a third term; results due Sunday.',
    src: 'IEC · Al Jazeera · France 24', sure: 'CONFIRMED', label: 'MARBLE VOTE', region: 'AFRICA', field: 'election', ll: [-16.6, 13.45], pin: 'Banjul',
    art: (w, h, u) => sky(u, w, h, 'day') + sun(74, 18, 10) + ground(w, h, 98, '#c9a46c') + drum(6, 98, '#1f4e9e') + drum(34, 98, '#2a7a3b') + drum(62, 98, '#c8102e') +
      `<circle cx="45" cy="44" r="5" fill="#dfe9f3" stroke="#6b7a8a"/><path d="M45 50 L45 62" stroke="#6b7a8a" stroke-dasharray="2 2"/>` + people(10, 120, 8, 6) },
  { kick: 'AI · Crypto', head: 'OpenAI and Anthropic play down crypto flaws', deck: '“Not an immediate threat.” Bitcoin back to $44,600.',
    src: 'TechCrunch · Business Insider · CoinDesk', sure: 'OFFICIAL', label: 'BTC $44,600', region: 'SPACE/GLOBAL', field: 'tech', ll: [-122.4, 37.8], pin: 'San Fran.',
    art: (w, h, u) => sky(u, w, h, 'night') + stars(w, h, 12, 7) + coin(45, 46, 24) + `<path d="M36 22 L48 44 L40 52 L54 72" stroke="#14202e" stroke-width="2.6" fill="none"/>` +
      `<rect x="10" y="80" width="70" height="16" rx="3" fill="#0f1c33" stroke="#9fb4cc"/>` + say(45, 92, '$44,600 ▲', 11, '#55e07a') },
  { kick: 'Doha · Diplomacy', head: 'Iran tells Doha Forum US war aims failed', deck: 'Guterres urges free passage through Hormuz.',
    src: 'Al Jazeera · Euronews', sure: 'CONFIRMED', label: 'DOHA FORUM', region: 'MIDDLE EAST', field: 'diplomacy', ll: [51.5, 25.3], pin: 'Doha',
    art: (w, h, u) => sky(u, w, h, 'dusk') + skyline(w, 86, 15, '#4a3a5a', '#f6d55c', 40) + `<rect x="0" y="86" width="${w}" height="${h - 86}" fill="#2d3f5c"/>` + podium(28, 112) + person(45, 70, '#14202e', .7) },
  { kick: 'Gaza · Weather', head: 'Overnight rain floods 12 tent camps in Gaza', deck: 'More than 4,000 displaced people hit.',
    src: 'Gaza media office · Al Jazeera', sure: 'OFFICIAL', label: '12 CAMPS FLOODED', region: 'MIDDLE EAST', field: 'humanitarian', ll: [34.4, 31.4], pin: 'Gaza',
    art: (w, h, u) => sky(u, w, h, 'storm') + rain(w, 70, 34, 5) + tent(18, 82) + tent(50, 80, .9, '#dcd3bf') + tent(78, 84, .8) + `<rect x="0" y="82" width="${w}" height="${h - 82}" fill="#7a8a96"/>` + wave(w, 92, '#5f7f99') },
  { kick: 'Beijing · Space', head: 'China’s Tianwen-2 samples an asteroid', deck: 'More than 1 billion km from Earth.',
    src: 'CNSA · CCTV · Reuters', sure: 'OFFICIAL', label: 'SAMPLE TAKEN', region: 'EAST ASIA', field: 'space', ll: [116.4, 39.9], pin: 'Beijing',
    art: (w, h, u) => `<rect width="${w}" height="${h}" fill="#070d1c"/>` + stars(w, h * 2, 26, 3) + `<ellipse cx="45" cy="104" rx="56" ry="26" fill="#6b5e50"/>` + rocks(14, 88, 10, 2) + probe(45, 52, 1) + `<circle cx="45" cy="76" r="3" fill="#f6d55c"/>` },
  { kick: 'Abu Dhabi · Formula 1', head: 'Hadjar takes his first F1 pole', deck: 'Red Bull, 0.117 s ahead of champion Antonelli.',
    src: 'Formula1.com · France 24', sure: 'CONFIRMED', label: 'POLE 1:23.956', region: 'MIDDLE EAST', field: 'sport', ll: [54.6, 24.45], pin: 'Abu Dhabi',
    art: (w, h, u) => sky(u, w, h, 'dusk') + `<rect x="0" y="66" width="${w}" height="${h - 66}" fill="#3d4046"/>` + chequers(w, 62) + f1car(46, 88, 1) + say(45, 40, 'P1', 26, '#fff') },
  { kick: 'Venezuela · Politics', head: 'Stones thrown at Machado’s convoy', deck: 'No one hurt on her pilgrimage to Guanare.',
    src: 'Reuters · France 24 · Al Jazeera', sure: 'CONFIRMED', label: 'CONVOY HIT', region: 'LATIN AM.', field: 'politics', ll: [-69.7, 9.05], pin: 'Guanare',
    art: (w, h, u) => sky(u, w, h, 'day') + mountains(w, 76, '#6f9a6a', '#5a8256') + ground(w, h, 76, '#8f8a7a') + car(26, 100, '#2b3540') + car(70, 100, '#5a6672') + rocks(18, 64, 9, 8) + rocks(40, 78, 6, 3) },
  { kick: 'Doha · Security', head: 'MI6 chief warns of “catastrophic” AI', deck: '“A model released anywhere can pose a risk everywhere.”',
    src: 'Al Jazeera · France 24 · Euronews', sure: 'CONFIRMED', label: 'AI WARNING', region: 'W. EUROPE', field: 'security', ll: [-0.12, 51.5], pin: 'London',
    art: (w, h, u) => sky(u, w, h, 'night') + screen(12, 20, 66, 50, ['01 AI 10 11', '11 AI 01 10', '10 AI 11 01', '01 AI 01 11']) + warn(45, 92, 1) },
  { kick: 'London · Football', head: 'Chelsea beat 10-man Liverpool 3–0', deck: 'Barcola sent off for Liverpool.',
    src: 'ESPN · Al Jazeera · France 24', sure: 'CONFIRMED', label: '3–0', region: 'W. EUROPE', field: 'sport', ll: [-0.19, 51.48], pin: 'Chelsea',
    art: (w, h, u) => pitch(w, h) + ball(45, 52, 11) + say(45, 100, '3–0', 26, '#fff') },
];

const BRIEFS = [
  { region: 'RUSSIA–UKR.', field: 'nuclear', place: 'Zaporizhzhia NPP', text: 'IAEA truce to fix power lines', src: 'Xinhua', sure: 'OFFICIAL' },
  { region: 'W. EUROPE', field: 'diplomacy', place: 'Narva', text: 'France to halve visas for Russians', src: 'France 24', sure: 'OFFICIAL' },
  { region: 'W. EUROPE', field: 'protest', place: 'Rome', text: '1,000+ march against anti-Semitism law', src: 'Al Jazeera', sure: 'CONFIRMED' },
  { region: 'W. EUROPE', field: 'sport', place: 'Manchester', text: 'fans block Utd bus; Utd 3–1 Coventry', src: 'AJ · F24', sure: 'CONFIRMED' },
  { region: 'W. EUROPE', field: 'sport', place: 'Barcelona', text: '4–1 Celta; Raphinha’s 100th goal', src: 'France 24', sure: 'CONFIRMED' },
  { region: 'W. EUROPE', field: 'sport', place: 'Wembley', text: 'England women 3–0 Ukraine, into 2027 WC', src: 'France 24', sure: 'CONFIRMED' },
  { region: 'MIDDLE EAST', field: 'war', place: 'Farasan Is.', text: 'Houthi missile hits Saudi pier', src: 'Al Jazeera', sure: 'REPORTED' },
  { region: 'MIDDLE EAST', field: 'unrest', place: 'Beirut', text: 'Hezbollah vows protests “indefinitely”', src: 'F24 · AJ', sure: 'CONFIRMED' },
  { region: 'MIDDLE EAST', field: 'energy', place: 'Doha', text: 'Qatar: Hormuz crisis cost “billions”', src: 'Euronews', sure: 'CONFIRMED' },
  { region: 'MIDDLE EAST', field: 'economy', place: 'Tehran', text: 'crypto withdrawals curbed as rial slides', src: 'CoinDesk', sure: 'REPORTED' },
  { region: 'MIDDLE EAST', field: 'war', place: 'Hormuz', text: 'IRGC says it seized US drone boat', src: 'Dawn', sure: 'CLAIM' },
  { region: 'MIDDLE EAST', field: 'sport', place: 'Riyadh', text: 'Kopylov outpoints Adesanya (UFC)', src: 'ESPN', sure: 'CONFIRMED' },
  { region: 'SOUTH ASIA', field: 'weather', place: 'Karachi', text: 'first winter rain kills 2', src: 'Dawn', sure: 'REPORTED' },
  { region: 'SOUTH ASIA', field: 'disaster', place: 'Kunar', text: 'landslide kills 3', src: 'Xinhua', sure: 'REPORTED' },
  { region: 'SOUTH ASIA', field: 'wildlife', place: 'Chennai', text: '“man-eater” tiger missing from zoo', src: 'AFP', sure: 'REPORTED' },
  { region: 'SOUTH ASIA', field: 'crime', place: 'Colombo', text: '119 foreigners held in cyber raids', src: 'Daily Mirror', sure: 'OFFICIAL' },
  { region: 'EAST ASIA', field: 'climate', place: 'Shanghai', text: '25.2°C breaks a 1921 Dec. record', src: 'Xinhua', sure: 'OFFICIAL' },
  { region: 'EAST ASIA', field: 'transport', place: 'Beijing', text: '400 km/h CR450 train design final', src: 'Xinhua', sure: 'OFFICIAL' },
  { region: 'EAST ASIA', field: 'sport', place: 'Tokyo', text: 'Japan win 5 of 7 judo golds', src: 'Euronews', sure: 'CONFIRMED' },
  { region: 'SE ASIA', field: 'accident', place: 'Ho Chi Minh City', text: 'gas blast fells eatery, 6 hurt', src: 'VnExpress', sure: 'REPORTED' },
  { region: 'OCEANIA', field: 'health', place: 'Nauru', text: 'HIV tests for travellers from Fiji', src: 'AFP · ABC', sure: 'REPORTED' },
  { region: 'AFRICA', field: 'disaster', place: 'Kassanda', text: 'Uganda bus–taxi crash kills 10', src: 'Xinhua', sure: 'REPORTED' },
  { region: 'LATIN AM.', field: 'disaster', place: 'Manabí', text: 'Ecuador flash flood kills 3', src: 'El Universo', sure: 'OFFICIAL' },
  { region: 'LATIN AM.', field: 'politics', place: 'Brasília', text: 'Bolsonaro out of hospital', src: 'Reuters', sure: 'REPORTED' },
  { region: 'N. AMERICA', field: 'courts', place: 'New York', text: 'Mangione asks for 25 years', src: 'Al Jazeera', sure: 'CONFIRMED' },
  { region: 'N. AMERICA', field: 'space', place: 'Vandenberg', text: 'SpaceX lofts NROL-132 spy sats', src: 'SF Now', sure: 'CONFIRMED' },
  { region: 'N. AMERICA', field: 'culture', place: 'Hollywood', text: 'Chicago Med’s Marlyne Barrett dies, 48', src: 'Deadline', sure: 'CONFIRMED' },
];

const CHECK = '<b>Every story above happened or was first reported on Sat 5 Dec 2026, as reported that day: none is a forecast.</b> Left out as <b>Friday 4 Dec</b> news: US F-16 downed near Hormuz · Fujian tunnel fire · Waltz named press secretary · Bolton’s sentence · Plateau village raids · chess game 9 (Saturday was a rest day).';
