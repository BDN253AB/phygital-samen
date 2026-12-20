/* Het overzicht: alle bellen aan vijf slierten. Tik er drie in de kom en ze worden samen één machine (mix.html).
   Het pijltje aan het eind van een sliert opent de oorspronkelijke versie. */
'use strict';
(() => {
const LOKAAL = /^(localhost|127\.)/.test(location.hostname), $ = id => document.getElementById(id);
const SLIERT = [
  { bel: ['downtempo', 'reggaeton', 'drill'], open: LOKAAL ? '../beats-patronen/live/' : '../PhygitalBeatSliert/live/', naam: 'PhygitalBeatSliert' },
  { bel: ['afro', 'arab'], ding: [
    { beeld: 'bellen/bubbel.jpg', open: 'https://claude.ai/artifact/Bb2D7pfNFHVjU9XVmKfWMC', naam: 'Bubbelbeat' },
    { beeld: 'bellen/beeld.jpg', open: '../phygital-beat-sculpturen/', naam: 'Phygital Beat Sculpturen', kijk: true }] },
  { bel: ['groove', 'bounce', 'schranz'], open: '../phygital-schranz/', naam: 'PhygitalSchranz' },
  { bel: ['hardstyle', 'breakcore', 'terror'], open: '../phygital-terror/', naam: 'PhygitalTerror' },
  { bel: ['vilt', 'fase', 'glas'], open: '../phygital-stilte/', naam: 'PhygitalStilte' },
];
// de gloed van elke bel
const KLEUR = { downtempo: '#8a1cff', reggaeton: '#ff4a1c', drill: '#00c8ff', afro: '#ff7a14', arab: '#00b7c9', groove: '#00b48c', bounce: '#9a24ff', schranz: '#e0001e', hardstyle: '#2a5cff', breakcore: '#b4e000', terror: '#b8400e', vilt: '#d8862c', fase: '#22c8c0', glas: '#b054ff' };
const PIJL = '<svg viewBox="0 0 32 32"><path d="M7 25Q13 19 24 8"/><path d="M12 8q7 1 12 0-1 6 0 13"/></svg>';
const alle = Object.keys(KLEUR), bel = {}; let mix = [];

const maak = (tag, klas, naam) => { const e = document.createElement(tag); if (klas) e.className = klas; if (naam) e.setAttribute('aria-label', naam); return e; };
const deur = (d, klas = 'deur') => { const a = maak('a', klas, 'Open ' + d.naam); a.href = d.open; if (/^https/.test(d.open)) { a.target = '_blank'; a.rel = 'noopener'; } return a; };
SLIERT.forEach((s, i) => {
  const r = maak('div', 'sliert'); r.innerHTML = '<svg viewBox="0 0 300 100" preserveAspectRatio="none"></svg>'; $('alles').append(r);
  const kl = s.bel.map(b => KLEUR[b]), w = [[46, 38, 58, 44], [58, 62, 36, 52], [42, 60, 46, 60], [60, 40, 62, 48], [48, 56, 40, 54]][i];
  r.firstChild.innerHTML = [[5, .25], [1.6, .9]].map(([b, o], j) => kl.map((c, k) => { const n = kl.length, x = q => -30 + 360 * q / n; return `<path d="M${x(k)} ${w[k]}Q${x(k + .5)} ${w[k] + (k % 2 ? -26 : 24) + j * 4} ${x(k + 1)} ${w[k + 1]}" stroke="${c}" stroke-width="${b}" opacity="${o}" vector-effect="non-scaling-stroke"/>`; }).join('')).join('');
  s.bel.forEach((b, k) => { const e = bel[b] = maak('button', 'bel', b); e.innerHTML = `<img src="bellen/${b}.webp" width="440" height="300" alt="">`; e.style.animationDelay = -(i * 2.3 + k * 1.7) + 's'; e.style.top = [4, -5, 3][(i + k) % 3] + 'px'; e.onclick = () => wissel(b); r.append(e); });
  for (const d of s.ding || []) { const a = deur(d, 'ding'); a.style.backgroundImage = `url(${d.beeld})`; a.innerHTML = `<span class="deur">${PIJL}</span>`; r.append(a); if (d.kijk) { a.hidden = true; a.style.display = 'none'; fetch(d.open, { method: 'HEAD' }).then(q => { if (q.ok) { a.hidden = false; a.style.display = ''; } }).catch(() => {}); } }      // pas zichtbaar als hij online staat
  if (s.open) { const a = deur(s); a.innerHTML = PIJL; r.append(a); }
});

const PLEK = [26, 50, 74];
function teken() {
  const kom = $('kom'); kom.querySelectorAll('button').forEach(e => { if (!mix.includes(e.dataset.b)) e.remove(); });
  mix.forEach((b, i) => {
    let e = kom.querySelector(`[data-b=${b}]`); if (!e) { e = maak('button', '', b + ' uit de mix'); e.dataset.b = b; e.innerHTML = `<img src="bellen/${b}.webp" alt="">`; e.onclick = () => wissel(b); kom.append(e); }
    e.style.left = PLEK[i] + '%'; e.style.marginTop = [-2, 4, -3][i] + '%';
  });
  kom.querySelectorAll('i').forEach((e, i) => e.classList.toggle('op', i < mix.length)); kom.classList.toggle('vol', mix.length === 3);
  for (const b of alle) bel[b].classList.toggle('weg', mix.includes(b));
  const d = document.body.style; ['--a', '--b', '--c'].forEach((v, i) => mix[i] ? d.setProperty(v, `color-mix(in srgb, ${KLEUR[mix[i]]} 62%, #07020f)`) : d.removeProperty(v));
  kom.style.setProperty('--gloed', mix.length ? KLEUR[mix[mix.length - 1]] : 'rgba(160,90,255,.5)'); $('speel').classList.toggle('klaar', mix.length === 3);
  history.replaceState(null, '', mix.length ? '#' + mix.join('+') : location.pathname);
}
// een bel vliegt met een boogje naar de kom; is die vol, dan maakt de oudste plaats
function vlieg(b, na) {
  const q = bel[b].getBoundingClientRect(), k = $('kom').getBoundingClientRect(), i = Math.min(mix.length, 2), x = k.left + k.width * PLEK[i] / 100, y = k.top + k.height / 2;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !q.width) return na();
  const m = new Image(); m.src = `bellen/${b}.webp`; m.className = 'vlieg'; m.style.width = q.width + 'px'; document.body.append(m); const s = k.width * .47 / q.width, px = q.left, py = q.top, ex = x - q.width / 2, ey = y - q.height / 2;
  m.animate([{ transform: `translate(${px}px,${py}px)` }, { transform: `translate(${(px + ex) / 2 + 20}px,${Math.min(py, ey) - 24}px) scale(1.18) rotate(9deg)`, offset: .42 }, { transform: `translate(${ex}px,${ey}px) scale(${s})` }], { duration: 420, easing: 'ease-in-out' }).onfinish = () => { m.remove(); };
  bel[b].classList.add('weg'); setTimeout(na, 400);
}
function wissel(b) {
  if (mix.includes(b)) { mix = mix.filter(x => x !== b); return teken(); }
  if (mix.length > 2) { mix.shift(); teken(); } const n = mix.length; mix.push(b);
  mix.length = n; vlieg(b, () => { if (!mix.includes(b)) { if (mix.length > 2) mix.shift(); mix.push(b); } teken(); });
}
const trek = n => { const p = alle.filter(b => !mix.includes(b)), uit = []; while (uit.length < n) uit.push(p.splice(Math.random() * p.length | 0, 1)[0]); return uit; };
$('lot').onclick = () => { mix = []; mix = trek(3); teken(); };
$('speel').onclick = () => { if (mix.length < 3) { mix.push(...trek(3 - mix.length)); teken(); } document.body.classList.add('open'); setTimeout(() => { location.href = 'mix.html#' + mix.join('+'); }, 480); };
addEventListener('pageshow', () => document.body.classList.remove('open'));
const lees = () => { mix = []; for (const b of location.hash.slice(1).split(/[^a-z]+/)) if (KLEUR[b] && !mix.includes(b) && mix.length < 3) mix.push(b); teken(); };
addEventListener('hashchange', lees); lees();
})();
