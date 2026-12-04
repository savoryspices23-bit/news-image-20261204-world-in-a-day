// Builds the infographic page (src/page.html) from the story data below.
// render.mjs then screenshots it with headless Chrome into entry.png.
// Every story here was reported on Friday 4 December 2026; sources are named on each item.

import { writeFileSync } from 'node:fs';

const DATE = 'Friday 4 December 2026';

// ---------- the day in numbers ----------
const numbers = [
  ['−6,000', 'US jobs in Nov (90k expected)'],
  ['5', 'killed in Sarov nuclear-centre blast'],
  ['~40', 'nations at Paris shadow-fleet talks'],
  ['13,000', 'evacuated in Chile floods'],
  ['28.9°C', 'Hong Kong December record'],
  ['3,302', 'billionaires worldwide (UBS)'],
];

// ---------- the three lead stories ----------
const leads = [
  {
    n: 1, kicker: 'UNITED STATES · ECONOMY', art: 'jobs', badge: 'JOBS SHOCK',
    head: 'US economy unexpectedly sheds 6,000 jobs',
    body: 'November payrolls fell where economists expected +90,000; Sep–Oct revised down 78,000. Joblessness dipped to 4.0% as people left the workforce; pay up just 3% a year, weakest in almost six years.',
    why: 'Lands days before a Fed meeting expected to raise rates.',
    src: 'LABOR DEPT · AP · PBS', tag: ['OFFICIAL', 'off'],
  },
  {
    n: 2, kicker: 'RUSSIA · NUCLEAR', art: 'blast', badge: 'NO RADIATION LEAK',
    head: 'Blast and fire kill five at Russia’s Sarov nuclear-arms centre',
    body: 'Emergency officials confirmed the deaths in the closed city. The centre blames an accident at an industrial site unrelated to the nuclear cycle: “no threat to people and the environment”.',
    why: 'Sarov is the birthplace of the Soviet bomb.',
    src: 'AP · REUTERS · EURONEWS', tag: ['CONFIRMED', 'ok'],
  },
  {
    n: 3, kicker: 'PHILIPPINES · POLITICS', art: 'court', badge: 'ON THE STAND',
    head: 'VP Sara Duterte testifies at her own impeachment trial',
    body: 'In her first time on the witness stand, the vice-president denied hiding wealth and called the Senate case “political persecution”. Conviction needs 16 of the 24 senator-judges.',
    why: 'A guilty verdict would end her 2028 presidential bid.',
    src: 'AP · GMA · AL JAZEERA', tag: ['CONFIRMED', 'ok'],
  },
];

// ---------- ten more stories, as cards ----------
const cards = [
  { n: 4, kicker: 'N. KOREA · CHINA', icon: 'train', head: 'Kim Jong Un home from first China state visit',
    body: 'KCNA says ties reached a “new higher stage”. Seoul says the North’s first nuclear sub is in final build.', src: 'KCNA · REUTERS', tag: ['OFFICIAL', 'off'] },
  { n: 5, kicker: 'FRANCE · UK · SANCTIONS', icon: 'ship', head: 'Paris talks target Russia’s “shadow fleet”',
    body: 'France and Britain host ministers from ~40 states, with the EU’s Kallas, on boarding sanction-dodging tankers.', src: 'EURONEWS · LE MONDE', tag: ['CONFIRMED', 'ok'] },
  { n: 6, kicker: 'RUSSIA · DIPLOMACY', icon: 'fake', head: 'Moscow summons UK and French envoys',
    body: 'Over a purported Macron–Burnham call transcript on prolonging the war. London and Paris: “transparent nonsense”.', src: 'AP · EURONEWS', tag: ['CONFIRMED', 'ok'] },
  { n: 7, kicker: 'ITALY · LABOUR', icon: 'strike', head: '24-hour general strike stops trains and flights',
    body: 'Grassroots unions walk out over the pension age and rearmament spending; schools also hit.', src: 'MONEY.IT · LA NAZIONE', tag: ['CONFIRMED', 'ok'] },
  { n: 8, kicker: 'US · MARKETS', icon: 'down', head: 'AI sell-off: Nvidia drags Wall Street lower',
    body: 'S&P 500 −1.1%, Nasdaq −2.1% in Friday trade though most stocks rose; TSMC shares fell 3%.', src: 'AP · 24/7 WALL ST', tag: ['MARKETS', 'mkt'] },
  { n: 9, kicker: 'US · TECHNOLOGY', icon: 'chip', head: 'Trump breaks ground on TSMC plant in Phoenix',
    body: 'Phase-5 chip fab pitched as AI jobs after a bruising week of Nvidia hearings; then a Reagan Forum speech.', src: 'AP · NBC NEWS', tag: ['CONFIRMED', 'ok'] },
  { n: 10, kicker: 'US · JUSTICE', icon: 'gavel', head: 'John Bolton in court for sentencing',
    body: 'Ex-adviser who sent classified notes to relatives says he is “profoundly sorry”; prosecutors seek 5 years.', src: 'AP · CBS · UPI', tag: ['HEARING', 'mkt'] },
  { n: 11, kicker: 'SAUDI ARABIA · YEMEN', icon: 'missile', head: 'Houthi cruise missile downed over Riyadh',
    body: 'Saudi-led coalition intercepts it early Friday and vows a “firm response” to attacks on civilians.', src: 'ANADOLU · SPA', tag: ['OFFICIAL', 'off'] },
  { n: 12, kicker: 'GAZA · HUMANITARIAN', icon: 'tent', head: 'Gaza hospitals near fuel cut-off as floods hit camps',
    body: 'Doctors warn of 5–6 days of minimal care; storms damaged 2,800+ shelters. UN chief urges Israel to let supplies in.', src: 'UN · ANADOLU', tag: ['CONFIRMED', 'ok'] },
  { n: 13, kicker: 'CHILE · WEATHER', icon: 'rain', head: 'Floods kill five in south-central Chile',
    body: 'Rivers burst their banks after intense rain; about 13,000 people forced from their homes.', src: 'REUTERS · CHILE GOVT', tag: ['OFFICIAL', 'off'] },
];

