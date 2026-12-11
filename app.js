// CityCrisp site script: hero video cycle, tee renderer, personalizer.

// Printify product links, filled in once products are live. Keys match CITIES[].id.
const BUY_LINKS = {
  tee: {
    'chicago': 'https://citycrisp.printify.me/product/35425052',
    'new-york': 'https://citycrisp.printify.me/product/35428019',
    'los-angeles': 'https://citycrisp.printify.me/product/35428074',
    'miami': 'https://citycrisp.printify.me/product/35428129',
    'detroit': 'https://citycrisp.printify.me/product/35428181',
    'any-town': 'https://citycrisp.printify.me/product/35428241',
    'original': 'https://citycrisp.printify.me/product/35538871'
  },
  crew: {
    'chicago': 'https://citycrisp.printify.me/product/35539314',
    'new-york': 'https://citycrisp.printify.me/product/35539422',
    'los-angeles': 'https://citycrisp.printify.me/product/35539638',
    'miami': 'https://citycrisp.printify.me/product/35539712',
    'detroit': 'https://citycrisp.printify.me/product/35554054',
    'any-town': 'https://citycrisp.printify.me/product/35554093',
    'original': 'https://citycrisp.printify.me/product/35554203'
  },
  hoodie: {
    'chicago': 'https://citycrisp.printify.me/product/35712624',
    'new-york': 'https://citycrisp.printify.me/product/35712742',
    'los-angeles': 'https://citycrisp.printify.me/product/35712750',
    'miami': 'https://citycrisp.printify.me/product/35712757',
    'detroit': 'https://citycrisp.printify.me/product/35712765',
    'any-town': 'https://citycrisp.printify.me/product/35712769',
    'original': 'https://citycrisp.printify.me/product/35712772'
  },
  kids: {
    'chicago': 'https://citycrisp.printify.me/product/35739944',
    'new-york': 'https://citycrisp.printify.me/product/35740033',
    'los-angeles': 'https://citycrisp.printify.me/product/35740053',
    'miami': 'https://citycrisp.printify.me/product/35740068',
    'detroit': 'https://citycrisp.printify.me/product/35740085',
    'any-town': 'https://citycrisp.printify.me/product/35740471',
    'original': 'https://citycrisp.printify.me/product/35740575'
  },
  onesie: {
    'chicago': 'https://citycrisp.printify.me/product/35740653',
    'new-york': 'https://citycrisp.printify.me/product/35740897',
    'los-angeles': 'https://citycrisp.printify.me/product/35740907',
    'miami': 'https://citycrisp.printify.me/product/35740919',
    'detroit': 'https://citycrisp.printify.me/product/35740939',
    'any-town': 'https://citycrisp.printify.me/product/35740948',
    'original': 'https://citycrisp.printify.me/product/35741500'
  }
};
// Vintage designs (second style per city). Tees only for now. A city's Vintage option stays hidden
// until its link is filled in here, so this can ship before the Printify products are published.
const VINTAGE_LINKS = {
  tee: {
    'chicago': 'https://citycrisp.printify.me/product/35858469',
    'new-york': 'https://citycrisp.printify.me/product/35858486',
    'los-angeles': 'https://citycrisp.printify.me/product/35858491',
    'miami': 'https://citycrisp.printify.me/product/35858515',
    'detroit': 'https://citycrisp.printify.me/product/35858503',
    'any-town': 'https://citycrisp.printify.me/product/35858527'
  }
};
// Layout of each vintage print, in inches from the art's top-left corner (art is 11 in wide), matching the
// Printify drafts: name = [top, height] of the varsity neighborhood box (10.6 in wide), line = top of the
// line under the accent row (10.66 x 0.49 in). Any Town adds label (city/state between the top rules) and sign.
const VINTAGE = {
  chi: { img: 'media/vintage/chi.webp', h: 10.193, name: [0.944, 2.05], line: 10.656 },
  nyc: { img: 'media/vintage/nyc.webp', h: 10.279, name: [0.928, 1.87], line: 10.76 },
  la: { img: 'media/vintage/la.webp', h: 11.99, name: [0.992, 2.05], line: 12.47 },
  det: { img: 'media/vintage/det.webp', h: 10.389, name: [1.248, 2.05], line: 10.87 },
  mia: { img: 'media/vintage/mia.webp', h: 10.474, name: [1.024, 2.0], line: 10.95 },
  town: { img: 'media/vintage/town.webp', h: 10.487, name: [0.784, 2.05], label: [-0.176, 0.46, 6.0], sign: [4.304, 0.99, 6.61] }
};
// Where the 11 in vintage print (starting 0.3 in above the art, for Any Town's label) sits on the tee photo, in %.
const VINTAGE_PRINT = [34.38, 32.39, 31.24];

