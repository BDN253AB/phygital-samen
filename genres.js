/* Alle veertien bellen bij elkaar. Een mix is drie bellen; welke drie staat achter het hekje in het adres, zoals mix.html#vilt+terror+arab.
   Alles wordt uitgerekend, er zit geen bestaande muziek in. */
'use strict';
const KLEUR = {}, BASIS = JSON.parse(JSON.stringify(BOUWER.kit.DIRS.schranz)), kopie = x => JSON.parse(JSON.stringify(x));
const FAMILIE = { downtempo: 'beats', reggaeton: 'beats', drill: 'beats', afro: 'zon', arab: 'zon', groove: 'schranz', bounce: 'schranz', schranz: 'schranz', hardstyle: 'terror', breakcore: 'terror', terror: 'terror', vilt: 'stilte', fase: 'stilte', glas: 'stilte' };
{ const { STYLE, C } = BOUWER.kit; KLEUR.beats = C; Object.assign(STYLE.downtempo.col, { knal: C.lemon }); Object.assign(STYLE.reggaeton.col, { knal: C.hot }); Object.assign(STYLE.drill.col, { knal: C.lemon }); }

/* ---- zon ---- */
(() => {
  const { DIRS, DIR_ORDER, STYLE, SWEET, FILLS } = BOUWER.kit, C = KLEUR.zon = { ...BOUWER.kit.C };
  for (const g of ['afro', 'arab']) DIRS[g] = kopie(DIRS.downtempo);
  SWEET.afro = [0, 3, 7, 10, 14];
  C.amber = [255, 160, 10]; C.terra = [255, 84, 16]; C.zee = [0, 205, 225]; C.goud = [255, 205, 70]; C.roos = [255, 40, 130];
  const zet = (g, o, pat) => { Object.assign(DIRS[g], o); for (const k in pat) DIRS[g].pat[k] = [pat[k], pat[k], pat[k]]; };

  // afro house: vier op de vloer, conga's die er omheen praten, schudders, ronde bas, tokkelende duimpiano
  zet('afro', { name: 'Afro house', bpms: [120, 125], bpm: 120, root: 33, prog: [0, 0, -4, -2], swing: .16, kick: { f0: 160, f1: 47, sw: .045, dec: .34, drive: .12 }, bass: 'round', snare: 'wood', hatKind: 'shaker', hatF: 7200, perc: 'c', pad: 'warm', stab: 'keys', lead: 'pluck', scale: [0, 3, 5, 7, 10] }, {
    kick: 'x...x...x...x...', klap: '....x..o....x.o.', tik: 'x.XxxoXxx.XxxoXx', bas: 'x..x..x...x..x..', perc: 'c..hc.h...c.h.cc', akkoord: '...s..s....s....' });
  DIRS.afro.mel = ['0..2..4...3.2...', '0..2..4...3.2...', '0..2..4...3.2...'];

  // Arabisch: het maqsum-ritme (doem tak, tak doem, tak) op 100, hijaz-toonladder, oed en ney
  zet('arab', { name: 'Arabisch', bpms: [95, 100, 105], bpm: 100, root: 31, prog: [0, 0, 1, 0], swing: .06, kick: { f0: 170, f1: 54, sw: .05, dec: .4, drive: .05, skin: 1 }, bass: 'round', glide: .12, snare: 'wood', rolls: 0, hatKind: 'metal', hatF: 7600, hatG: .8, perc: 'h', pad: 'dark', stab: 'strum', lead: 'flute', scale: [0, 1, 4, 5, 7, 8, 10], chord: [0, 1, 5, 7] }, {
    kick: 'x.......x.......', klap: '..x...x.....x...', tik: 'x.xxX.x.x.xxX.xx', bas: 'x..x....x...n.x.', perc: 'b.h.kkh.b.k.h.kh', akkoord: 's..s..s.s...s...' });
  DIRS.arab.mel = ['0-1-2---1-0-....', '0-1-2---1-0-....', '0-1-2---1-0-....'];
  SWEET.arab = [0, 7, 12, 16]; FILLS.arab = ['tom', 'gap', 'roll', 'tom']; FILLS.afro = ['tom', 'gap', 'chop', 'tom'];

  // kleuren: avondzon op het strand, zee bij nacht, en de hitte van de dansvloer
  STYLE.afro = { spine: 'beads', rims: [C.amber, C.terra, C.goud, C.amber], bolt: C.goud, glow: C.terra, bg: [[158, 48, 0], [58, 12, 4], [9, 1, 3]], neb: [C.terra, C.amber, C.roos],
    col: { kick: C.terra, knal: C.goud, bas: C.amber, tik: C.goud, klap: C.roos, perc: C.terra, akkoord: C.amber, textuur: C.goud, spanning: C.terra, diepte: C.terra, melodie: C.milk, stem: C.roos } };
  STYLE.arab = { spine: 'ribbon', rims: [C.zee, C.teal, C.zee, C.teal], bolt: C.goud, glow: C.zee, bg: [[0, 66, 96], [0, 20, 48], [0, 2, 12]], neb: [C.zee, C.uv, C.goud],
    col: { kick: C.zee, knal: C.mint, bas: C.zee, tik: C.goud, klap: C.goud, perc: C.teal, akkoord: C.goud, textuur: C.zee, spanning: C.goud, diepte: C.cobalt, melodie: C.milk, stem: C.lilac } };
})();

