// CityCrisp site script: hero video cycle, tee renderer, personalizer.

// Printify product links, filled in once products are live. Keys match CITIES[].id.
const BUY_LINKS = {
  'chicago': 'https://citycrisp.printify.me/product/35425052',
  'new-york': 'https://citycrisp.printify.me/product/35428019',
  'los-angeles': 'https://citycrisp.printify.me/product/35428074',
  'miami': 'https://citycrisp.printify.me/product/35428129',
  'detroit': 'https://citycrisp.printify.me/product/35428181',
  'any-town': 'https://citycrisp.printify.me/product/35428241'
};
// Email signup endpoint (e.g. a Kit form action URL), filled in once connected.
const SIGNUP_ACTION = '';

const ART = {
  chi: '<polyline points="0,70 0,55 8,55 8,44 16,44 16,55 22,55 22,36 30,36 30,28 34,28 34,36 40,36 40,58 46,58 50,22 62,22 66,58 72,58 72,46 80,46 80,58 86,58 86,40 92,40 92,58 98,58 98,30 104,30 104,18 110,18 110,12 116,12 116,22 122,22 122,34 126,34 126,58 132,58 132,32 136,32 136,22 139,22 139,14 141,14 141,22 144,22 144,32 148,32 148,58 152,58 152,44 162,44 162,50 170,50 170,40 178,40 178,56 186,56 186,48 194,48 194,58 200,58 200,70" fill="none" stroke-linejoin="round"/><path d="M53 22V8M59 22V11M111 12V1M115 12V3"/><line x1="0" y1="70.5" x2="200" y2="70.5"/>',
  nyc: '<polyline points="0,70 0,50 10,50 10,40 18,40 18,52 26,52 26,34 34,34 34,56 42,56 42,30 46,30 46,24 50,24 50,30 54,30 54,58 62,58 62,26 66,26 66,20 69,20 69,14 71,14 71,6 72,0 73,6 73,14 75,14 75,20 78,20 78,26 82,26 82,58 90,58 90,38 98,38 98,52 104,52 104,30 108,24 110,16 111,8 112,16 114,24 118,30 118,56 126,56 126,42 136,42 136,58 144,58 144,32 152,32 152,48 160,48 160,36 168,36 168,56 176,56 176,44 186,44 186,54 200,54 200,70" fill="none" stroke-linejoin="round"/><line x1="0" y1="70.5" x2="200" y2="70.5"/>',
  palms: '<path d="M78 70A22 22 0 0 1 122 70" fill="none"/><path d="M150 70Q145 40 156 14M156 14Q140 6 128 16M156 14Q170 4 184 14M156 14Q148 0 134 2M156 14Q166 -2 178 2M42 70Q38 48 47 30M47 30Q34 24 24 32M47 30Q58 22 68 30M47 30Q40 18 30 18" fill="none" stroke-linecap="round"/><line x1="0" y1="70.5" x2="200" y2="70.5"/>'
};

const SHIRTS = {
  white: { fill: '#FFFFFF', stroke: '#C9CED6', ink: '#14213D', accent: '#22709F', label: 'White' },
  sand: { fill: '#E8DFCF', stroke: '#C9C0AE', ink: '#14213D', accent: '#22709F', label: 'Sand' },
  heather: { fill: '#CDD0D5', stroke: '#B3B7BE', ink: '#14213D', accent: '#1B5E86', label: 'Heather' },
  black: { fill: '#1E1E20', stroke: '#000000', ink: '#F4F1EA', accent: '#7CC6EE', label: 'Black' }
};

const CITIES = [
  { id: 'chicago', name: 'Chicago', art: 'chi', style: 'Skyline', nb: 'Wicker Park', l2: 'knows a guy', shirt: 'white', bg: '#DCEEF8' },
  { id: 'new-york', name: 'New York', art: 'nyc', style: 'Skyline', nb: 'Harlem', l2: 'block party commissioner', shirt: 'white', bg: '#FFE3D9' },
  { id: 'los-angeles', name: 'Los Angeles', art: 'palms', style: 'Palms', nb: 'Silver Lake', l2: 'brunch committee', shirt: 'sand', bg: '#FFF1C9' },
  { id: 'miami', name: 'Miami', art: 'palms', style: 'Palms', nb: 'Little Havana', l2: 'born & raised', shirt: 'white', bg: '#E3EFE6' },
  { id: 'detroit', name: 'Detroit', art: 'type', style: 'Classic', nb: 'Corktown', l2: 'resident since 2014', shirt: 'heather', bg: '#ECE6F6' },
  { id: 'any-town', name: 'Your Town', art: 'type', style: 'Classic', nb: 'Main Street', l2: 'local legend', shirt: 'black', bg: '#F2EAD8' }
];