// Product types offered in the personalizer. Color keys map to SHIRTS previews.
const PRODUCTS = {
  tee: { label: 'Tee', price: 32, colors: { white: 'White', cream: 'Soft Cream', heather: 'Athletic Heather' } },
  crew: { label: 'Crewneck', price: 54, colors: { white: 'White', cream: 'Sand', heather: 'Sport Grey' } },
  hoodie: { label: 'Hoodie', price: 59, colors: { white: 'White', cream: 'Sand', heather: 'Sport Grey' } },
  kids: { label: 'Kids Tee', price: 26, colors: { white: 'White', cream: 'Natural', heather: 'Athletic Heather' } },
  onesie: { label: 'Onesie', price: 24, colors: { white: 'White', cream: 'Butter', heather: 'Heather' } }
};
// Email signup endpoint (e.g. a Kit form action URL), filled in once connected.
const SIGNUP_ACTION = 'https://app.kit.com/forms/10302620/subscriptions';

const ART = {
  chi: '<polyline points="0,70 0,55 8,55 8,44 16,44 16,55 22,55 22,36 30,36 30,28 34,28 34,36 40,36 40,58 46,58 50,22 62,22 66,58 72,58 72,46 80,46 80,58 86,58 86,40 92,40 92,58 98,58 98,30 104,30 104,18 110,18 110,12 116,12 116,22 122,22 122,34 126,34 126,58 132,58 132,32 136,32 136,22 139,22 139,14 141,14 141,22 144,22 144,32 148,32 148,58 152,58 152,44 162,44 162,50 170,50 170,40 178,40 178,56 186,56 186,48 194,48 194,58 200,58 200,70" fill="none" stroke-linejoin="round"/><path d="M53 22V8M59 22V11M111 12V1M115 12V3"/><line x1="0" y1="70.5" x2="200" y2="70.5"/>',
  nyc: '<polyline points="0,70 0,50 10,50 10,40 18,40 18,52 26,52 26,34 34,34 34,56 42,56 42,30 46,30 46,24 50,24 50,30 54,30 54,58 62,58 62,26 66,26 66,20 69,20 69,14 71,14 71,6 72,0 73,6 73,14 75,14 75,20 78,20 78,26 82,26 82,58 90,58 90,38 98,38 98,52 104,52 104,30 108,24 110,16 111,8 112,16 114,24 118,30 118,56 126,56 126,42 136,42 136,58 144,58 144,32 152,32 152,48 160,48 160,36 168,36 168,56 176,56 176,44 186,44 186,54 200,54 200,70" fill="none" stroke-linejoin="round"/><line x1="0" y1="70.5" x2="200" y2="70.5"/>',
  det: '<polyline points="0,70 0,60 8,60 8,54 14,54 14,60 18,60 18,36 20,36 20,30 22,30 22,26 26,26 26,30 28,30 28,36 30,36 30,58 34,58 34,30 36,30 36,22 38,22 38,16 42,16 42,22 44,22 44,30 46,30 46,58 52,58 52,28 55,20 58,28 61,20 64,28 64,58 70,58 70,46 78,46 78,52 84,52 84,58 94,58 94,36 102,36 102,30 108,30 108,13 111,10 119,10 122,13 122,30 128,30 128,36 136,36 136,58 142,58 142,44 150,44 150,50 156,50 156,40 162,40 162,58 168,58 168,48 176,48 176,58 184,58 184,52 192,52 192,58 200,58 200,70" fill="none" stroke-linejoin="round"/><path d="M40 16V6M108 17H122M102 36V58M128 36V58M24 26V22"/><line x1="0" y1="70.5" x2="200" y2="70.5"/>',
  palms: '<path d="M78 70A22 22 0 0 1 122 70" fill="none"/><path d="M150 70Q145 40 156 14M156 14Q140 6 128 16M156 14Q170 4 184 14M156 14Q148 0 134 2M156 14Q166 -2 178 2M42 70Q38 48 47 30M47 30Q34 24 24 32M47 30Q58 22 68 30M47 30Q40 18 30 18" fill="none" stroke-linecap="round"/><line x1="0" y1="70.5" x2="200" y2="70.5"/>'
};