// ---------- and also: shorter items ----------
const more = [
  [14, 'IRAN', 'IRGC: tanker hit a mine in Hormuz (claim)', 'TASNIM'],
  [15, 'AUSTRALIA', 'Fire-season heatwave bakes Sydney', 'REUTERS'],
  [16, 'VENEZUELA', 'Edmundo González flies home from exile', 'JUST SEC.'],
  [17, 'HONG KONG', 'Life terms in Abby Choi murder', 'STANDARD'],
  [18, 'S. KOREA', 'Appeal ruling in Yoon drone case', 'SBS'],
  [19, 'ISRAEL', 'Eisenkot: new cabinet sans Netanyahu', 'EURONEWS'],
  [20, 'UN', 'No pick yet for Guterres successor', 'AP'],
  [21, 'US · COURTS', 'Court refuses Maine vaccine exemption', 'AP'],
  [22, 'US · ARTS', 'Kennedy Center may shut for 2 years', 'AP'],
  [23, 'G20', 'Trump: Putin won’t come to Florida', 'AP'],
  [24, 'S. KOREA', 'Seoul bus drivers win ₩12.1bn wage suit', 'SBS'],
  [25, 'SHIPPING', 'US threatens IMO carbon-tax backers', 'FT'],
  [26, 'WEALTH', 'Billionaires top 3,000 for first time', 'UBS'],
  [27, 'SPACE', 'SpaceX launches 5 satellites', 'SPACE.COM'],
  [28, 'INDIA', 'Sensex, Nifty end 3-day slide', 'IND. AWAAZ'],
  [29, 'BANGLADESH', 'Unrest prompts UN travel advisory', 'IND. AWAAZ'],
  [30, 'KENYA', 'Estonia opens Nairobi embassy', 'ANADOLU'],
  [31, 'BASEBALL', 'MLB lockout becomes PR war', 'AP'],
];

// ---------- through the day (UTC) ----------
const timeline = [
  ['EARLY', 'Missile downed over Riyadh'],
  ['09:00', 'Paris shadow-fleet talks'],
  ['13:30', 'US jobs: −6,000'],
  ['14:30', 'Bolton in court'],
  ['19:00', 'Trump at TSMC Phoenix'],
  ['NIGHT', 'González flies home'],
];

// ---------- map pins: story number, longitude, latitude ----------
const pins = [
  [1, -77, 39], [2, 43.3, 54.9], [3, 121, 14.6], [4, 125.7, 39], [5, 2.3, 48.9], [6, 37.6, 55.8],
  [7, 12.5, 41.9], [8, -74, 40.7], [9, -112, 33.4], [11, 46.7, 24.7], [12, 34.4, 31.4], [13, -73, -37],
  [14, 56.5, 26.6], [15, 151.2, -33.9], [16, -66.9, 10.5], [17, 114.2, 22.3], [30, 36.8, -1.3],
];

