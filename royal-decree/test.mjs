// node test.mjs : runs the town without a screen.
// 1) every single law must cause something new  2) every pair of laws  3) whole reigns, for balance.
import { Sim, THINGS, ROLES, YEARS, YEAR_SECONDS, lawText, refused } from './sim.js';

const dt = 1 / 20;
function year(S, answer) { S.startYear(); while (S.yearT < YEAR_SECONDS && !S.over) { S.step(dt); if (S.dispute) S.rule(answer(S)); check(S); } }
function check(S) { for (const p of [...S.people, ...S.geese]) if (!Number.isFinite(p.x + p.y) || p.x < -40 || p.x > 1140 || p.y < 200 || p.y > 520) throw new Error(`${p.name || 'goose'} is lost at ${p.x},${p.y}`); }
const all = Object.keys(THINGS).flatMap((t) => Object.keys(ROLES).map((r) => ({ thing: t, role: r }))).filter((l) => !refused(l.thing, l.role));
const base = new Set(); for (let s = 1; s <= 12; s++) { const S = new Sim(s); year(S, () => true); for (const k of S.stories.keys()) base.add(k); }

const alone = {}; let dull = 0; console.log('Single laws: new stories in one year (average of 6 towns)');
for (const l of all) { let n = 0; const seen = new Set(); for (let s = 1; s <= 6; s++) { const S = new Sim(s); S.pass(l.thing, l.role); year(S, (q) => q.rng() < 0.5); for (const k of S.stories.keys()) if (!base.has(k)) { n++; seen.add(k); } } alone[lawText(l)] = seen; if (n < 5) { dull++; console.log(`  DULL ${lawText(l)} ${(n / 6).toFixed(1)} [${[...seen]}]`); } }
console.log(`  ${all.length - dull} of ${all.length} laws reliably do something\n`);

let pairs = 0, clash = 0; const quiet = [], big = {};
for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) {
  pairs++; let hit = false;
  for (let s = 1; s <= 1; s++) { const S = new Sim(s * 7); S.pass(all[i].thing, all[i].role); S.pass(all[j].thing, all[j].role); year(S, (q) => q.rng() < 0.5); if (!S.over) year(S, (q) => q.rng() < 0.5); for (const x of S.stories.values()) if (x.big && !base.has(x.key) && !alone[lawText(all[i])].has(x.key) && !alone[lawText(all[j])].has(x.key)) { hit = true; big[x.key] = (big[x.key] || 0) + 1; } }
  if (hit) clash++; else quiet.push(`${lawText(all[i])} + ${lawText(all[j])}`);
}
console.log(`Pairs: ${clash} of ${pairs} cause something neither law does alone. Clash kinds: ${Object.keys(big).length}`); console.log('  other kinds:', Object.keys(big).filter((k) => !k.startsWith('clash')).join(', ')); const texts = new Set(); for (let s = 1; s <= 12; s++) { const S = new Sim(s); while (!S.over) { const h = S.deal(); while (!S.pass(S.pick(h.things), S.pick(h.roles))); year(S, (q) => q.rng() < 0.5); if (!S.over) S.endYear(); } for (const x of S.stories.values()) texts.add(x.text); if (s === 1) for (const x of [...S.stories.values()]) if (x.key.startsWith('clash')) console.log('   ·', x.key.slice(6), '=>', x.text); } console.log('  different story lines seen in 40 reigns:', texts.size);
console.log('  quiet examples:', quiet.filter((_, k) => k % Math.ceil(quiet.length / 8) === 0));

// Two kinds of king: one who presses anything, and one who reads the card and throws cake at angry people.
for (const kind of ['careless', 'careful']) {
  const ends = {}, N = 100; let years = 0, met = 0, stories = 0, crowd = 0, cakes = 0, dreams = 0;
  for (let s = 1; s <= N; s++) {
    const S = new Sim(s * 31);
    while (!S.over) {
      const h = S.deal(), g = S.goal(); let ok = false, n = 0; S.startYear();
      if (kind === 'careful') for (const r of h.roles) for (const x of S.shuffle(h.things.slice())) if (!ok && x !== 'king' && g.helps.includes(r)) ok = S.pass(x, r);
      while (!ok && n++ < 99) { const x = S.pick(h.things), r = S.pick(h.roles); if (kind === 'careful' && x === 'king' && r === 'illegal') continue; ok = S.pass(x, r); }
      let peak = 0; while (S.yearT < YEAR_SECONDS && !S.over) { S.step(dt); if (S.dispute) S.rule(S.rng() < 0.5); check(S); peak = Math.max(peak, S.crowd().length); if (kind === 'careful' && S.cake && S.crowd().length) { S.throwCake(S.crowd()[0]); cakes++; } }
      crowd += peak; if (!S.over && S.endYear().ok) met++;
    }
    ends[S.over.id] = (ends[S.over.id] || 0) + 1; years += Math.min(YEARS, S.year + (S.over.survived ? 0 : 1)); stories += S.stories.size; dreams += S.over.dream ? 1 : 0;
  }
  console.log(`\n${kind} king: ${(years / N).toFixed(1)} years, survives ${Object.entries(ends).filter(([k]) => !['storm', 'arrested', 'empty'].includes(k)).reduce((a, [, v]) => a + v, 0)}%, ${(met / years * 100).toFixed(0)}% of problems solved, ${(stories / years).toFixed(1)} stories a year, biggest crowd per year ${(crowd / years).toFixed(1)}, ${(cakes / years).toFixed(1)} cakes a year, dream ${dreams}%`, ends);
}