const IDEAS = ['resident since 2009', 'street ball legend', 'neighborhood hero', 'back-to-back best looking', 'most eligible bachelor', 'unofficial mayor', 'still looking for parking', 'born & raised', 'block party commissioner', 'knows a guy', 'brunch committee', 'run club captain'];

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// Returns an SVG string of the tee with its small chest print.
function teeSVG({ nb, l2, city, art, shirt }) {
  const s = SHIRTS[shirt] || SHIRTS.white;
  const name = (nb || '').trim().toLowerCase() || 'your neighborhood';
  const line2 = (l2 || '').trim();
  const nbSize = Math.max(10, Math.min(15, Math.floor(150 / (name.length * 0.58))));
  const l2Size = Math.max(10, Math.min(13, Math.floor(150 / (Math.max(line2.length, 1) * 0.42))));
  let y;
  let artMarkup = '';
  if (ART[art]) {
    artMarkup = `<g transform="translate(150 128) scale(0.6)" stroke="${s.ink}" stroke-width="3.6">${ART[art]}</g>`;
    y = 128 + 44 + 6;
  } else {
    artMarkup = `<g transform="translate(190 150)" fill="${s.ink}" stroke="${s.ink}" stroke-width="1.4"><path d="M0 7H14M26 7H40M20 2L21.5 5.5L25 7L21.5 8.5L20 12L18.5 8.5L15 7L18.5 5.5Z"/></g>`;
    y = 150 + 14 + 8;
  }
  const nbY = y + nbSize;
  const cityY = nbY + 13;
  const l2Y = cityY + 6 + l2Size;
  const cityLabel = (city || '').toUpperCase().split('').join(' ');
  return `<svg viewBox="0 0 420 480" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(name)} ${esc(city || '')} tee">
<path d="M140 20 Q210 58 280 20 L362 52 L412 142 L352 172 L332 148 L332 470 L88 470 L88 148 L68 172 L8 142 L58 52 Z" fill="${s.fill}" stroke="${s.stroke}" stroke-width="2" stroke-linejoin="round"/>
<path d="M140 20 Q210 70 280 20" fill="none" stroke="${s.stroke}" stroke-width="2"/>
${artMarkup}
<text x="210" y="${nbY}" text-anchor="middle" font-family="Archivo, sans-serif" font-weight="500" font-size="${nbSize}" letter-spacing="0.6" fill="${s.ink}">${esc(name)}</text>
${city ? `<text x="210" y="${cityY}" text-anchor="middle" font-family="Archivo, sans-serif" font-weight="600" font-size="7" letter-spacing="2.4" fill="${s.accent}">${esc(cityLabel)}</text>` : ''}
${line2 ? `<text x="210" y="${l2Y}" text-anchor="middle" font-family="'Instrument Serif', Georgia, serif" font-style="italic" font-size="${l2Size}" fill="${s.ink}">${esc(line2)}</text>` : ''}
</svg>`;
}

// ----- Hero: cycle city videos -----
(function hero() {
  const vids = [...document.querySelectorAll('.hero-vid')];
  const scenes = [
    { label: 'CHICAGO', name: 'Chicago', art: 'chi', nb: 'Logan Square', l2: 'street ball legend', shirt: 'white' },
    { label: 'NEW YORK', name: 'New York', art: 'nyc', nb: 'Astoria', l2: 'unofficial mayor', shirt: 'white' },
    { label: 'LOS ANGELES', name: 'Los Angeles', art: 'palms', nb: 'Echo Park', l2: 'born & raised', shirt: 'sand' },
    { label: 'MIAMI', name: 'Miami', art: 'palms', nb: 'Little Havana', l2: 'resident since 2009', shirt: 'white' }
  ];
  const cityEl = document.getElementById('hero-city');
  const teeEl = document.getElementById('hero-tee');
  const nameEl = document.getElementById('hero-tee-name');
  let i = 0;
  function show(n) {
    vids.forEach((v, k) => {
      if (k === n) { v.classList.add('is-on'); v.play().catch(() => {}); }
      else { v.classList.remove('is-on'); setTimeout(() => v.pause(), 1300); }
    });
    const s = scenes[n];
    cityEl.textContent = s.label;
    nameEl.textContent = s.name + ' tee';
    teeEl.innerHTML = teeSVG({ nb: s.nb, l2: s.l2, city: s.name, art: s.art, shirt: s.shirt });
  }
  show(0);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce) setInterval(() => { i = (i + 1) % scenes.length; show(i); }, 6000);
})();