const leftOut = 'Huang Senate hearing (3 Dec) · RBI 50bp hike (3 Dec) · UN Horn famine warning (2 Dec) · UAE quits Sudan Quad (2 Dec) · German embassy hit in Kyiv (2 Dec) · Challenger job cuts (3 Dec)';

// ---------- art ----------
const C = { ink: '#13232b', paper: '#f5efe2', red: '#c8372d', amber: '#e8a33d', teal: '#1f6f78', sky: '#cfe3e1', sand: '#e9dcc0' };

function leadArt(kind) {
  if (kind === 'jobs') {
    return `<svg viewBox="0 0 320 70" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      <rect width="320" height="70" fill="${C.sky}"/>
      <line x1="52" y1="46" x2="310" y2="46" stroke="${C.ink}" stroke-width="2"/>
      <text x="52" y="42" font-size="10" fill="${C.ink}" font-family="Segoe UI">0</text>
      <rect x="120" y="10" width="54" height="36" fill="${C.teal}" opacity=".3" stroke="${C.teal}" stroke-dasharray="4 3" stroke-width="2"/>
      <text x="114" y="25" text-anchor="end" font-size="11" font-weight="700" fill="${C.teal}" font-family="Bahnschrift,Segoe UI">EXPECTED</text>
      <text x="114" y="39" text-anchor="end" font-size="13" font-weight="700" fill="${C.teal}" font-family="Bahnschrift,Segoe UI">+90k</text>
      <rect x="194" y="46" width="54" height="9" fill="${C.red}"/>
      <text x="254" y="30" font-size="11" font-weight="700" fill="${C.red}" font-family="Bahnschrift,Segoe UI">ACTUAL</text>
      <text x="254" y="42" font-size="13" font-weight="700" fill="${C.red}" font-family="Bahnschrift,Segoe UI">−6k</text>
    </svg>`;
  }
  if (kind === 'blast') {
    return `<svg viewBox="0 13 320 70" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      <rect y="0" width="320" height="96" fill="#2b3a42"/>
      
      <ellipse cx="150" cy="26" rx="46" ry="16" fill="#6b7479"/><ellipse cx="185" cy="16" rx="30" ry="11" fill="#7d868a"/>
      <path d="M130 70 q10 -30 22 -36 q-2 14 8 18 q4 -14 14 -18 q-4 20 6 36 z" fill="${C.amber}"/>
      <path d="M144 70 q6 -16 12 -20 q0 10 6 12 q2 -8 6 -10 q0 12 4 18 z" fill="${C.red}"/>
      <rect x="40" y="52" width="90" height="34" fill="#9aa3a6"/><rect x="170" y="48" width="100" height="38" fill="#b8bfc1"/>
      ${[0,1,2,3].map(i => `<rect x="${50 + i * 20}" y="60" width="10" height="8" fill="#2b3a42"/>`).join('')}
      ${[0,1,2,3].map(i => `<rect x="${182 + i * 22}" y="58" width="12" height="9" fill="#2b3a42"/>`).join('')}
      <rect x="0" y="86" width="320" height="10" fill="#1d282e"/>
      <g transform="translate(294 34)"><circle r="13" fill="${C.amber}"/><circle r="3" fill="${C.ink}"/>
        ${[0,120,240].map(a => `<path d="M0 0 L${(11*Math.cos((a-30)*Math.PI/180)).toFixed(1)} ${(11*Math.sin((a-30)*Math.PI/180)).toFixed(1)} A11 11 0 0 1 ${(11*Math.cos((a+30)*Math.PI/180)).toFixed(1)} ${(11*Math.sin((a+30)*Math.PI/180)).toFixed(1)} Z" fill="${C.ink}"/>`).join('')}
        <line x1="-15" y1="15" x2="15" y2="-15" stroke="${C.paper}" stroke-width="3"/></g>
    </svg>`;
  }
  // court: Senate chamber, witness at the stand, scales
  return `<svg viewBox="0 6 320 70" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
    <rect width="320" height="96" fill="${C.sand}"/>
    <path d="M60 8 h200 l14 12 h-228 z" fill="#8a5a3c"/>
    ${[0,1,2,3,4,5,6,7].map(i => `<rect x="${58 + i * 28}" y="22" width="10" height="44" fill="#c9b38c"/>`).join('')}
    <rect x="40" y="66" width="240" height="8" fill="#8a5a3c"/>
    <rect x="128" y="50" width="64" height="26" fill="#6b4029"/>
    <circle cx="160" cy="40" r="8" fill="${C.ink}"/><rect x="150" y="47" width="20" height="10" rx="4" fill="${C.red}"/>
    <g transform="translate(272 34)" stroke="${C.ink}" stroke-width="2" fill="none">
      <line x1="0" y1="-14" x2="0" y2="18"/><line x1="-18" y1="-8" x2="18" y2="-8"/>
      <path d="M-18 -8 l-7 14 h14 z" fill="${C.amber}"/><path d="M18 -8 l-7 14 h14 z" fill="${C.amber}"/>
      <line x1="-8" y1="18" x2="8" y2="18"/></g>
    <rect x="0" y="80" width="320" height="16" fill="#6b4029"/>
  </svg>`;
}