// Real Bella+Canvas 3001 product photos (blank) from Printify, one per color we sell.
const MOCK = 'https://images.printify.com/mockup/6b13401e17cb3c7d6308d933/';
const SHIRTS = {
  white: { img: MOCK + '18542/102044/buyerMockup.jpg?camera_label=front-2', ink: '#14213D', accent: '#22709F', label: 'White', swatch: '#FFFFFF' },
  cream: { img: MOCK + '18462/102044/buyerMockup.jpg?camera_label=front-2', ink: '#14213D', accent: '#22709F', label: 'Soft Cream', swatch: '#EFE3CF' },
  heather: { img: MOCK + '18078/102044/buyerMockup.jpg?camera_label=front-2', ink: '#14213D', accent: '#1B5E86', label: 'Athletic Heather', swatch: '#B9BBBE' }
};

// Blank Printify product photos for each product type (draft products named "BLANK ... mockup source").
// Keys of img match SHIRTS (white / cream / heather). print = where the design sits on the photo, in % of
// the photo; measured against the live Chicago product photos. stage = zoom in the Try it on preview.
const PIMG = 'https://images.printify.com/mockup/';
const MOCKUPS = {
  tee: { img: { white: MOCK + '18542/102044/buyerMockup.jpg?camera_label=front-2', cream: MOCK + '18462/102044/buyerMockup.jpg?camera_label=front-2', heather: MOCK + '18078/102044/buyerMockup.jpg?camera_label=front-2' }, print: [42.9, 34.6, 14.2], stage: [1300, 41] },
  crew: { img: { white: PIMG + '6b1779992ce6d3354b04f840/25458/98502/buyerMockup.jpg?camera_label=front', cream: PIMG + '6b1779992ce6d3354b04f840/25456/98502/buyerMockup.jpg?camera_label=front', heather: PIMG + '6b1779992ce6d3354b04f840/25457/98502/buyerMockup.jpg?camera_label=front' }, print: [40.52, 33.16, 19.54], stage: [1000, 41] },
  hoodie: { img: { white: PIMG + '6b177a1ebf0682d7a00a7122/32912/98424/buyerMockup.jpg?camera_label=front', cream: PIMG + '6b177a1ebf0682d7a00a7122/42166/98424/buyerMockup.jpg?camera_label=front', heather: PIMG + '6b177a1ebf0682d7a00a7122/32904/98424/buyerMockup.jpg?camera_label=front' }, print: [40.09, 33.43, 18.39], stage: [1000, 40] },
  kids: { img: { white: PIMG + '6b177a59305f30fc33101750/61520/108731/buyerMockup.jpg?camera_label=front-2', cream: PIMG + '6b177a59305f30fc33101750/71284/108731/buyerMockup.jpg?camera_label=front-2', heather: PIMG + '6b177a59305f30fc33101750/61563/108731/buyerMockup.jpg?camera_label=front-2' }, print: [44.08, 33.78, 12.10], stage: [1300, 40] },
  onesie: { img: { white: PIMG + '6b177a873de8e0524c0c17f9/31436/67/buyerMockup.jpg?camera_label=front', cream: PIMG + '6b177a873de8e0524c0c17f9/33161/67/buyerMockup.jpg?camera_label=front', heather: PIMG + '6b177a873de8e0524c0c17f9/31417/67/buyerMockup.jpg?camera_label=front' }, print: [44.19, 30.05, 11.53], stage: [1150, 38] }
};