// ----- City grid -----
(function grid() {
  const el = document.getElementById('city-grid');
  el.innerHTML = CITIES.map((c, n) => `
    <a class="city-card" href="#try" data-city="${n}" style="background:${c.bg}">
      ${teeSVG({ nb: c.nb, l2: c.l2, city: c.id === 'any-town' ? '' : c.name, art: c.art, shirt: c.shirt })}
      <div class="city-card-row"><strong>${esc(c.name)}</strong><span>${c.style} · $32</span></div>
    </a>`).join('');
  el.addEventListener('click', (e) => {
    const card = e.target.closest('[data-city]');
    if (card) maker.setCity(Number(card.dataset.city));
  });
})();

// ----- Personalizer -----
const maker = (function () {
  const state = { city: 0, nb: 'Logan Square', l2: 'street ball legend', shirt: 'white' };
  const $ = (id) => document.getElementById(id);
  const nb = $('nb'), l2 = $('l2');

  $('city-picker').innerHTML = CITIES.map((c, n) => `<button type="button" class="chip city" data-n="${n}">${esc(c.name)}</button>`).join('');
  $('ideas').innerHTML = IDEAS.slice(0, 6).map((t) => `<button type="button" class="chip" data-idea="${esc(t)}">${esc(t)}</button>`).join('');
  $('swatches').innerHTML = Object.entries(SHIRTS).map(([k, s]) => `<button type="button" class="swatch" data-shirt="${k}" aria-label="${s.label}" style="background:${s.fill}"></button>`).join('');

  function render() {
    const c = CITIES[state.city];
    $('maker-tee').innerHTML = teeSVG({ nb: state.nb, l2: state.l2, city: c.id === 'any-town' ? '' : c.name, art: c.art, shirt: state.shirt });
    $('maker-title').textContent = `${c.name} · ${c.style} Tee`;
    $('nb-count').textContent = `${state.nb.length}/18`;
    $('l2-count').textContent = `${state.l2.length}/28`;
    document.querySelectorAll('#city-picker .chip').forEach((b) => b.classList.toggle('is-on', Number(b.dataset.n) === state.city));
    document.querySelectorAll('.swatch').forEach((b) => b.classList.toggle('is-on', b.dataset.shirt === state.shirt));
  }

  nb.addEventListener('input', () => { state.nb = nb.value.slice(0, 18); render(); });
  l2.addEventListener('input', () => { state.l2 = l2.value.slice(0, 28); render(); });
  $('city-picker').addEventListener('click', (e) => { const b = e.target.closest('[data-n]'); if (b) { state.city = Number(b.dataset.n); render(); } });
  $('ideas').addEventListener('click', (e) => { const b = e.target.closest('[data-idea]'); if (b) { state.l2 = b.dataset.idea; l2.value = state.l2; render(); } });
  $('swatches').addEventListener('click', (e) => { const b = e.target.closest('[data-shirt]'); if (b) { state.shirt = b.dataset.shirt; render(); } });
  $('surprise').addEventListener('click', () => {
    const pool = IDEAS.filter((t) => t !== state.l2);
    state.l2 = pool[Math.floor(Math.random() * pool.length)];
    l2.value = state.l2; render();
  });
  $('buy').addEventListener('click', (e) => {
    const link = BUY_LINKS[CITIES[state.city].id];
    if (link) { e.preventDefault(); window.location.href = link; }
  });

  render();
  return { setCity(n) { state.city = n; render(); } };
})();

// ----- Email signup -----
document.getElementById('signup').addEventListener('submit', async (e) => {
  e.preventDefault();
  const msg = document.getElementById('signup-msg');
  const email = document.getElementById('email').value.trim();
  if (!SIGNUP_ACTION) { msg.textContent = 'Signups open very soon. Thanks for your patience!'; return; }
  try {
    const body = new FormData(); body.append('email_address', email);
    await fetch(SIGNUP_ACTION, { method: 'POST', body, mode: 'no-cors' });
    msg.textContent = "You're on the list. Check your inbox to confirm.";
    e.target.reset();
  } catch (err) {
    msg.textContent = 'Something went wrong. Please try again.';
  }
});