/* ---- nacht ---- */
(() => {
  const { DIRS, DIR_ORDER, STYLE, SWEET, FILLS } = BOUWER.kit, C = KLEUR.schranz = { ...BOUWER.kit.C };
  for (const g of ['groove', 'bounce']) DIRS[g] = kopie(BASIS);
  C.brand = [255, 106, 0]; C.zuur = [196, 255, 0]; C.bloed = [255, 0, 34]; C.staal = [190, 215, 235]; C.diep = [0, 190, 150]; C.violet = [140, 30, 255];
  const zet = (g, o, pat) => { Object.assign(DIRS[g], o); for (const k in pat) DIRS[g].pat[k] = [pat[k], pat[k], pat[k]]; };

  // groove: rollende trommels die om een droge stamp heen draaien, alles duwt naar voren
  zet('groove', { name: 'Groove', bpms: [135, 140, 145], bpm: 140, root: 33, prog: [0, 0, 0, 0], swing: .1, kick: { f0: 190, f1: 49, sw: .035, dec: .27, drive: .38 }, bass: 'roll', snare: 'clap', hatKind: 'shaker', hatF: 8200, hatG: 1.1, perc: 'c', pad: 'dark', stab: 'stab', lead: 'pluck', scale: [0, 3, 5, 7, 10], chord: [0, 3, 7, 10] }, {
    kick: 'x...x...x...x...', klap: '....x..o....x...', tik: 'x.Oxx.Oxx.Oxx.Ox', bas: '..xx.xx...xx.xxn', perc: 'h.ch..hcc.h.ch.t', akkoord: '...s......s.....' });
  DIRS.groove.mel = ['0..0..3...2.0...', '0..0..3...2.0...', '0..0..3...2.0...']; SWEET.groove = [0, 3, 7, 10]; FILLS.groove = ['tom', 'gap', 'tom', 'roll'];

  // bounce: de bas springt precies tussen de stampen op, met een vrolijk vals deuntje erover
  zet('bounce', { name: 'Bounce', bpms: [145, 150, 155], bpm: 150, root: 31, prog: [0, 0, -4, -2], swing: 0, kick: { f0: 230, f1: 50, sw: .032, dec: .24, drive: .5 }, bass: 'donk', snare: 'clap', hatKind: 'crack', hatF: 9200, hatG: .9, perc: 'w', pad: 'stab', stab: 'keys', lead: 'glide', scale: [0, 2, 3, 5, 7, 8, 10], chord: [0, 3, 7, 12] }, {
    kick: 'x...x...x...x...', klap: '....x.......x..o', tik: '..O...O...O..xO.', bas: '..x...X...x..xX.', perc: 'w..w..w...w.w...', akkoord: '..s...s...s...s.' });
  DIRS.bounce.mel = ['4.4.2.4.5.4.2.0.', '4.4.2.4.5.4.2.0.', '4.4.2.4.5.4.2.0.']; SWEET.bounce = [0, 3, 7, 12]; FILLS.bounce = ['roll', 'hatroll', 'chop', 'gap'];

  // schranz: geen genade. Vervormde stamp, metalen lus, een zaag die niet ophoudt
  zet('schranz', { bpms: [150, 155, 160], bpm: 155, prog: [0, 0, 1, 0], kick: { f0: 240, f1: 45, sw: .035, dec: .33, drive: 1.1 } }, {
    kick: 'x...x...x...x...', klap: '....x.......x...', tik: 'xxXxxxXxxxXxxxXx', bas: '.xxx.xxx.xxx.xxX', perc: 'm.mm.mm.m.mm.mmm', akkoord: '..s..s....s..s..' });
  DIRS.schranz.mel = ['0.0.1.0.0.3.0.1.', '0.0.1.0.0.3.0.1.', '0.0.1.0.0.3.0.1.'];

  // kleuren die met elkaar vechten: oranje op gifgroen-blauw, zuurgeel op paars, staal en bloed
  STYLE.groove = { spine: 'beads', rims: [C.brand, C.diep, C.lemon, C.brand], bolt: C.lemon, glow: C.diep, bg: [[0, 92, 78], [0, 32, 36], [0, 4, 8]], neb: [C.diep, C.brand, C.cobalt],
    col: { kick: C.brand, knal: C.lemon, bas: C.diep, tik: C.lemon, klap: C.hot, perc: C.brand, akkoord: C.mint, textuur: C.diep, spanning: C.brand, diepte: C.teal, melodie: C.milk, stem: C.brand } };
  STYLE.bounce = { spine: 'stuiter', rims: [C.zuur, C.cyan, C.zuur, C.pink], bolt: C.zuur, glow: C.violet, bg: [[104, 0, 168], [38, 0, 76], [6, 0, 16]], neb: [C.violet, C.pink, C.cyan],
    col: { kick: C.pink, knal: C.cyan, bas: C.zuur, tik: C.cyan, klap: C.zuur, perc: C.lemon, akkoord: C.cyan, textuur: C.zuur, spanning: C.pink, diepte: C.lilac, melodie: C.zuur, stem: C.hot } };
  STYLE.schranz = { spine: 'zigzag', rims: [C.bloed, C.staal, C.bloed, C.staal], bolt: C.staal, glow: C.bloed, bg: [[104, 0, 10], [34, 0, 6], [5, 0, 2]], neb: [C.bloed, C.staal, C.hot],
    col: { kick: C.staal, knal: C.lime, bas: C.bloed, tik: C.staal, klap: C.lime, perc: C.staal, akkoord: C.bloed, textuur: C.staal, spanning: C.lime, diepte: C.red, melodie: C.lime, stem: C.lime } };
})();