const icons = {
  train: `<rect x="8" y="10" width="40" height="18" rx="4" fill="#fff"/><rect x="12" y="14" width="8" height="6" fill="${C.ink}"/><rect x="24" y="14" width="8" height="6" fill="${C.ink}"/><rect x="36" y="14" width="8" height="6" fill="${C.ink}"/><circle cx="16" cy="30" r="3" fill="#fff"/><circle cx="40" cy="30" r="3" fill="#fff"/>`,
  ship: `<path d="M6 22 h44 l-6 10 h-32 z" fill="#fff"/><rect x="16" y="12" width="20" height="10" fill="#fff"/><rect x="20" y="6" width="5" height="6" fill="#fff"/><path d="M2 34 q6 -3 12 0 t12 0 t12 0 t12 0" stroke="#fff" fill="none" stroke-width="2"/>`,
  fake: `<rect x="12" y="4" width="28" height="30" fill="#fff"/><line x1="16" y1="11" x2="36" y2="11" stroke="${C.ink}" stroke-width="2"/><line x1="16" y1="16" x2="34" y2="16" stroke="${C.ink}" stroke-width="2"/><rect x="10" y="19" width="34" height="10" fill="none" stroke="${C.amber}" stroke-width="2.5" transform="rotate(-12 27 24)"/><text x="27" y="27.5" font-size="8.5" font-weight="800" fill="${C.amber}" text-anchor="middle" transform="rotate(-12 27 24)" font-family="Bahnschrift,Segoe UI">FAKE</text>`,
  strike: `<rect x="6" y="12" width="40" height="16" rx="5" fill="#fff"/><rect x="11" y="16" width="7" height="6" fill="${C.ink}"/><rect x="22" y="16" width="7" height="6" fill="${C.ink}"/><rect x="33" y="16" width="7" height="6" fill="${C.ink}"/><circle cx="26" cy="20" r="15" fill="none" stroke="${C.amber}" stroke-width="3"/><line x1="15" y1="9" x2="37" y2="31" stroke="${C.amber}" stroke-width="3"/>`,
  down: `<polyline points="4,8 16,14 24,10 36,24 48,30" fill="none" stroke="#fff" stroke-width="3"/><path d="M48 30 l-10 -1 l6 -7 z" fill="#fff"/>`,
  chip: `<rect x="14" y="8" width="24" height="24" rx="2" fill="#fff"/><rect x="20" y="14" width="12" height="12" fill="${C.ink}"/>${[0,1,2].map(i => `<line x1="${19 + i * 7}" y1="3" x2="${19 + i * 7}" y2="8" stroke="#fff" stroke-width="2"/><line x1="${19 + i * 7}" y1="32" x2="${19 + i * 7}" y2="37" stroke="#fff" stroke-width="2"/><line x1="9" y1="${13 + i * 7}" x2="14" y2="${13 + i * 7}" stroke="#fff" stroke-width="2"/><line x1="38" y1="${13 + i * 7}" x2="43" y2="${13 + i * 7}" stroke="#fff" stroke-width="2"/>`).join('')}`,
  gavel: `<rect x="12" y="8" width="22" height="10" rx="2" fill="#fff" transform="rotate(-30 23 13)"/><line x1="26" y1="18" x2="40" y2="32" stroke="#fff" stroke-width="4"/><rect x="6" y="32" width="24" height="5" fill="#fff"/>`,
  missile: `<path d="M6 30 L38 12 l6 -2 l-2 6 L10 34 z" fill="#fff"/><circle cx="40" cy="12" r="9" fill="none" stroke="${C.amber}" stroke-width="2.5"/><line x1="32" y1="12" x2="48" y2="12" stroke="${C.amber}" stroke-width="2"/><line x1="40" y1="4" x2="40" y2="20" stroke="${C.amber}" stroke-width="2"/>`,
  tent: `<path d="M8 30 L22 10 L36 30 z" fill="#fff"/><path d="M19 30 L22 22 L25 30 z" fill="${C.ink}"/><path d="M2 34 q6 -3 12 0 t12 0 t12 0 t12 0" stroke="#9fd3dc" fill="none" stroke-width="2.5"/><path d="M38 6 l2 5 M44 4 l2 5 M48 10 l2 5" stroke="#9fd3dc" stroke-width="2"/>`,
  rain: `<ellipse cx="22" cy="14" rx="14" ry="8" fill="#fff"/><ellipse cx="32" cy="12" rx="10" ry="7" fill="#fff"/>${[0,1,2,3].map(i => `<line x1="${14 + i * 8}" y1="24" x2="${11 + i * 8}" y2="32" stroke="#9fd3dc" stroke-width="2.5"/>`).join('')}`,
};
const iconBg = { train: C.teal, ship: '#2e4a6b', fake: '#5b3b5e', strike: '#2e5d3a', down: C.red, chip: '#3b4f6b', gavel: '#6b4029', missile: '#7a4a1f', tent: '#38606b', rain: '#2f5970' };