const CITIES = [
  { id: 'chicago', vintage: 'chi', name: 'Chicago', art: 'chi', style: 'Skyline', nb: 'Wicker Park', l2: 'knows a guy', shirt: 'white', bg: '#DCEEF8' },
  { id: 'new-york', vintage: 'nyc', name: 'New York', art: 'nyc', style: 'Skyline', nb: 'Harlem', l2: 'block party commissioner', shirt: 'white', bg: '#FFE3D9' },
  { id: 'los-angeles', vintage: 'la', name: 'Los Angeles', art: 'palms', style: 'Palms', nb: 'Silver Lake', l2: 'brunch committee', shirt: 'cream', bg: '#FFF1C9' },
  { id: 'miami', vintage: 'mia', name: 'Miami', art: 'palms', style: 'Palms', nb: 'Little Havana', l2: 'born & raised', shirt: 'white', bg: '#E3EFE6' },
  { id: 'detroit', vintage: 'det', name: 'Detroit', art: 'det', style: 'Skyline', nb: 'Corktown', l2: 'resident since 2014', shirt: 'heather', bg: '#ECE6F6' },
  { id: 'any-town', vintage: 'town', name: 'Any Town', art: 'type', style: 'Classic', nb: 'Naperville', l2: 'local legend', shirt: 'white', bg: '#F2EAD8' },
  { id: 'original', name: 'CityCrisp Original', art: 'brand', style: 'Any city', nb: 'Chicago', l2: 'logan square', shirt: 'white', bg: '#FBE4DF' }
];

const IDEAS = ['resident since 2009', 'street ball legend', 'neighborhood hero', 'back-to-back best looking', 'most eligible bachelor', 'unofficial mayor', 'still looking for parking', 'born & raised', 'block party commissioner', 'knows a guy', 'brunch committee', 'run club captain'];

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// The chest print exactly as it's laid out on the Printify product (art box, then the two text lines).
function printSVG({ nb, l2, city, art, shirt }) {
  const s = SHIRTS[shirt] || SHIRTS.white;
  const name = (nb || '').trim().toLowerCase() || (art === 'brand' ? 'your city' : 'your neighborhood');
  const line2 = (l2 || '').trim();
  const nbSize = Math.min(13, 190 / (Math.max(name.length, 1) * 0.56));
  const l2Size = Math.min(11, 190 / (Math.max(line2.length, 1) * 0.42));
  const artMarkup = art === 'brand'
    ? `<text x="100" y="76" text-anchor="middle" font-family="Archivo, sans-serif" font-weight="800" font-size="22" letter-spacing="2" fill="${s.ink}">CITYCRISP</text><rect x="62" y="80.5" width="76" height="1.6" fill="#E8604C"/>`
    : ART[art]
    ? `<g stroke="${s.ink}" stroke-width="2.2" fill="none">${ART[art]}</g>`
    : `<g transform="translate(80 44)" fill="${s.ink}" stroke="${s.ink}" stroke-width="1.4"><path d="M0 7H14M26 7H40M20 2L21.5 5.5L25 7L21.5 8.5L20 12L18.5 8.5L15 7L18.5 5.5Z"/></g>`;
  return `<svg viewBox="0 0 200 122" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
${artMarkup}
${city ? `<text x="100" y="84" text-anchor="middle" font-family="Archivo, sans-serif" font-weight="600" font-size="7.7" letter-spacing="3.5" fill="${s.accent}">${esc(city.toUpperCase())}</text>` : ''}
<text x="100" y="101" text-anchor="middle" font-family="Archivo, sans-serif" font-weight="500" font-size="${nbSize.toFixed(2)}" letter-spacing="0.4" fill="${s.ink}">${esc(name)}</text>
${line2 ? `<text x="100" y="114" text-anchor="middle" font-family="'Instrument Serif', Georgia, serif" font-style="italic" font-size="${l2Size.toFixed(2)}" fill="${s.ink}">${esc(line2)}</text>` : ''}
</svg>`;
}