/* ---- geweld ---- */
(() => {
  const { DIRS, DIR_ORDER, STYLE, SWEET, FILLS } = BOUWER.kit, C = KLEUR.terror = { ...BOUWER.kit.C };
  for (const g of ['hardstyle', 'breakcore', 'terror']) DIRS[g] = kopie(BASIS);
  Object.assign(C, { goud: [255, 196, 30], roze: [255, 40, 190], ijs: [120, 215, 255], zuur: [206, 255, 0], papier: [255, 246, 222], inkt: [24, 10, 34], cyaan: [0, 220, 235], knalroze: [255, 0, 120], bot: [232, 220, 196], roest: [214, 78, 18], bloed: [232, 0, 22], ijzer: [150, 158, 172] });
  const zet = (g, o, pat) => { Object.assign(DIRS[g], o); for (const k in pat) DIRS[g].pat[k] = [pat[k], pat[k], pat[k]]; };

  // hardstyle: een stamp met een lange zingende staart, en de omgekeerde bas die er telkens tussen aanzwelt
  zet('hardstyle', { name: 'Hardstyle', bpms: [150, 155, 160], bpm: 150, root: 31, prog: [0, 0, -4, -2], swing: 0, kick: { kind: 'staart', f0: 820, f1: 49, hold: .27, drive: 16, mid: 950 }, bass: 'omgekeerd', snare: 'clap', hatKind: 'crack', hatF: 9000, hatG: .75, perc: 'P', pad: 'stab', stab: 'super', lead: 'gil', scale: [0, 2, 3, 5, 7, 8, 10], chord: [0, 3, 7, 12] }, {
    kick: 'x...x...x...x...', klap: '....x.......x...', tik: '..O...O...O...O.', bas: '..x...x...x...x.', perc: 'P.....P...P..P..', akkoord: 's..s..s...s..s..' });
  DIRS.hardstyle.mel = ['0-.0-.2-3-.2-.0.', '0-.0-.2-3-.2-.0.', '0-.0-.2-3-.2-.0.']; SWEET.hardstyle = [0, 3, 7, 12]; FILLS.hardstyle = ['roll', 'gap', 'tom', 'gap'];

  // breakcore: een drumstel door de versnipperaar, een grommende bas en een muziekdoosje dat nergens van weet
  zet('breakcore', { name: 'Breakcore', bpms: [170, 175, 180], bpm: 175, root: 33, prog: [0, 0, 3, -2], swing: 0, kick: { f0: 210, f1: 54, sw: .028, dec: .2, drive: .55 }, bass: 'reese', snare: 'amen', hatKind: 'trash', hatF: 7600, hatG: .8, perc: 'S', pad: 'stab', stab: 'stab', lead: 'bell', scale: [0, 2, 3, 7, 8], chord: [0, 3, 7, 10] }, {
    kick: 'x.x.......xx....', klap: '....x..o.o..x..o', tik: 'x.x.xxx.x.xxx.xO', bas: 'X-----..x--.X---', perc: 'K.HKS.HSKHSKS.RS', akkoord: '...s......s..s..' });
  DIRS.breakcore.mel = ['0.2.4.7.4.2.1...', '0.2.4.7.4.2.1...', '0.2.4.7.4.2.1...']; SWEET.breakcore = [0, 3, 7, 14]; FILLS.breakcore = ['roll', 'hatroll', 'gap', 'roll'];

  // terror: gabber op topsnelheid. De stamp is een muur, de rest is sloopwerk
  zet('terror', { name: 'Terror', bpms: [190, 200, 210], bpm: 200, root: 29, prog: [0, 0, 0, 1], swing: 0, kick: { kind: 'staart', f0: 520, f1: 55, hold: .19, drive: 38, mid: 1900 }, bass: 'muur', snare: 'blik', hatKind: 'metal', hatF: 8800, hatG: .8, perc: 'Z', pad: 'dark', stab: 'stab', lead: 'hoover', scale: [0, 1, 3, 6, 7], chord: [0, 1, 6] }, {
    kick: 'x...x...x...x...', klap: '....x.......x.oo', tik: '..X...X...X...X.', bas: '..xx..xx..xx..xx', perc: 'Z..Z..Z..Z..Z.Z.', akkoord: 's.....s.....s...' });
  DIRS.terror.mel = ['0---3-1-0---6-4-', '0---3-1-0---6-4-', '0---3-1-0---6-4-']; SWEET.terror = [0, 6, 12]; FILLS.terror = ['roll', 'gap', 'roll', 'tom'];

  // hoe de vormen binnen één bel tegen elkaar staan
  DIRS.hardstyle.mix = { kick: .82, bas: .68, klap: 1.9, tik: 1.5, perc: 1.5, akkoord: 1.35 };
  DIRS.breakcore.mix = { kick: 1.7, knal: 1.3, bas: .72, klap: 1.2, perc: 1.15, tik: 1.1, akkoord: 1.4 };
  DIRS.terror.mix = { kick: 1.25, knal: 1.1, bas: 1.25, klap: 1.15, tik: 1.5, akkoord: 1.6 };

  // drie werelden: elektrisch blauw met roze en goud · gifgroen papier met roze en cyaan · roetzwart met roest, bot en bloed
  STYLE.hardstyle = { spine: 'chroom', rims: [C.ijs, C.roze, C.goud, C.ijs], bolt: C.goud, glow: C.roze, bg: [[10, 40, 220], [8, 10, 96], [4, 0, 26]], neb: [C.cobalt, C.roze, C.ijs],
    col: { kick: C.roze, knal: C.goud, bas: C.ijs, tik: C.milk, klap: C.goud, perc: C.ijs, akkoord: C.roze, textuur: C.ijs, spanning: C.goud, diepte: C.cobalt, melodie: C.goud, stem: C.roze } };
  STYLE.breakcore = { spine: 'snipper', rims: [C.zuur, C.knalroze, C.cyaan, C.zuur], bolt: C.knalroze, glow: C.zuur, bg: [[98, 122, 0], [44, 62, 4], [10, 18, 4]], neb: [C.zuur, C.knalroze, C.cyaan],
    col: { kick: C.knalroze, knal: C.cyaan, bas: C.zuur, tik: C.papier, klap: C.lemon, perc: C.cyaan, akkoord: C.papier, textuur: C.zuur, spanning: C.knalroze, diepte: C.cyaan, melodie: C.knalroze, stem: C.knalroze } };
  STYLE.terror = { spine: 'draad', rims: [C.ijzer, C.roest, C.bloed, C.ijzer], bolt: C.bot, glow: C.roest, bg: [[58, 22, 10], [22, 9, 8], [3, 2, 3]], neb: [C.roest, C.bloed, C.ijzer],
    col: { kick: C.ijzer, knal: C.roest, bas: C.ijzer, tik: C.bot, klap: C.bot, perc: C.ijzer, akkoord: C.roest, textuur: C.ijzer, spanning: C.roest, diepte: C.bloed, melodie: [255, 60, 40], stem: C.bot } };
})();