// ---------- map ----------
const W = 300, H = 150;
const px = (lon, lat) => [((lon + 180) / 360) * W, ((90 - lat) / 180) * H];
const land = [
  [[-168,66],[-140,70],[-95,72],[-75,62],[-56,50],[-70,42],[-80,25],[-97,17],[-83,9],[-105,22],[-118,33],[-125,48],[-150,59]],
  [[-80,10],[-60,10],[-35,-6],[-40,-22],[-58,-38],[-68,-55],[-75,-45],[-71,-18],[-81,-5]],
  [[-10,36],[-9,44],[-4,48],[-4,58],[8,62],[25,71],[42,68],[45,45],[28,41],[15,38]],
  [[-17,21],[-6,35],[10,37],[32,31],[43,12],[51,11],[40,-15],[32,-29],[20,-35],[12,-17],[9,4],[-8,5]],
  [[45,45],[42,68],[70,73],[110,76],[140,72],[180,68],[160,60],[140,50],[122,40],[121,30],[108,20],[100,8],[95,17],[80,8],[72,20],[58,25],[50,30],[35,33]],
  [[114,-22],[130,-12],[142,-11],[153,-27],[146,-39],[132,-32],[115,-34]],
  [[-50,60],[-25,70],[-30,82],[-60,80],[-55,68]],
  [[129,32],[141,36],[142,44],[136,36]],
];
const mapSvg = `<svg viewBox="0 0 ${W} ${H}" width="100%" height="100%">
  <rect width="${W}" height="${H}" fill="#1b3440"/>
  ${[-60,-30,0,30,60].map(l => { const y = px(0, l)[1]; return `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="#25475a" stroke-width=".6"/>`; }).join('')}
  ${land.map(p => `<polygon points="${p.map(([a, b]) => px(a, b).map(v => v.toFixed(1)).join(',')).join(' ')}" fill="#6f8f72"/>`).join('')}
  ${pins.map(([n, lon, lat]) => { const [x, y] = px(lon, lat); return `<g><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5.6" fill="${C.red}" stroke="#fff" stroke-width="1.2"/><text x="${x.toFixed(1)}" y="${(y + 2.9).toFixed(1)}" font-size="7" font-weight="700" fill="#fff" text-anchor="middle" font-family="Bahnschrift,Segoe UI">${n}</text></g>`; }).join('')}