// Text width per 1 unit of font size, measured with the real web fonts once they load.
const measureCtx = document.createElement('canvas').getContext('2d');
function textRatio(text, font, spacing) {
  measureCtx.font = `100px ${font}`;
  return measureCtx.measureText(text).width / 100 + spacing * Math.max(text.length - 1, 0);
}
// One fit-to-box text line, like Printify's text boxes: as big as the box height allows, shrunk to fit its width.
function fitText(text, x, top, h, w, kind) {
  if (!text) return '';
  const varsity = kind === 'varsity';
  const font = varsity ? "'CityCrisp Varsity', 'Archivo', sans-serif" : "'Montserrat', 'Archivo', sans-serif";
  const spacing = varsity ? 0 : 0.14;
  const fs = Math.min(varsity ? h * 0.95 : h * 0.68, w / textRatio(text, varsity ? '"CityCrisp Varsity"' : '700 "Montserrat"', spacing));
  const y = top + h / 2 + fs * (varsity ? 0.806 : 0.7) / 2;
  return `<text x="${x}" y="${y.toFixed(3)}" text-anchor="middle" font-family="${font}" font-weight="${varsity ? 400 : 700}" font-size="${fs.toFixed(3)}"${spacing ? ` letter-spacing="${(fs * spacing).toFixed(3)}"` : ''} fill="#141414">${esc(text)}</text>`;
}
// The vintage chest print: the art plus live text where the Printify product puts it.
function vintageSVG({ vintage, nb, l2, l0 }) {
  const v = VINTAGE[vintage];
  const up = (t) => (t || '').trim().toUpperCase();
  const bottom = Math.max(v.h, (v.line || 0) + 0.6) + 0.1;
  let txt = fitText(up(nb) || 'YOUR NEIGHBORHOOD', 5.5, v.name[0], v.name[1], 10.6, 'varsity');
  if (v.line) txt += fitText(up(l2), 5.5, v.line, 0.49, 10.66, 'caps');
  if (v.label) txt += fitText(up(l0) || 'HOMETOWN', 5.5, v.label[0], v.label[1], v.label[2], 'caps');
  if (v.sign) txt += fitText(up(l2), 5.5, v.sign[0], v.sign[1], v.sign[2], 'varsity');
  return `<svg viewBox="0 -0.3 11 ${(bottom + 0.3).toFixed(3)}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><image href="${v.img}" x="0" y="0" width="11" height="${v.h}"/>${txt}</svg>`;
}

// A real shirt photo with the print laid on the chest.
function teeSVG(opts) {
  const s = SHIRTS[opts.shirt] || SHIRTS.white;
  const kind = opts.product || 'tee';
  const m = MOCKUPS[kind] || MOCKUPS.tee;
  const name = (typeof PRODUCTS !== 'undefined' && PRODUCTS[kind]) ? PRODUCTS[kind].label.toLowerCase() : 'tee';
  const label = `${(opts.nb || '').trim()} ${opts.city || ''} ${name}`;
  const img = m.img[opts.shirt] || m.img.white;
  // The vintage print is much taller than the classic one, so zoom out a little and center on it.
  const st = opts.design === 'vintage' ? [1150, 51] : m.stage;
  const stage = opts.stage ? ` style="width:min(${st[0]}px,${(st[0] / 1300 * 240).toFixed(1)}vw);transform:translate(-50%,-${st[1]}%)"` : '';
  const pr = opts.design === 'vintage' ? VINTAGE_PRINT : m.print;
  return `<div class="mock" role="img" aria-label="${esc(label)}"${stage}><img src="${img}" alt="" loading="lazy" decoding="async"><div class="mock-print" style="left:${pr[0]}%;top:${pr[1]}%;width:${pr[2]}%">${opts.design === 'vintage' ? vintageSVG(opts) : printSVG(opts)}</div></div>`;
}

// One shirt photo carrying both prints (classic and vintage) so they can cross-fade.
function teeDuo(opts, showVintage) {
  const m = MOCKUPS.tee;
  const img = m.img[opts.shirt] || m.img.white;
  const label = `${(opts.nb || '').trim()} ${opts.city || ''} tee`;
  const p = m.print, v = VINTAGE_PRINT;
  return `<div class="mock duo${showVintage ? ' show-v' : ''}" role="img" aria-label="${esc(label)}"><img src="${img}" alt="" loading="lazy" decoding="async">`
    + `<div class="mock-print p-classic" style="left:${p[0]}%;top:${p[1]}%;width:${p[2]}%">${printSVG(opts)}</div>`
    + `<div class="mock-print p-vintage" style="left:${v[0]}%;top:${v[1]}%;width:${v[2]}%">${vintageSVG(opts)}</div></div>`;
}
const motionOK = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fontsReady = (document.fonts && document.fonts.load)
  ? Promise.all([document.fonts.load('100px "CityCrisp Varsity"'), document.fonts.load('700 100px "Montserrat"')]).catch(() => {})
  : Promise.resolve();