/* ---- stilte ---- */
(() => {
  const { DIRS, DIR_ORDER, STYLE, SWEET, FILLS } = BOUWER.kit, C = KLEUR.stilte = { ...BOUWER.kit.C };
  for (const g of ['vilt', 'fase', 'glas']) DIRS[g] = kopie(BASIS);
  Object.assign(C, { room: [255, 236, 200], oker: [236, 158, 36], mos: [132, 152, 62], steen: [206, 74, 48], nacht: [52, 78, 140], wit: [240, 252, 255], koraal: [255, 96, 84], geel: [255, 224, 70], zee: [60, 226, 214], robijn: [232, 24, 72], saffier: [44, 92, 255], smaragd: [0, 196, 126], amber: [255, 178, 30], amethist: [176, 84, 255] });
  const zet = (g, o, pat) => { Object.assign(DIRS[g], { swing: 0, perc: 'x', pad: 'veeg' }, o); for (const k in pat) DIRS[g].pat[k] = [pat[k], pat[k], pat[k]]; FILLS[g] = ['', '', '', '']; };

  // vilt: een piano met een lap stof tussen hamer en snaar, vlak bij je oor, en warme lucht eromheen
  zet('vilt', { name: 'Vilt', bpms: [75, 80, 90], bpm: 80, root: 33, prog: [0, -4, 3, -2], kick: { kind: 'hart', f1: 46, len: .42 }, bass: 'zucht', snare: 'borstel', hatKind: 'hout', hatF: 8000, hatG: 1, stab: 'veeg', lead: 'piano', scale: [0, 2, 3, 5, 7, 8, 10], chord: [0, 3, 7, 14], percToets: 'tokkel', percRij: [7, 4, 9, 4, 8, 4, 7, 2] }, {
    kick: 'x.......x.......', klap: '....o.......x...', tik: 'x.o.x.oox.o.x.o.', bas: 'x.......x.....x.', perc: '..x..x....x..x..', akkoord: 'p...............' });
  DIRS.vilt.mel = ['4-..2-0-..3-2...', '4-..2-0-..3-2...', '4-..2-0-..3-2...']; SWEET.vilt = [0, 3, 7, 14];

  // fase: twee spelers doen precies hetzelfde, en eentje loopt er heel langzaam van weg
  zet('fase', { name: 'Fase', bpms: [110, 120, 130], bpm: 120, root: 31, prog: [0, 0, 0, 0, 2, 2, 2, 2], kick: { kind: 'hart', f1: 58, len: .22 }, bass: 'riet', snare: 'handen', hatKind: 'shaker', hatF: 7200, hatG: .8, stab: 'adem', lead: 'marimba', scale: [0, 2, 4, 7, 9], chord: [0, 4, 7, 11], percToets: 'marimba', percRij: [0, 5, 2, 7, 4, 2, 6, 3] }, {
    kick: 'x.....x.....x...', klap: 'xx.x..xx.x.x.x..', tik: 'xoxoxoxoxoxoxoxo', bas: 'x..x..x...x..x..', perc: 'x.xx.x.x.xx.x.x.', akkoord: 's.s.s.s.s.s.s.s.' });
  DIRS.fase.mel = ['5.73.65.7.36.5.3', '5.73.65.7.36.5.3', '5.73.65.7.36.5.3']; SWEET.fase = [0, 4, 7, 14];

  // glas: gebroken akkoorden die rondjes draaien, er komt steeds een stukje bij of af
  zet('glas', { name: 'Glas', bpms: [90, 100, 110], bpm: 100, root: 33, prog: [0, 0, -4, -4, 3, 3, -2, -2], kick: { kind: 'pauk', f1: 55, len: 1.1 }, bass: 'pedaal', snare: 'triangel', hatKind: 'glas', hatF: 8000, hatG: 1, stab: 'strijk', lead: 'orgel', scale: [0, 2, 3, 5, 7, 8, 10], chord: [0, 3, 7, 12], percToets: 'fluit', percRij: [14, 11, 9, 11, 16, 11, 9, 7] }, {
    kick: 'x...........x...', klap: '........x.......', tik: '..x...x...x...x.', bas: 'x.......x.......', perc: 'x.x.x.x.x.x.x.x.', akkoord: 's..s..s..s..s.s.' });
  DIRS.glas.mel = ['0247420702474207', '0247420702474207', '0247420702474207']; SWEET.glas = [0, 3, 7, 12];

  // hoe de vormen binnen één bel tegen elkaar staan
  DIRS.vilt.mix = { kick: .6, knal: .7, bas: .24, klap: 2.6, tik: 2.8, perc: .95, akkoord: 1.5, melodie: 1.6 };
  DIRS.fase.mix = { kick: .6, knal: .75, bas: .26, klap: 2.4, tik: 1.9, perc: .75, akkoord: 1.5, melodie: 1.5 };
  DIRS.glas.mix = { kick: .5, knal: .6, bas: .24, klap: 1.7, tik: 1.8, perc: .65, akkoord: 1.6, melodie: 1.25 };

  // drie kamers: kaarslicht op wol · diep water met dunne lijnen · een donkere kerk met licht door de ramen
  STYLE.vilt = { spine: 'wol', rims: [C.room, C.oker, C.steen, C.mos], bolt: C.room, glow: C.oker, bg: [[150, 74, 30], [66, 28, 20], [14, 6, 10]], neb: [C.oker, C.steen, C.nacht],
    col: { kick: C.steen, knal: C.nacht, bas: C.mos, tik: C.room, klap: C.oker, perc: C.room, akkoord: C.nacht, textuur: C.room, spanning: C.oker, diepte: C.nacht, melodie: C.room, stem: C.steen } };
  STYLE.fase = { spine: 'golven', rims: [C.wit, C.koraal, C.zee, C.wit], bolt: C.wit, glow: C.zee, bg: [[0, 92, 104], [0, 34, 54], [0, 5, 16]], neb: [C.zee, C.cobalt, C.koraal],
    col: { kick: C.koraal, knal: C.geel, bas: C.zee, tik: C.wit, klap: C.geel, perc: C.koraal, akkoord: C.zee, textuur: C.wit, spanning: C.geel, diepte: C.zee, melodie: C.wit, stem: C.koraal } };
  STYLE.glas = { spine: 'ruiten', rims: [C.amethist, C.robijn, C.saffier, C.amber], bolt: C.amber, glow: C.amethist, bg: [[78, 26, 112], [28, 8, 50], [5, 1, 14]], neb: [C.amethist, C.robijn, C.saffier],
    col: { kick: C.robijn, knal: C.amber, bas: C.saffier, tik: C.wit, klap: C.amber, perc: C.smaragd, akkoord: C.amethist, textuur: C.saffier, spanning: C.amber, diepte: C.saffier, melodie: C.robijn, stem: C.robijn } };
})();
// deze kleuren gebruikt de tekenaar van de lijnen zelf ook
for (const p of ['terror', 'stilte']) for (const n in KLEUR[p]) if (!(n in BOUWER.kit.C)) BOUWER.kit.C[n] = KLEUR[p][n];

const ALLE = Object.keys(FAMILIE), KEUZE = [], REUS = document.documentElement.dataset.machine === 'reus';      // de reus heeft ze allemaal, zo door elkaar dat buren vloeken
if (REUS) KEUZE.push('vilt', 'terror', 'arab', 'bounce', 'glas', 'downtempo', 'breakcore', 'afro', 'fase', 'schranz', 'reggaeton', 'hardstyle', 'groove', 'drill');
else {
for (const g of decodeURIComponent(location.hash.slice(1)).split(/[^a-z]+/)) if (FAMILIE[g] && !KEUZE.includes(g) && KEUZE.length < 3) KEUZE.push(g);
while (KEUZE.length < 3) { const g = ALLE[Math.random() * ALLE.length | 0]; if (!KEUZE.includes(g)) KEUZE.push(g); }      // te weinig gekozen: het lot vult aan
history.replaceState(null, '', '#' + KEUZE.join('+')); }
BOUWER.kit.DIR_ORDER.splice(0, 99, ...KEUZE);