</svg>`;

// ---------- page ----------
const tagHtml = ([t, k]) => `<span class="tag ${k}">${t}</span>`;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${DATE}</title><style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1024px;height:1024px;overflow:hidden}
body{background:${C.paper};color:${C.ink};font-family:'Segoe UI',Arial,sans-serif;display:flex;flex-direction:column}
.serif{font-family:Georgia,'Times New Roman',serif}
.num{font-family:Bahnschrift,'Segoe UI',sans-serif}
header{background:${C.ink};color:${C.paper};padding:9px 18px 0}
.topline{display:flex;justify-content:space-between;font:700 12px/1 Bahnschrift,'Segoe UI';letter-spacing:.12em;color:${C.amber}}
.topline span:last-child{color:#b9c6c9;font-weight:600}
h1{font:700 58px/1 Georgia,serif;text-align:center;letter-spacing:-.5px;margin:1px 0 5px;color:#fff}
.ticker{background:${C.amber};color:${C.ink};margin:0 -18px;padding:5px 18px;font:italic 700 14.5px/1.15 Georgia,serif;text-align:center;white-space:nowrap;overflow:hidden}
.numbers{display:flex;background:#203640;color:#fff;padding:5px 10px}
.numbers .lbl{font:800 12px/1.1 Bahnschrift;color:${C.amber};width:84px;padding:4px 6px 0 4px;letter-spacing:.04em}
.numbers .cell{flex:1;border-left:1px solid #3f5761;padding:0 9px}
.numbers b{display:block;font:700 23px/1 Bahnschrift,'Segoe UI'}
.numbers i{display:block;font:normal 10.5px/1.2 'Segoe UI';color:#c9d4d6;margin-top:2px}
main{padding:7px 12px 0;display:flex;flex-direction:column;gap:6px;flex:1;min-height:0}
.leads{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}
.lead{background:#fff;border:1px solid #d6cdb8;display:flex;flex-direction:column}
.art{height:70px;position:relative;overflow:hidden}
.art .badge{position:absolute;right:6px;bottom:6px;background:${C.red};color:#fff;font:700 10px/1 Bahnschrift;letter-spacing:.06em;padding:4px 6px}
.no{position:absolute;left:7px;top:7px;width:25px;height:25px;border-radius:50%;background:${C.red};color:#fff;font:700 14px/25px Bahnschrift;text-align:center;border:2px solid #fff}
.lead .txt{padding:6px 10px 6px;display:flex;flex-direction:column;flex:1}
.kick{font:700 10px/1.2 Bahnschrift,'Segoe UI';letter-spacing:.08em;color:${C.red}}
.lead h2{font:700 19px/1.1 Georgia,serif;margin:2px 0 3px}
.lead p{font:11.5px/1.27 'Segoe UI';color:#2d3b41}
.why{font:italic 11.5px/1.22 Georgia,serif;color:${C.teal};margin-top:3px}
.foot{display:flex;justify-content:space-between;align-items:flex-end;margin-top:auto;padding-top:3px}
.src{font:600 9px/1.1 Bahnschrift,'Segoe UI';letter-spacing:.05em;color:#6c777b}
.tag{font:700 9px/1 Bahnschrift;letter-spacing:.06em;padding:3px 6px;border-radius:2px;color:#fff}
.tag.ok{background:#2e7d4f}.tag.off{background:#1f4f78}.tag.mkt{background:#8a5a1c}
.timeline{display:flex;background:${C.sand};border-top:2px solid ${C.ink};border-bottom:2px solid ${C.ink};font:12px/1 'Segoe UI';white-space:nowrap}
.timeline div{flex:1;padding:4px 6px;text-align:center;border-left:1px solid #c7b893}
.timeline div:first-child{border-left:0}
.timeline b{font:700 12px Bahnschrift;color:${C.red};margin-right:4px}
.cards{display:grid;grid-template-columns:repeat(5,1fr);gap:7px}
.card{background:#fff;border:1px solid #d6cdb8;display:flex;flex-direction:column;min-height:0}
.card .band{height:26px;display:flex;align-items:center;justify-content:space-between;padding:0 6px 0 4px}
.card .band svg{height:24px;width:38px}
.card .n{font:700 13px/22px Bahnschrift;width:22px;height:22px;border-radius:50%;background:#fff;color:${C.ink};text-align:center}
.card .txt{padding:3px 7px 4px;display:flex;flex-direction:column;flex:1}
.card h3{font:700 14px/1.1 Georgia,serif;margin:1px 0 2px}
.card p{font:10.5px/1.22 'Segoe UI';color:#2d3b41}
.bottom{display:grid;grid-template-columns:262px 1fr;gap:10px;height:131px}
.map{position:relative;border:1px solid #0e1d24}
.map .cap{position:absolute;left:0;top:0;background:#0e1d24;padding:3px 6px;font:700 10px Bahnschrift;letter-spacing:.08em;color:#fff}
.map .cap2{position:absolute;right:0;bottom:0;background:#0e1d24;padding:2px 6px;font:9.5px 'Segoe UI';color:#c9d4d6}
.also h4{font:700 15px/1 Georgia,serif;color:${C.red};border-bottom:2px solid ${C.ink};padding-bottom:3px;margin-bottom:3px;display:flex;justify-content:space-between}
.also h4 span{font:600 10px Bahnschrift;color:#6c777b;letter-spacing:.06em;align-self:flex-end}
.also ul{list-style:none;columns:2;column-gap:12px}
.also li{font:10.5px/1.36 'Segoe UI';white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.also li b{font:700 11px Bahnschrift;color:${C.red};display:inline-block;width:17px}
.also li em{font-style:normal;font:700 9.5px Bahnschrift;letter-spacing:.04em;color:${C.teal}}
.also li small{font:9px Bahnschrift;color:#8a9397}
.check{margin:5px 12px 0;border:1.5px solid ${C.red};background:#fbe9e4;padding:4px 8px;font:10.5px/1.3 'Segoe UI';color:#5a2a24}
.check b{font:700 10.5px Bahnschrift;letter-spacing:.05em;color:${C.red}}
footer{display:flex;justify-content:space-between;padding:4px 12px 6px;font:9.5px 'Segoe UI';color:#6c777b}
</style></head><body>
<header>
  <div class="topline"><span>THE WORLD IN ONE DAY</span><span>31 STORIES · 6 CONTINENTS · TIMES IN UTC</span></div>
  <h1>${DATE}</h1>
  <div class="ticker">US sheds 6,000 jobs · Blast at Russia’s Sarov kills 5 · Sara Duterte testifies · Kim home from China · Italy on strike · Chile floods</div>
</header>
<div class="numbers"><div class="lbl">FRIDAY<br>IN NUMBERS</div>${numbers.map(([b, i]) => `<div class="cell"><b>${b}</b><i>${i}</i></div>`).join('')}</div>
<main>
  <section class="leads">${leads.map(s => `<article class="lead">
    <div class="art">${leadArt(s.art)}<div class="no">${s.n}</div><div class="badge">${s.badge}</div></div>
    <div class="txt"><div class="kick">${s.kicker}</div><h2>${esc(s.head)}</h2><p>${esc(s.body)}</p><div class="why">Why it matters — ${esc(s.why)}</div>
    <div class="foot"><span class="src">${s.src}</span>${tagHtml(s.tag)}</div></div></article>`).join('')}
  </section>
  <section class="timeline">${timeline.map(([t, w]) => `<div><b>${t}</b>${w}</div>`).join('')}</section>
  <section class="cards">${cards.map(s => `<article class="card">
    <div class="band" style="background:${iconBg[s.icon]}"><svg viewBox="0 0 52 38">${icons[s.icon]}</svg><span class="n">${s.n}</span></div>
    <div class="txt"><div class="kick">${s.kicker}</div><h3>${esc(s.head)}</h3><p>${esc(s.body)}</p>
    <div class="foot"><span class="src">${s.src}</span>${tagHtml(s.tag)}</div></div></article>`).join('')}
  </section>
  <section class="bottom">
    <div class="map">${mapSvg}<span class="cap">WHERE IT HAPPENED</span><span class="cap2">Pins match story numbers</span></div>
    <div class="also"><h4>And also — stories 14–31<span>SOURCE IN GREY</span></h4><ul>${more.map(([n, r, t, s]) => `<li><b>${n}</b><em>${r}</em> — ${esc(t)} <small>${s}</small></li>`).join('')}</ul></div>
  </section>
</main>
<div class="check"><b>DATE CHECK — LEFT OUT, NOT 4 DECEMBER:</b> ${leftOut}</div>
<footer><span>Every story was reported on ${DATE}. Drawings are illustrations, not photographs.</span><span>OFFICIAL: govt/agency source · CONFIRMED: 2+ outlets</span></footer>
</body></html>`;

writeFileSync(new URL('./page.html', import.meta.url), html);
console.log('wrote src/page.html');