// ----- Hero: cycle city videos, each showing the classic print, then the vintage one -----
(function hero() {
  const vids = [...document.querySelectorAll('.hero-vid')];
  const scenes = [
    { label: 'CHICAGO', name: 'Chicago', art: 'chi', vintage: 'chi', nb: 'Logan Square', l2: 'street ball legend', shirt: 'white' },
    { label: 'NEW YORK', name: 'New York', art: 'nyc', vintage: 'nyc', nb: 'Astoria', l2: 'unofficial mayor', shirt: 'white' },
    { label: 'LOS ANGELES', name: 'Los Angeles', art: 'palms', vintage: 'la', nb: 'Echo Park', l2: 'born & raised', shirt: 'cream' },
    { label: 'MIAMI', name: 'Miami', art: 'palms', vintage: 'mia', nb: 'Little Havana', l2: 'resident since 2009', shirt: 'white' }
  ];
  const cityEl = document.getElementById('hero-city');
  const teeEl = document.getElementById('hero-tee');
  const nameEl = document.getElementById('hero-tee-name');
  let i = 0, vintage = false;
  function show(n) {
    vids.forEach((v, k) => {
      if (k === n) { v.classList.add('is-on'); v.play().catch(() => {}); }
      else { v.classList.remove('is-on'); setTimeout(() => v.pause(), 1300); }
    });
    const s = scenes[n];
    cityEl.textContent = s.label;
    nameEl.textContent = s.name + ' tee';
    teeEl.innerHTML = teeDuo({ nb: s.nb, l2: s.l2, city: s.name, art: s.art, vintage: s.vintage, shirt: s.shirt }, false);
  }
  function flip() {
    const d = teeEl.querySelector('.duo');
    if (d) d.classList.toggle('show-v', vintage);
    nameEl.textContent = scenes[i].name + (vintage ? ' vintage tee' : ' tee');
  }
  show(0);
  fontsReady.then(() => show(i));
  // Every 3 s: classic -> vintage, then the next city (classic).
  if (motionOK) setInterval(() => {
    if (!vintage) { vintage = true; flip(); }
    else { vintage = false; i = (i + 1) % scenes.length; show(i); }
  }, 3000);
})();

// ----- City grid: cards cross-fade between the classic and vintage designs -----
(function grid() {
  const el = document.getElementById('city-grid');
  let vintage = false;
  function draw() {
    el.innerHTML = CITIES.map((c, n) => {
      const opts = { nb: c.nb, l2: c.l2, l0: 'Illinois', city: (c.id === 'any-town' || c.id === 'original') ? '' : c.name, art: c.art, vintage: c.vintage, shirt: c.shirt };
      const both = c.vintage && VINTAGE_LINKS.tee[c.id];
      const tag = c.id === 'any-town' ? 'Any town on the map' : both ? `${c.style} or Vintage` : c.style;
      return `
    <a class="city-card" href="#try" data-city="${n}" style="background:${c.bg}">
      ${both ? teeDuo(opts, vintage) : teeSVG(opts)}
      <div class="city-card-row"><strong>${esc(c.name)}</strong><span>${tag} · $32</span></div>
    </a>`;
    }).join('');
  }
  draw();
  fontsReady.then(draw);
  if (motionOK) setInterval(() => {
    vintage = !vintage;
    el.querySelectorAll('.duo').forEach((d) => d.classList.toggle('show-v', vintage));
  }, 3500);
  el.addEventListener('click', (e) => {
    const card = e.target.closest('[data-city]');
    if (!card) return;
    maker.setCity(Number(card.dataset.city));
    maker.setDesign(card.querySelector('.duo.show-v') ? 'vintage' : 'classic');
  });
})();

// ----- Personalizer -----
const maker = (function () {
  const state = { city: 0, nb: 'Logan Square', l2: 'street ball legend', l0: 'Illinois', shirt: 'white', product: 'tee', design: 'classic' };
  const $ = (id) => document.getElementById(id);
  const nb = $('nb'), l2 = $('l2'), l0 = $('l0');
  const hasVintage = (c) => Boolean(c.vintage && VINTAGE_LINKS.tee[c.id]);

  $('city-picker').innerHTML = CITIES.map((c, n) => `<button type="button" class="chip city" data-n="${n}">${esc(c.name)}</button>`).join('');
  $('ideas').innerHTML = IDEAS.slice(0, 6).map((t) => `<button type="button" class="chip" data-idea="${esc(t)}">${esc(t)}</button>`).join('');
  $('product-picker').innerHTML = Object.entries(PRODUCTS).map(([k, p]) => `<button type="button" class="chip city" data-product="${k}">${p.label} · $${p.price}</button>`).join('');
  $('swatches').innerHTML = Object.entries(SHIRTS).map(([k, s]) => `<button type="button" class="swatch" data-shirt="${k}" aria-label="${s.label}" style="background:${s.swatch}"></button>`).join('');

  function render() {
    const c = CITIES[state.city];
    const vint = state.design === 'vintage' && hasVintage(c);
    if (vint) state.product = 'tee';
    $('maker-tee').innerHTML = teeSVG({ nb: state.nb, l2: state.l2, l0: state.l0, city: (c.id === 'any-town' || c.id === 'original') ? '' : c.name, art: c.art, vintage: c.vintage, design: vint ? 'vintage' : 'classic', shirt: state.shirt, product: state.product, stage: true });
    const brand = c.id === 'original';
    const p = PRODUCTS[state.product];
    $('maker-title').textContent = brand ? `CityCrisp Original ${p.label}` : `${c.name} · ${vint ? 'Vintage' : c.style} ${p.label}`;
    $('design-field').style.display = hasVintage(c) ? '' : 'none';
    $('design-hint').style.display = vint ? '' : 'none';
    document.querySelectorAll('#design-picker .chip').forEach((b) => b.classList.toggle('is-on', b.dataset.design === (vint ? 'vintage' : 'classic')));
    document.querySelectorAll('#product-picker .chip').forEach((b) => { b.style.display = (vint && b.dataset.product !== 'tee') ? 'none' : ''; });
    const vtown = vint && c.id === 'any-town';
    $('l0-field').style.display = vtown ? '' : 'none';
    $('l0-count').textContent = `${state.l0.length}/20`;
    $('maker-price').textContent = `$${p.price}`;
    $('buy').textContent = `Continue to personalize & checkout · $${p.price}`;
    $('color-label').textContent = `${{ crew: 'Sweatshirt', hoodie: 'Sweatshirt', onesie: 'Onesie' }[state.product] || 'Shirt'} color · ${p.colors[state.shirt]}`;
    document.querySelectorAll('#product-picker .chip').forEach((b) => b.classList.toggle('is-on', b.dataset.product === state.product));
    document.querySelectorAll('.swatch').forEach((b) => b.setAttribute('aria-label', p.colors[b.dataset.shirt]));
    const town = c.id === 'any-town';
    document.querySelector('label[for="nb"]').textContent = brand ? 'Your city' : town ? 'Your town or neighborhood' : 'Your neighborhood';
    $('city-hint').textContent = town ? "Not one of our cities? Any Town puts your town or neighborhood front and center. No skyline needed." : brand ? 'Our CITYCRISP wordmark with your city under it, plus an optional neighborhood line.' : '';
    $('city-hint').style.display = (town || brand) ? '' : 'none';
    document.querySelector('label[for="l2"]').textContent = brand ? 'Your neighborhood (optional)' : vtown ? 'Your sign line (optional)' : 'Second line (optional)';
    $('ideas-wrap').style.display = brand ? 'none' : '';
    const l2Max = brand ? 24 : vtown ? 20 : vint ? 30 : 28;
    const nbMax = vint ? 22 : 18;
    l2.maxLength = l2Max; nb.maxLength = nbMax;
    if (state.l2.length > l2Max) { state.l2 = state.l2.slice(0, l2Max); l2.value = state.l2; }
    if (state.nb.length > nbMax) { state.nb = state.nb.slice(0, nbMax); nb.value = state.nb; }
    $('nb-count').textContent = `${state.nb.length}/${nbMax}`;
    $('l2-count').textContent = `${state.l2.length}/${l2Max}`;
    document.querySelectorAll('#city-picker .chip').forEach((b) => b.classList.toggle('is-on', Number(b.dataset.n) === state.city));
    document.querySelectorAll('.swatch').forEach((b) => b.classList.toggle('is-on', b.dataset.shirt === state.shirt));
  }

  nb.addEventListener('input', () => { state.nb = nb.value.slice(0, nb.maxLength); render(); });
  l0.addEventListener('input', () => { state.l0 = l0.value.slice(0, 20); render(); });
  $('design-picker').addEventListener('click', (e) => { const b = e.target.closest('[data-design]'); if (b) { state.design = b.dataset.design; render(); } });
  l2.addEventListener('input', () => { state.l2 = l2.value.slice(0, l2.maxLength); render(); });
  function pickCity(n) {
    const mode = (i) => ({ original: 'brand', 'any-town': 'town' })[CITIES[i].id] || 'city';
    const was = mode(state.city), now = mode(n);
    state.city = n;
    if (was !== now) {
      const d = { brand: { nb: 'Chicago', l2: 'logan square' }, town: { nb: 'Naperville', l2: 'local legend' }, city: { nb: 'Logan Square', l2: 'street ball legend' } }[now];
      state.nb = d.nb; state.l2 = d.l2; nb.value = d.nb; l2.value = d.l2;
    }
    render();
  }
  $('city-picker').addEventListener('click', (e) => { const b = e.target.closest('[data-n]'); if (b) pickCity(Number(b.dataset.n)); });
  $('ideas').addEventListener('click', (e) => { const b = e.target.closest('[data-idea]'); if (b) { state.l2 = b.dataset.idea; l2.value = state.l2; render(); } });
  $('product-picker').addEventListener('click', (e) => { const b = e.target.closest('[data-product]'); if (b) { state.product = b.dataset.product; render(); } });
  $('swatches').addEventListener('click', (e) => { const b = e.target.closest('[data-shirt]'); if (b) { state.shirt = b.dataset.shirt; render(); } });
  $('surprise').addEventListener('click', () => {
    const pool = IDEAS.filter((t) => t !== state.l2);
    state.l2 = pool[Math.floor(Math.random() * pool.length)];
    l2.value = state.l2; render();
  });
  // Printify's checkout can't be pre-filled, so show exactly what to pick and type before sending people there.
  const dlg = $('handoff');
  $('buy').addEventListener('click', (e) => {
    const c = CITIES[state.city];
    const vint = state.design === 'vintage' && hasVintage(c);
    const link = vint ? VINTAGE_LINKS.tee[c.id] : BUY_LINKS[state.product][c.id];
    if (!link) return;
    e.preventDefault();
    const p = PRODUCTS[state.product];
    const nbLabel = document.querySelector('label[for="nb"]').textContent;
    const l2Label = document.querySelector('label[for="l2"]').textContent.replace(/\s*\(optional\)/i, '').replace('Second line', 'Your line');
    const rows = [[nbLabel, state.nb.trim()]];
    if (vint && c.id === 'any-town' && state.l0.trim()) rows.unshift(['Your state or city', state.l0.trim()]);
    if (state.l2.trim()) rows.push([l2Label, state.l2.trim()]);
    $('handoff-color').textContent = p.colors[state.shirt];
    $('handoff-rows').innerHTML = rows.map(([k, v], i) => `<div class="ho-row"><div><span class="ho-k">${esc(k)}</span><span class="ho-v">${esc(v)}</span></div><button type="button" class="ho-copy" data-i="${i}">Copy</button></div>`).join('');
    $('handoff-rows').querySelectorAll('.ho-copy').forEach((b) => b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(rows[b.dataset.i][1]); b.textContent = 'Copied'; setTimeout(() => { b.textContent = 'Copy'; }, 1500); } catch (err) { /* clipboard blocked; text is visible to retype */ }
    }));
    $('handoff-go').href = link;
    if (dlg.showModal) dlg.showModal(); else window.location.href = link;
  });
  $('handoff-back').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });

  render();
  if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('100px "CityCrisp Varsity"'), document.fonts.load('700 100px "Montserrat"')]).then(render).catch(() => {});
  return { setCity: pickCity, setDesign: (d) => { state.design = d; render(); } };
})();

// ----- Email signup -----
document.getElementById('signup').addEventListener('submit', async (e) => {
  e.preventDefault();
  const msg = document.getElementById('signup-msg');
  const email = document.getElementById('email').value.trim();
  if (!SIGNUP_ACTION) { msg.textContent = 'Signups open very soon. Thanks for your patience!'; return; }
  try {
    const body = new FormData(); body.append('email_address', email);
    const res = await fetch(SIGNUP_ACTION, { method: 'POST', body, headers: { Accept: 'application/json' } });
    const data = await res.json().catch(() => ({}));
    if (data.status === 'quarantined' && data.url) {
      // Kit sometimes asks for a quick "I'm not a robot" check before adding the address.
      msg.innerHTML = `One more step: <a href="${data.url}" target="_blank" rel="noopener">confirm you're human</a> to finish signing up.`;
    } else if (res.ok) {
      msg.textContent = "You're on the list. Thanks!";
      e.target.reset();
    } else {
      msg.textContent = 'Something went wrong. Please try again.';
    }
  } catch (err) {
    msg.textContent = 'Something went wrong. Please try again.';
  }
});
