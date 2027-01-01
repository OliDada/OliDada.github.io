// By Royal Decree: the town. No drawing in here, so test.mjs can run whole reigns without a screen.
//
// Laws give ROLES to THINGS ("Geese are money"). Villagers never check for a specific law: they only
// ask what role a thing has, so every pairing does something, and two laws can collide on their own.

import { CROSS, RIVALS, DOUBLE, BEATS } from './clashes.js?v=6';

export const YEARS = 10, YEAR_SECONDS = 32, CAKES = 3, ANGER = 1.6;
export const W = 1084, H = 484;

// dodge: what people call it when it is illegal. fake: what they pass off as it when it is worth something.
export const THINGS = {
  bread: { word: 'bread', a: 'a loaf of bread', some: 'bread', the: 'the bread', many: 'loaves', name: 'Bread', be: 'is', one: 'loaf', dodge: 'cake', fake: 'rock', fakes: 'rocks' },
  geese: { word: 'goose', a: 'a goose', some: 'geese', the: 'the geese', many: 'geese', name: 'Geese', be: 'are', one: 'goose', dodge: 'swan', fake: 'duck', fakes: 'ducks' },
  hats: { word: 'hat', a: 'a hat', some: 'hats', the: 'the hats', many: 'hats', name: 'Hats', be: 'are', one: 'hat', dodge: 'bowl', fake: 'bucket', fakes: 'buckets' },
  children: { word: 'child', a: 'a child', some: 'children', the: 'the children', many: 'children', name: 'Children', be: 'are', one: 'child', dodge: 'short adult', fake: 'grown man', fakes: 'grown men' },
  mud: { word: 'mud', a: 'a handful of mud', some: 'mud', the: 'the mud', many: 'handfuls of mud', name: 'Mud', be: 'is', one: 'lump of mud', dodge: 'soup', fake: 'bowl of gravy', fakes: 'bowls of gravy' },
  king: { word: 'King', a: 'the King', some: 'the King', the: 'the King', many: 'Kings', name: 'The King', be: 'is', one: 'king', dodge: 'some man', fake: 'cousin', fakes: 'cousins' },
};
export const ROLES = {
  money: { word: 'money', valued: true },
  food: { word: 'food' },
  guards: { word: 'guards', single: 'a guard', valued: true },
  holy: { word: 'holy', valued: true },
  illegal: { word: 'illegal' },
};
const THEM = { bread: 'bread', geese: 'geese', hats: 'hats', children: 'the children', mud: 'mud', king: 'you' };
// What a law does, in plain words, shown before you pass it.
export function explain(thing, role) {
  const t = THEM[thing], K = thing === 'king', has = thing === 'hats' ? 'wears a hat' : `has ${t}`;
  return {
    money: K ? ['People will come to carry you off in a sack.', 'You are worth a lot.'] : [`People will collect ${t}. Three makes you rich.`, 'Poor people will steal from rich people.'],
    food: K ? ['Hungry people will come to your gate with forks.', 'Please think about this one.'] : thing === 'bread' ? ['The baker bakes twice as much.', 'Fewer people go hungry.'] : [`Hungry people will ${thing === 'children' ? 'chase' : 'eat'} ${t}.`, { hats: 'Including the one on your head.', geese: 'The geese will fight back.', mud: 'There is plenty of it.', children: 'The children are faster.' }[thing]],
    guards: K ? ['You will run around arresting people yourself.', 'You are not fit enough for this.'] : [thing === 'geese' || thing === 'children' ? `${THINGS[thing].name} will chase and arrest people.` : `Anyone who ${has} becomes a guard.`, 'Guards arrest whoever breaks a law.'],
    holy: K ? ['People will kneel when they pass your castle.', 'Finally.'] : [`People will kneel whenever they see ${t}.`, 'It makes them calm, but nothing gets done.'],
    illegal: K ? ['Your own guards may come for you.', 'This is a terrible idea.'] : [thing === 'children' || thing === 'geese' ? `Guards will chase ${t}.` : `Guards will arrest anyone who ${has}.`, 'Jail makes people angry.'],
  }[role];
}
// The one law your advisor will not write down.
export const refused = (thing, role) => thing === 'children' && role === 'food';
export const lawText = (l) => {
  const t = THINGS[l.thing], r = ROLES[l.role];
  return `${t.name} ${t.be} ${t.be === 'is' && r.single ? r.single : r.word}`;
};

export const PLACES = {
  church: { x: 118, y: 306 }, bakery: { x: 392, y: 306 }, house: { x: 574, y: 306 }, gate: { x: 888, y: 318 },
  jail: { x: 1010, y: 352 }, pond: { x: 128, y: 446 }, field: { x: 610, y: 452 }, behind: { x: 236, y: 304 },
};

const CAST = [
  { name: 'Bertram', job: 'baker', look: 'man', colour: 'wht', hat: 'cap' },
  { name: 'Osric', job: 'guard', look: 'man', colour: 'stl', hat: 'helm' },
  { name: 'Hilda', fem: true, job: 'guard', look: 'man', colour: 'stl', hat: 'helm' },
  { name: 'Wat', job: 'farmer', look: 'man', colour: 'grn', hat: 'straw' },
  { name: 'Brother Odo', job: 'monk', look: 'robe', colour: 'brn', hat: null, trait: 'pious' },
  { name: 'Agnes', fem: true, job: 'weaver', look: 'lady', colour: 'blu', hat: null },
  { name: 'Maud', fem: true, job: 'innkeeper', look: 'lady', colour: 'pnk', hat: null },
  { name: 'Godfrey', job: 'merchant', look: 'man', colour: 'gld', hat: 'floppy' },
  { name: 'Little Tom', job: 'child', look: 'man', colour: 'red', child: true, hat: null },
  { name: 'Little Joan', fem: true, job: 'child', look: 'lady', colour: 'grn', child: true, hat: null },
];
const TRAITS = ['greedy', 'crafty', 'thief', 'jealous', 'pious', 'greedy', 'crafty'];

export const DREAMS = [
  { id: 'god', text: 'to be worshipped as a god', done: (S) => S.has('king', 'holy') },
  { id: 'nap', text: 'to retire in peace and quiet', done: (S) => S.crowd().length === 0 && S.people.filter((p) => p.anger > 0.5).length <= 1 },
  { id: 'fame', text: 'to be talked about for centuries', done: (S) => S.stories.size >= 65 },
  { id: 'goose', text: 'to see a goose rise to greatness', done: (S) => S.laws.filter((l) => l.thing === 'geese' && l.role !== 'food' && l.role !== 'illegal').length >= 2 },
];

// Each year's problem. check() is asked at the end of the year; now() is the running count shown on screen.
export const GOALS = [
  { id: 'first', title: 'Your first day', text: 'Pick a thing, pick what it becomes, and see what people do with it.', goal: 'Pass your first law', helps: [], now: () => 'Done', check: () => true },
  { id: 'famine', title: 'The harvest failed', text: 'There is hardly any bread. Turn something else into food.', goal: 'No more than 3 hungry people', helps: ['food'], now: (S) => `${S.hungry()} hungry`, check: (S) => S.hungry() <= 3 },
  { id: 'queen', title: 'The Queen is visiting', text: 'She expects a rich town. Turn something people can easily get into money.', goal: 'Get 4 people rich', helps: ['money'], now: (S) => `${S.rich()} of 4 rich`, check: (S) => S.rich() >= 4 },
  { id: 'thief', title: 'Crime is up', text: 'The thieves are giving each other awards. Get some arrests. Making something illegal helps.', goal: 'Arrest 3 people', helps: ['illegal', 'guards'], now: (S) => `${S.y.arrests} of 3 arrested`, check: (S) => S.y.arrests >= 3 },
  { id: 'bishop', title: 'The bishop is coming', text: 'He expects a religious town. Ours mostly has geese. Make something holy, so people kneel to it.', goal: 'See people kneel 12 times', helps: ['holy'], now: (S) => `${S.y.kneels} of 12 kneels`, check: (S) => S.y.kneels >= 12 },
  { id: 'spy', title: 'A spy is watching', text: 'She is counting our guards. We have two. Turn something into guards.', goal: 'Have 6 guards', helps: ['guards'], now: (S) => `${S.guards().length} of 6 guards`, check: (S) => S.guards().length >= 6 },
  { id: 'jail', title: 'The jail is being inspected', text: 'It must be empty at the end of the year. Try not to give people new ways to be criminals.', goal: 'Nobody in jail at the end', helps: ['holy', 'food'], now: (S) => `${S.jailed().length} in jail`, check: (S) => S.jailed().length === 0 },
  { id: 'geese', title: 'The geese have organised', text: 'They held a meeting. People keep hold of geese worth money, and guards jail illegal ones.', goal: 'Have 3 geese owned or jailed', helps: ['money', 'illegal'], thing: 'geese', now: (S) => `${S.tamed()} of 3 geese`, check: (S) => S.tamed() >= 3 },
  { id: 'nap', title: 'The King is tired', text: 'You would like one quiet year. Keep everybody happy. Cake works.', goal: 'Nobody shouting at your gate at the end', helps: ['food', 'holy'], now: (S) => `${S.crowd().length} at the gate`, check: (S) => S.crowd().length === 0 },
  { id: 'bored', title: 'The town is bored', text: 'Give them something to talk about. Two laws about the same thing always cause trouble.', goal: 'Cause 4 new stories', helps: [], now: (S) => `${S.y.stories} of 4 stories`, check: (S) => S.y.stories >= 4 },
];

export function mulberry(a) {
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const dist = (a, b) => Math.hypot(a.x - b.x, (a.y - b.y) * 1.6);
const He = (p) => (p.fem ? 'She' : 'He');
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export class Sim {
  constructor(seed = 1) {
    this.rng = mulberry(seed); this.t = 0; this.year = 0; this.yearT = 0; this.nextId = 1;
    this.laws = []; this.cancelled = []; this.rulings = {}; this.dispute = null; this.disputesThisYear = 0;
    this.stories = new Map(); this.log = []; this.events = []; this.over = null; this.treasury = 0; this.goalsMet = 0; this.stormT = 0; this.kingT = 0;
    this.y = { arrests: 0, kneels: 0, stories: 0 };
    this.dream = this.pick(DREAMS);
    this.goals = [GOALS[0], ...this.shuffle(GOALS.slice(1))]; // every reign meets the problems in its own order
    const traits = this.shuffle(TRAITS.slice());
    this.people = CAST.map((c, i) => ({
      id: this.nextId++, kind: 'person', ...c, x: 200 + i * 78, y: 330 + this.rng() * 120,
      trait: c.trait || (c.child ? 'child' : traits.pop()), hunger: this.rng() * 0.35, anger: 0.05, coins: c.child ? 0 : Math.floor(this.rng() * 3),
      hats: c.hat ? [{ type: 'hats', look: c.hat }] : [], bag: [], plan: null, cool: {}, face: 1, kneel: 0, starving: 0, muddy: 0,
    }));
    this.king = { id: this.nextId++, kind: 'king', type: 'king', name: 'the King', x: 888, y: 84, home: true, face: -1, plan: null, cool: {} };
    this.geese = []; for (let i = 0; i < 5; i++) this.addGoose();
    this.items = []; for (let i = 0; i < 4; i++) this.bake();
    this.mud = [{ x: 300, y: 372 }, { x: 520, y: 420 }, { x: 716, y: 350 }, { x: 446, y: 352 }].map((m) => ({ id: this.nextId++, kind: 'mud', type: 'mud', ...m }));
    this.bakeT = 0; this.thinkT = 0;
  }
  pick(a) { return a[Math.floor(this.rng() * a.length)]; }
  shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(this.rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  addGoose(extra = {}) { const g = { id: this.nextId++, kind: 'goose', type: 'geese', x: 70 + this.rng() * 130, y: 436 + this.rng() * 26, face: 1, owner: null, plan: null, cool: {}, ...extra }; this.geese.push(g); return g; }
  bake() {
    const it = { id: this.nextId++, kind: 'bread', type: 'bread', x: 350 + this.rng() * 84, y: 296 + this.rng() * 20 };
    if (this.cakes) it.dodge = true;
    this.items.push(it);
  }

  // ---- what the law says
  has(thing, role) { return this.laws.some((l) => l.thing === thing && l.role === role); }
  any(role) { return this.laws.some((l) => l.role === role); }
  // Does this object count as the thing it is (or claims to be)? Your rulings decide the odd cases.
  counts(e) { return e.fake ? this.rulings[`${e.type}:fake`] === true : e.dodge ? this.rulings[`${e.type}:dodge`] === true : true; }
  is(e, role) { return !!e && e.type && this.counts(e) && this.has(e.type, role); }
  // Everything a person has about them: hats, what they carry, and themselves.
  worn(p) {
    const out = [...p.hats, ...p.bag];
    if (p.child) out.push({ type: 'children', self: true, dodge: p.dodge });
    if (p.claims) out.push({ type: p.claims, fake: true, self: true });
    if (p.muddy > 0) out.push({ type: 'mud', self: true, dodge: this.soup });
    return out;
  }
  wears(p, role) { return this.worn(p).find((e) => this.is(e, role)); }
  isGuard(p) { return p.kind === 'goose' ? this.is(p, 'guards') : p.kind === 'king' ? this.has('king', 'guards') : p.job === 'guard' || !!this.wears(p, 'guards'); }
  offence(p) {
    if (p.jail || p.free > this.t) return null;
    if (p.kind === 'goose') return this.is(p, 'illegal') ? { e: p, why: 'geese' } : null;
    const e = this.wears(p, 'illegal'); if (e) return { e, why: e.type };
    return p.wanted ? { why: p.wanted } : null;
  }
  wealth(p) {
    if (!this.any('money')) return p.coins;
    return this.worn(p).filter((e) => !e.self && this.is(e, 'money')).length + this.geese.filter((g) => g.owner === p.id && this.is(g, 'money')).length
      + this.people.filter((c) => c.owner === p.id && this.has('children', 'money')).length + (this.is({ type: 'mud' }, 'money') && p.muddy > 0 ? 1 : 0) + (p.stomach || 0)
      + (p.claims && this.is({ type: p.claims, fake: true }, 'money') ? 3 : 0);
  }
  adults() { return this.people.filter((p) => !p.child); }
  hungry() { return this.people.filter((p) => p.hunger > 0.7).length; }
  rich() { return this.people.filter((p) => this.wealth(p) >= 3).length; }
  jailed() { return [...this.people, ...this.geese].filter((p) => p.jail); }
  guards() { return [...this.people, ...this.geese, ...(this.has('king', 'guards') ? [this.king] : [])].filter((p) => this.isGuard(p) && !p.jail); }
  tamed() { return this.geese.filter((g) => !g.fake && (g.owner || g.jail)).length; }
  crowd() { return this.people.filter((p) => p.protest && !p.jail); }
  goal() { return this.goals[this.year % this.goals.length]; }

  law(thing, role) { return this.laws.find((l) => l.thing === thing && l.role === role); }
  latest(role) { return this.laws.slice().reverse().find((l) => l.role === role); }
  // Every consequence remembers the laws behind it, so the screen can always say "because".
  blame(...ls) { this.cause = ls.filter(Boolean); return this.cause; }

  // ---- telling the player
  say(p, text, force) { if (!p || (!force && p.sayT > this.t - 3.5)) return; p.words = text; p.sayT = this.t; }
  // A story is something the town has never done before in this reign. big = two laws collided.
  story(key, text, { big = false, at = null, by = this.cause || [], who = null } = {}) {
    if (this.stories.has(key)) return false;
    const s = { key, text, big, by: [...new Set(by.filter(Boolean))].map((l) => ({ thing: l.thing, role: l.role })), who: who || (at?.id ? [at.id] : []), year: this.year, x: at?.x, y: at?.y };
    this.stories.set(key, s); this.log.push(s); this.y.stories++; this.events.push({ type: 'story', story: s }); return true;
  }
  upset(p, n, why = 'is upset about it') {
    p.anger = clamp(p.anger + (n > 0 ? n * ANGER * (1 + this.year * 0.05) : n), 0, 1); if (Math.abs(n) < 0.05) return;
    this.events.push({ type: 'mood', id: p.id, up: n > 0 }); if (n > 0) p.reasons = [{ why, by: (this.cause || []).map(lawText) }, ...(p.reasons || [])].slice(0, 3);
  }
  everyone(n, why) { this.cause = []; for (const p of this.people) this.upset(p, n, why); }
  // Your one direct power: cake, thrown from the balcony.
  throwCake(p) {
    if (this.cake <= 0 || p.jail) return false; this.cake--; this.cause = [];
    this.upset(p, -0.5); p.hunger = 0; p.protest = false; p.reasons = []; p.plan = null; p.busy = this.t + 1.2; this.say(p, this.pick(['Cake!', 'Mmf', 'Long live the King', 'Is this lemon?']), true);
    for (const q of this.people) if (q !== p && dist(p, q) < 60) { this.upset(q, -0.12); q.hunger *= 0.6; }
    return true;
  }

  // ---- the player's moves
  deal() {
    // There is always a card that can solve this year's problem.
    const g = this.goal(), first = (a, k) => { if (k) { a.splice(a.indexOf(k), 1); a.unshift(k); } return a; };
    const things = first(this.shuffle(Object.keys(THINGS)), g.thing), roles = first(this.shuffle(Object.keys(ROLES)), g.helps.length ? this.pick(g.helps) : null);
    if (this.year === 0) { first(things, 'geese'); things.splice(things.indexOf('king'), 1); things.push('king'); }
    for (let k = 0; k < 40; k++) {
      const h = { things: things.slice(0, 3), roles: roles.slice(0, 3) };
      if (h.things.some((t) => !this.has(t, h.roles[0]) && !refused(t, h.roles[0]))) { this.shuffle(h.things); this.shuffle(h.roles); return h; }
      this.shuffle(things); this.shuffle(roles);
    }
    return { things: Object.keys(THINGS), roles: Object.keys(ROLES) };
  }
  pass(thing, role) {
    if (this.has(thing, role) || refused(thing, role)) return false;
    this.laws.push({ thing, role, year: this.year, t: this.t }); this.wake(); this.demo(thing, role); return true;
  }
  // Right after a law passes, somebody close by acts on it, so you see what it does before anything else happens.
  demo(thing, role) {
    this.blame(this.law(thing, role)); this.nextStage = this.t + 9;
    const free = this.shuffle(this.people.filter((p) => !p.jail && !p.child && !p.protest)), p = free.find((q) => q.job !== 'guard') || free[0]; if (!p) return;
    p.kneel = 0; p.busy = 0; p.cool.pray = 0;
    if (role === 'money') p.plan = thing === 'king' ? { k: 'kidnap', to: PLACES.gate } : ((p.bag = p.bag.slice(0, 2)), this.findMoney(p, thing));
    if (role === 'food' && thing !== 'bread') { p.hunger = Math.max(p.hunger, 0.8); p.plan = thing === 'king' ? { k: 'eatking', to: PLACES.gate } : this.findFood(p, thing); }
    if (role === 'holy') { const t = thing === 'king' ? { ...PLACES.gate } : this.nearest(p, { bread: this.items, geese: this.geese, hats: this.people.filter((q) => q !== p && q.hats.length), children: this.people.filter((q) => q.child), mud: this.mud }[thing]); if (t) p.plan = { k: 'visit', target: t.id ? t : undefined, to: t }; }
    if (role === 'illegal') { if ((thing === 'bread' || thing === 'hats') && !this.wears(p, 'illegal')) this.give(p, thing); if (thing === 'mud') p.muddy = 14; p.free = 0;
      // The nearest guard is already on the way.
      const t = thing === 'children' ? this.people.find((q) => q.child && !q.jail) : thing === 'geese' ? null : p, cop = t && this.nearest(t, this.people.filter((q) => q.job === 'guard' && !q.jail && q !== t)); if (cop) { t.free = 0; t.plan = null; t.busy = this.t + 5; cop.busy = 0; cop.kneel = 0; cop.free = this.t + 12; cop.prey = t; this.say(t, thing === 'children' ? 'What did I do?' : 'This old thing?', true); this.say(cop, `Is that ${this.word(thing).one}?`, true); } }
    if (role === 'guards') {
      if ((thing === 'bread' || thing === 'mud' || thing === 'hats') && !this.isGuard(p)) this.deputise(p, thing); const n = this.guards().length;
      this.story(`guards:${thing}`, { king: 'You have come down from the castle to arrest people yourself. You are already out of breath.', geese: `The geese are guards now, so the town has ${n}. They were already acting like it.`, children: `The children are guards now, so the town has ${n}. Bedtime has been cancelled.` }[thing] || `Everyone who has ${thing === 'hats' ? 'a hat' : thing} is a guard now. ${p.name} did not ask for this.`, { at: thing === 'geese' ? this.geese[0] : thing === 'children' ? this.people.find((q) => q.child) : thing === 'king' ? { ...PLACES.gate, id: this.king.id } : p });
    }
  }
  cancel(i) {
    const [l] = this.laws.splice(i, 1); if (!l) return;
    this.cancelled.push(l); this.everyone(0.12, 'does not respect a King who changes his mind'); this.wake();
    if (l.role === 'illegal') { if (l.thing === 'bread') this.cakes = false; if (l.thing === 'mud') this.soup = false; }
    for (const g of this.geese) if (g.owner && !this.is(g, 'money')) g.owner = null;
    for (const p of this.people) if (p.owner && !this.has('children', 'money')) p.owner = null;
  }
  wake() { for (const p of [...this.people, ...this.geese]) if (!p.jail) p.plan = null; }
  startYear() { this.yearT = 0; this.cake = CAKES; this.disputesThisYear = 0; this.y = { arrests: 0, kneels: 0, stories: 0 }; }
  endYear() {
    const g = this.goal(), ok = g.check(this);
    if (ok) { this.goalsMet++; this.everyone(-0.16); } else this.everyone(0.2, `thinks you failed (${g.title.toLowerCase()})`);
    const res = { ok, goal: g, now: g.now(this) };
    this.year++;
    if (this.year >= YEARS && !this.over) this.finish();
    return res;
  }

  // ---- disputes: loopholes and arguments brought to the balcony
  raise(d) { if (this.dispute || this.disputesThisYear >= 2 || (this.year === 0 && d.key !== 'king:dodge') || this.rulings[d.key] !== undefined) return false; d.by = this.cause || []; this.dispute = d; this.disputesThisYear++; this.events.push({ type: 'dispute' }); return true; }
  rule(yes) {
    const d = this.dispute; if (!d) return; this.dispute = null; this.rulings[d.key] = yes; const p = d.who; this.cause = d.by || [];
    const [thing, kind] = d.key.split(':');
    if (kind === 'dodge') {
      if (yes && thing === 'king') this.story('rule:king:y', 'You confirmed that you are the King. The guards looked at each other, and then at you.', { big: true, at: { ...PLACES.gate, id: this.king.id } });
      else if (yes) { if (p) { p.wanted = thing; p.wantedBy = this.cause; this.upset(p, 0.15, 'lost an argument with you'); } this.story(`rule:${d.key}:y`, `You ruled that a ${THINGS[thing].dodge} is still a ${THINGS[thing].one}. ${p ? p.name : 'Someone'} started running.`, { at: p }); }
      else {
        // The loophole is legal, so the whole town uses it.
        if (thing === 'bread') { this.cakes = true; for (const i of this.items) if (i.type === 'bread') i.dodge = true; }
        if (thing === 'mud') this.soup = true;
        for (const q of this.people) { for (const e of [...q.hats, ...q.bag]) if (e.type === thing && !e.fake) e.dodge = true; if (thing === 'children' && q.child) q.dodge = true; }
        if (thing === 'geese') for (const g of this.geese) if (!g.fake) g.dodge = true;
        if (thing === 'king') this.king.dodge = true;
        for (const q of this.people) this.upset(q, thing === 'king' ? 0.1 : -0.06, 'does not know who is in charge');
        this.story(`rule:${d.key}:n`, thing === 'king' ? 'You ruled that the man on the balcony is not the King. Nobody knows who said that.' : (thing === 'bread' || thing === 'mud') ? `There is no ${thing} in town any more. There is, however, a lot of ${THINGS[thing].dodge}.` : `There are no more ${thing} in town. There are, however, a lot of ${THINGS[thing].dodge}s.`, { at: p });
      }
    } else if (kind === 'fake') {
      if (yes) this.story(`rule:${d.key}:y`, `A ${THINGS[thing].fake} is now legally a ${THINGS[thing].one}. Everyone went home to look for ${THINGS[thing].fakes}.`, { at: p });
      else { if (p) { this.upset(p, 0.3, 'lost an argument with you'); this.dropFakes(p, thing); this.say(p, 'I was so close', true); } this.story(`rule:${d.key}:n`, `${p.name} was told that a ${THINGS[thing].fake} is not a ${THINGS[thing].one}. He is telling everyone you are wrong.`.replace('He is', p.fem ? 'She is' : 'He is'), { at: p }); }
    } else if (d.apply) d.apply(yes);
    this.wake();
  }
  dropFakes(p, thing) {
    p.hats = p.hats.filter((e) => !(e.fake && e.type === thing)); p.bag = p.bag.filter((e) => !(e.fake && e.type === thing));
    if (p.claims === thing) p.claims = null;
    this.geese = this.geese.filter((g) => !(g.fake && g.owner === p.id && g.type === thing));
  }
  addFake(p, thing) {
    if (thing === 'geese') this.addGoose({ fake: true, owner: p.id, x: p.x - 30, y: p.y + 4 });
    else if (thing === 'hats') { if (p.hats.length < 7) p.hats.push({ type: 'hats', look: 'bucket', fake: true }); }
    else if (thing === 'children' || thing === 'king') p.claims = thing;
    else if (p.bag.length < 6) p.bag.push({ type: thing, fake: true });
  }
  scheme() { // someone looks for a way round, or into, one of the laws
    if (this.dispute || this.yearT > YEAR_SECONDS - 6) return;
    const free = this.people.filter((p) => !p.jail && !p.protest && !p.child);
    for (const l of this.shuffle(this.laws.slice())) {
      if (this.t - l.t < 7) continue;
      const T = THINGS[l.thing]; this.blame(l);
      if (l.role === 'illegal' && this.rulings[`${l.thing}:dodge`] === undefined) {
        if (l.thing === 'king') { this.raise({ key: 'king:dodge', who: free[0], ask: 'The guards want to know: is the man on the balcony really the King?', yes: 'Yes, obviously', no: 'No, he left' }); return; }
        const p = l.thing === 'children' ? this.people.find((q) => q.child && !q.jail) : free.find((q) => q.trait === 'crafty') || this.pick(free);
        if (!p) continue;
        if (l.thing === 'hats' && !p.hats.length) p.hats.push({ type: 'hats', look: 'straw' });
        if (l.thing === 'bread' && !p.bag.some((e) => e.type === 'bread')) p.bag.push({ type: 'bread' });
        if (l.thing === 'mud') p.muddy = 12;
        for (const e of this.worn(p)) if (e.type === l.thing) e.dodge = true;
        if (l.thing === 'children') p.dodge = true;
        let g = null; if (l.thing === 'geese') { g = this.geese.find((q) => !q.fake && !q.jail); if (g) { g.dodge = true; g.owner = p.id; } }
        this.say(p, `It's a ${T.dodge}`, true);
        this.raise({ key: `${l.thing}:dodge`, who: p, ask: l.thing === 'children' ? `${p.name} says he is not a child. He is a short adult. Is he a child?`.replace(/\bhe\b/g, p.fem ? 'she' : 'he').replace('He is', p.fem ? 'She is' : 'He is') : `${p.name} says that is not a ${T.one}. It is a ${T.dodge}. Is it a ${T.one}?`, yes: `It is a ${T.one}`, no: `It is a ${T.dodge}` });
        return;
      }
      if (ROLES[l.role].valued && this.rulings[`${l.thing}:fake`] === undefined && this.rng() < 0.7) {
        const p = free.find((q) => q.trait === 'crafty' && !q.claims) || free.find((q) => q.trait === 'jealous') || this.pick(free); if (!p) continue;
        this.addFake(p, l.thing);
        const what = l.role === 'money' ? 'rich' : l.role === 'holy' ? 'holy' : 'a guard';
        const ask = l.thing === 'king' ? `${p.name} is wearing a crown and says the King is a family business. Is ${p.name} also the King?`
          : l.thing === 'children' ? `${p.name} is walking on his knees and says he is a child, and so he is ${what}. Is he a child?`.replace(/\bhis\b/g, p.fem ? 'her' : 'his').replace(/\bhe\b/g, p.fem ? 'she' : 'he')
            : `${p.name} has a ${T.fake} and says it is a ${T.one}, so ${p.fem ? 'she' : 'he'} is ${what}. Is it a ${T.one}?`;
        this.raise({ key: `${l.thing}:fake`, who: p, ask, yes: l.thing === 'king' ? 'Fair enough' : `Yes, that is a ${T.one}`, no: l.thing === 'king' ? 'There is one King' : 'Absolutely not' });
        return;
      }
    }
  }

  // ---- the director: takes two laws and stages what they do to each other (clashes.js)
  give(p, thing) {
    if (thing === 'bread' || thing === 'mud') { if (p.bag.length < 6) p.bag.push({ type: thing, dodge: (thing === 'bread' && this.cakes) || undefined }); }
    else if (thing === 'hats') { if (p.hats.length < 7) p.hats.push({ type: 'hats', look: this.pick(['straw', 'cap', 'floppy', 'helm']) }); }
    else if (thing === 'geese') { const g = this.geese.find((q) => !q.fake && !q.jail && q.owner !== p.id); if (g && this.has('geese', 'money')) g.owner = p.id; }
    else if (thing === 'children') { const c = this.people.find((q) => q.child && !q.jail && q !== p); if (c && this.has('children', 'money')) c.owner = p.id; }
  }
  deputise(p, thing) { if (thing === 'mud') p.muddy = 9; else if (thing === 'hats' || thing === 'bread') this.give(p, thing); }
  pay(from, to) {
    const g = this.geese.find((q) => q.owner === from.id && this.is(q, 'money')); if (g) { g.owner = to.id; return; }
    const e = this.worn(from).find((q) => !q.self && this.is(q, 'money'));
    if (e) { from.bag = from.bag.filter((q) => q !== e); from.hats = from.hats.filter((q) => q !== e); (e.type === 'hats' ? to.hats : to.bag).push(e); } else { const l = this.laws.find((q) => q.role === 'money'); if (l) this.give(to, l.thing); }
  }
  monk() { return this.people.find((p) => p.job === 'monk' && !p.jail); }
  word(id) { const T = THINGS[id], up = (x) => x[0].toUpperCase() + x.slice(1); return { id, is: T.be, one: T.a, One: up(T.a), some: T.some, Some: up(T.some), the: T.the, word: T.word, many: T.many }; }
  stage() {
    // The newest law first, so what you just did is what goes wrong.
    const laws = this.laws.slice().reverse(), newest = laws[0].year === this.year ? 1 : laws.length, free = this.shuffle(this.people.filter((p) => !p.jail && !p.child && !p.protest && !(p.busy > this.t)));
    if (free.length < 2) return false;
    for (let i = 0; i < newest; i++) for (const m of this.shuffle(laws.slice(i + 1))) {
      let a = laws[i], b = m; if (this.t - a.t < 6) continue; if (a.role > b.role) [a, b] = [b, a];
      const key = `clash:${[lawText(a), lawText(b)].sort().join(' + ')}`; if (this.stories.has(key)) continue;
      const pair = `${a.role}+${b.role}`, set = a.role === b.role ? RIVALS[a.role] : a.thing === b.thing ? [DOUBLE[pair]] : CROSS[pair];
      this.told = this.told || {}; const n = this.told[pair] === undefined ? Math.floor(this.rng() * set.length) : this.told[pair] + 1; this.told[pair] = n;
      // Two people who are already close together, so it reads as one scene.
      let p = free[0], q = free[1], best = 1e9; for (const x of free.slice(0, 4)) for (const y of free) if (x !== y) { const d = dist(x, y); if (d < best && d > 24) { best = d; p = x; q = y; } }
      if (pair.includes('guards') && p.job === 'guard') { if (q.job !== 'guard') [p, q] = [q, p]; else p = free.find((x) => x.job !== 'guard' && x !== q) || p; }
      this.blame(laws[i], m); const c = set[n % set.length](this, { p, q, A: this.word(a.thing), B: this.word(b.thing) });
      p.plan = q.plan = null; if (!(p.kneel > 2)) p.kneel = 0; if (!(q.kneel > 2)) q.kneel = 0; p.busy = q.busy = this.t + 2.6; p.face = Math.sign(q.x - p.x) || 1; q.face = -p.face; p.prey = q.prey = null;
      this.say(p, c[1], true); this.say(q, c[2], true); q.sayT = this.t + 0.01;
      return this.story(key, c[0], { big: true, at: { x: (p.x + q.x) / 2, y: p.y }, who: [p.id, q.id] });
    }
    return false;
  }
  // The newest law, one step further.
  beat() {
    const l = this.laws[this.laws.length - 1]; if (!l) return false; const set = BEATS[l.role], key = `beat:${l.role}`; this.told = this.told || {};
    const free = this.shuffle(this.people.filter((p) => !p.jail && !p.child && !p.protest && !(p.busy > this.t))); if (free.length < 2) return false;
    const n = this.told[key] === undefined ? Math.floor(this.rng() * 3) : this.told[key] + 1; this.told[key] = n; let [p, q] = free;
    for (const y of free) if (y !== p && dist(p, y) < dist(p, q)) q = y;
    if (l.role === 'guards' && p.job === 'guard' && q.job !== 'guard') [p, q] = [q, p];
    this.blame(l); const c = set[n % 3](this, { p, q, A: this.word(l.thing) });
    p.plan = q.plan = null; p.busy = this.t + 2.6; if (!q.wanted) q.busy = p.busy; p.face = Math.sign(q.x - p.x) || 1; q.face = -p.face; this.say(p, c[1], true); this.say(q, c[2], true); q.sayT = this.t + 0.01;
    return this.story(`beat:${lawText(l)}:${n}`, c[0], { at: { x: (p.x + q.x) / 2, y: p.y }, who: [p.id, q.id] });
  }

  // ---- the clock
  step(dt) {
    if (this.over) return;
    this.t += dt; this.yearT += dt;
    this.bakeT += dt * (this.goal().id === 'famine' ? 0.25 : 1) * (this.has('bread', 'food') ? 2.2 : 1);
    if (this.bakeT > 1.5) { this.bakeT = 0; if (this.has('bread', 'food')) this.story('bread:food', 'Bread is now officially food. Bertram cried, and doubled production.', { at: this.people.find((p) => p.job === 'baker'), by: [this.law('bread', 'food')] }); const b = this.people.find((p) => p.job === 'baker'); if (b && !b.jail && !b.protest && this.items.filter((i) => i.kind === 'bread').length < 9) this.bake(); }
    this.thinkT += dt; if (this.thinkT > 1) { this.thinkT = 0; this.second(); }
    for (const p of this.people) this.person(p, dt);
    for (const g of this.geese) this.goose(g, dt);
    this.kingStep(dt);
    // The crowd: half the town at the gate for six seconds and it is over.
    this.stormT = this.crowd().length >= Math.ceil(this.people.length / 2) ? this.stormT + dt : Math.max(0, this.stormT - dt);
    if (this.stormT > 6) this.finish('storm');
    if (this.adults().length <= 3) this.finish('empty');
  }
  second() {
    if (this.geese.filter((g) => !g.fake).length < 5 && this.rng() < 0.12) this.addGoose();
    if (this.rng() < 0.2 && this.yearT > 8) this.scheme();
    if (!this.dispute && this.laws.length && this.yearT > 7 && this.yearT < YEAR_SECONDS - 4 && this.t > (this.nextStage || 0)) { this.beats = (this.beats || 0) + 1; if ((this.beats % 2 && this.laws.length > 1 && this.stage()) || this.beat() || this.stage()) this.nextStage = this.t + 7.5; }
    // Once a fake is legal, everybody finds one.
    for (const l of this.laws) if (ROLES[l.role].valued && this.rulings[`${l.thing}:fake`] === true && this.rng() < 0.16) {
      const p = this.pick(this.adults().filter((q) => !q.jail)); if (!p || ((l.thing === 'king' || l.thing === 'children') && p.claims)) continue;
      if (l.thing === 'geese' && this.geese.length > 14) continue;
      this.blame(l); this.addFake(p, l.thing); this.say(p, `Look, a ${THINGS[l.thing].one}`);
      if (l.role === 'money' && this.rich() >= 5) this.story(`inflation:${l.thing}`, `Everybody is rich in ${THINGS[l.thing].fakes} now, so nobody is. Bertram charges forty for a bun.`);
      if (l.thing === 'king' && this.people.filter((q) => q.claims === 'king').length >= 3) this.story('kings', 'There are now more kings than bakers. They have started a club.', { big: true });
    }
    this.blame(this.latest('money'));
    for (const p of this.people) {
      const w = this.wealth(p);
      if (this.any('money') && w >= 6) this.story('tycoon', `${p.name} is the richest person in town and has begun speaking slowly to everyone else.`, { at: p });
      if (p.trait === 'jealous' && this.people.some((q) => q !== p && this.wealth(q) >= w + 4)) this.upset(p, 0.012);
    }
  }
  kingStep(dt) {
    this.blame(this.law('king', 'illegal'));
    const k = this.king; k.home = true;
    if (this.has('king', 'illegal') && this.counts(k) && this.rulings['king:dodge'] === true) {
      const n = this.guards().filter((g) => g !== k && dist(g, PLACES.gate) < 90).length;
      this.kingT += n >= 2 ? dt : 0; if (n) this.story('king:hunt', 'The guards have come to arrest the King. They are very sorry about it.', { big: true, at: PLACES.gate });
      if (this.kingT > 14) return this.finish('arrested');
    }
    if (this.has('king', 'guards') && this.counts(k)) {
      if (k.y < 200) { k.x = PLACES.gate.x; k.y = PLACES.gate.y; }
      k.home = false; this.chase(k, dt, 74);
    } else { k.x = 888; k.y = 84; }
  }

  // ---- moving about
  go(p, to, speed, dt) {
    const dx = to.x - p.x, dy = to.y - p.y, d = Math.hypot(dx, dy); p.moving = d > 3;
    if (d <= 3) return true;
    const s = Math.min(d, speed * dt); p.x += (dx / d) * s; p.y += (dy / d) * s; if (Math.abs(dx) > 2) p.face = Math.sign(dx);
    return d - s <= 6;
  }
  roam(p, dt, speed) {
    if (!p.spot || p.wait > 0) { p.wait = (p.wait || 0) - dt; p.moving = false; if (!p.spot || p.wait <= 0) { p.spot = { x: clamp(p.x + (this.rng() - 0.5) * 420, 40, 960), y: clamp(320 + this.rng() * 145, 312, 466) }; p.wait = 0; } return; }
    if (this.go(p, p.spot, speed, dt)) { p.spot = null; p.wait = 0.6 + this.rng() * 1.8; }
  }
  // Guards (people, geese, or the King himself) going after the nearest offender.
  chase(g, dt, speed) {
    if (g.kneel > 0) return true;
    let q = g.prey && this.offence(g.prey) && !g.prey.safe ? g.prey : null;
    if (!q) {
      const all = [...this.people, ...this.geese].filter((o) => !o.safe && !(o.caughtBy > this.t) && this.offence(o) && (o !== g || this.rulings['self:arrest'] !== false));
      q = all.sort((a, b) => dist(g, a) - dist(g, b))[0] || null; g.prey = q; g.chaseT = 0;
    }
    if (!q) return false;
    g.chaseT = (g.chaseT || 0) + dt; if (g.chaseT > 16) { q.caughtBy = this.t + 8; g.prey = null; return false; }
    if (this.go(g, q, speed, dt) || dist(g, q) < 16) this.arrest(g, q);
    return true;
  }
  arrest(g, q) {
    const o = this.offence(q); g.prey = null; if (!o) return;
    const why = o.why, crime = THINGS[why] ? [this.law(why, 'illegal')] : q.wantedBy || [], cop = (t) => this.blame(this.law(t, 'guards'), ...crime); this.blame(...crime);
    const both = (a, b) => this.has(why, a) && this.has(why, b);
    // Money meets guards: a bribe.
    if (q.kind === 'person' && g.kind === 'person' && g !== q && this.any('money') && this.rulings['bribe:law'] !== true) {
      const cash = this.worn(q).find((e) => !e.self && this.is(e, 'money'));
      if (cash) {
        q.hats = q.hats.filter((e) => e !== cash); q.bag = q.bag.filter((e) => e !== cash); if (cash.type === 'hats') g.hats.push(cash); else g.bag.push(cash);
        q.free = this.t + 12; this.say(g, 'Never saw you', true);
        this.story('money+guards', `${q.name} was arrested, paid ${g.name} one ${this.nameOf(cash)}, and was no longer arrested.`, { big: true, at: q, who: [q.id, g.id], by: [this.law(cash.type, 'money'), ...crime] });
        this.raise({ key: 'bribe:law', who: q, ask: `${q.name} gave a guard a ${this.nameOf(cash)} and walked free. Is that a crime?`, yes: 'Yes, it is a bribe', no: 'No, it is a gift', apply: (yes) => { if (yes) { q.wanted = 'bribery'; q.wantedBy = this.cause; q.free = 0; } else { this.upset(q, -0.2); this.everyone(0.04); this.story('bribe:n', 'Gifts to guards are allowed. The guards have published a price list.'); } } });
        return;
      }
    }
    if (g === q) this.story('self:arrest', `${g.name} noticed ${g.fem ? 'her' : 'his'} own ${THINGS[why]?.one || 'crime'} and arrested ${g.fem ? 'herself' : 'himself'}.`, { big: true, at: g });
    else if (q.kind === 'person' && this.isGuard(q)) {
      this.story('guards+illegal', `${g.name || 'A goose'} arrested ${q.name}, who is also a guard. ${q.name} is planning to arrest ${g.kind === 'goose' ? 'it' : 'back'}.`, { big: true, at: q });
      this.raise({ key: 'self:arrest', who: q, ask: 'The guards are breaking the law. Should a guard arrest himself?', yes: 'Rules are rules', no: 'Let us not', apply: () => {} });
    }
    // Food meets guards: they eat the evidence.
    if (g.kind === 'person' && q.kind === 'person' && this.any('food')) { const i = q.bag.findIndex((e) => (e.type === 'bread' && !e.fake) || this.is(e, 'food')); if (i >= 0) { q.bag.splice(i, 1); g.hunger = Math.max(0, g.hunger - 0.4); this.story('food+guards', `${g.name} took the evidence from ${q.name} and ate it. The case is closed.`, { big: true, at: g }); } }
    if (g.kind === 'goose') cop('geese'); if (g.child) cop('children'); if (g.kind === 'king') cop('king');
    if (g.kind === 'goose') this.story('goose:arrest', `${q.name || 'A goose'} was arrested by a goose. It did not read out any rights.`, { big: true, at: q });
    if (g.kind === 'person' && g.child) this.story('child:arrest', `${g.name} arrested ${q.name || 'a goose'} for being boring${THINGS[why] ? `, and also for ${THINGS[why].name.toLowerCase()}` : ''}.`, { at: q });
    if (g.kind === 'king') this.story('king:arrest', `The King came down and arrested ${q.name || 'a goose'} personally. He was out of breath.`, { big: true, at: q });
    this.blame(this.latest('holy'), ...crime);
    if (both('holy', 'illegal') || (q.kind === 'goose' && this.is(q, 'holy'))) this.story('holy:jail', `Something holy is in jail. The jail now has better attendance than the church.`, { big: true, at: PLACES.jail });
    this.blame(...crime); this.y.arrests++; q.arrests = (q.arrests || 0) + 1; this.events.push({ type: 'arrest' });
    q.jail = this.t + 13; q.x = PLACES.jail.x - 34 + this.rng() * 68; q.y = PLACES.jail.y - 4 + this.rng() * 10; q.plan = null; q.jailBy = crime; q.jailWhy = { hats: 'hat', bread: 'bread', mud: 'mud', children: 'child', geese: 'goose', theft: 'theft', 'hat theft': 'theft', kidnapping: 'kidnapping' }[why] || (why.length < 13 ? why : 'nonsense'); q.wanted = null; q.wantedBy = null; q.protest = false; q.kneel = 0; q.moving = false; q.owner = null;
    if (q.kind === 'person') {
      this.upset(q, 0.16, 'was sent to jail'); this.say(q, this.pick(['Unbelievable', 'It was a gift', 'Again?', 'I know the King']), true);
      if (why === 'hats') q.hats = q.hats.filter((e) => !this.is(e, 'illegal'));
      if (why === 'bread' || why === 'mud') { q.bag = q.bag.filter((e) => !this.is(e, 'illegal')); q.muddy = 0; }
      if (THINGS[why]) this.story(`arrest:${why}`, `${q.name} was arrested for ${why === 'children' ? 'being a child' : why === 'mud' ? 'stepping in mud' : `having a ${THINGS[why].one}`}.`, { at: q });
    }
  }
  nameOf(e) { const T = THINGS[e.type]; return e.fake ? T.fake : e.dodge ? T.dodge : T.one; }

  person(p, dt) { this.cause = []; this.live(p, dt); if (!p.jail) { p.x = clamp(p.x, 20, 1064); p.y = clamp(p.y, 306, 476); } }
  live(p, dt) {
    p.moving = false; p.safe = false;
    if (p.muddy > 0 && !(this.has('mud', 'money') || this.has('mud', 'holy') || this.has('mud', 'guards'))) p.muddy -= dt;
    p.hunger = clamp(p.hunger + dt / (p.child ? 95 : 78), 0, 1);
    if (p.hunger > 0.85) { this.upset(p, 0.014 * dt); p.starving += dt; if (!(p.reasons || []).some((r) => r.why === 'is starving')) p.reasons = [{ why: 'is starving', by: [] }, ...(p.reasons || [])].slice(0, 3); } else p.starving = Math.max(0, p.starving - dt * 2);
    if (p.hunger < 0.6) this.upset(p, -(0.003 + (this.wealth(p) >= 3 ? 0.003 : 0)) * dt);
    if (p.jail) {
      if (this.any('food') && p.hunger > 0.5) { p.hunger = 0; this.story('food+illegal', `${p.name} was fed in jail. Two others have asked how to get arrested.`, { big: this.any('illegal'), at: p, by: [this.latest('food'), ...(p.jailBy || [])] }); }
      if (this.any('money') && this.wealth(p) > 0 && p.jail - this.t < 9) {
        const cash = this.worn(p).find((e) => !e.self && this.is(e, 'money'));
        if (cash) { p.hats = p.hats.filter((e) => e !== cash); p.bag = p.bag.filter((e) => e !== cash); p.jail = this.t; this.treasury++; this.story('money+illegal', `${p.name} paid one ${this.nameOf(cash)} to leave jail. The money goes to you.`, { big: true, at: p, by: [this.law(cash.type, 'money'), ...(p.jailBy || [])] }); }
      }
      if (this.t >= p.jail) { p.jail = 0; p.x = PLACES.jail.x - 90; p.y = PLACES.jail.y + 30; p.free = this.t + 6; }
      return;
    }
    if (p.busy > this.t) return;
    if (p.kneel > 0) { p.kneel -= dt; return; }
    for (const m of this.mud) if (!p.child && dist(p, m) < 20) { if (p.muddy <= 0 && this.laws.some((l) => l.thing === 'mud')) p.muddy = 9; }
    if (p.job === 'child' && p.owner) { const o = this.people.find((q) => q.id === p.owner); if (!o || o.jail || !this.has('children', 'money')) p.owner = null; else { this.go(p, { x: o.x - 34 * o.face, y: o.y + 6 }, 78, dt); this.pray(p); return; } }
    if (this.pray(p)) return;

    // Anger takes you to the gate.
    if (!p.protest && p.anger > 0.72) { p.protest = true; p.plan = null; this.say(p, this.pick(['Down with him!', 'Come out!', 'Resign!']), true); const r = (p.reasons || [])[0]; this.story(`crowd:${p.id}:${this.year}`, `${p.name} ${r ? r.why : 'has had enough'} and has come to shout at you. Throw ${p.fem ? 'her' : 'him'} some cake.`, { at: p, by: r ? this.laws.filter((l) => r.by.includes(lawText(l))) : [] }); }
    if (p.protest) {
      if (p.anger < 0.5) p.protest = false;
      else {
        const i = this.crowd().indexOf(p); this.go(p, { x: 800 + (i % 4) * 46, y: 352 + Math.floor(i / 4) * 40 + (i % 2) * 8 }, 60, dt); if (this.rng() < dt * 0.12) this.say(p, this.pick(['Boo!', 'New king!', 'Shame!', 'We want him out']));
        if (p.starving > 14) { this.leave(p); return; }
        if (p.hunger > 0.75 && this.rng() < dt * 0.35) { p.protest = false; p.anger = 0.6; } else return;
      }
    }
    // Being chased beats everything except hunger and faith.
    const o = this.offence(p), guard = this.isGuard(p);
    if (o) {
      const near = this.guards().filter((g) => g !== p && dist(g, p) < 130)[0];
      if (near && near.prey === p) {
        if (this.any('holy')) { if (this.go(p, PLACES.church, 66, dt) || dist(p, PLACES.church) < 40) { p.safe = true; this.story('sanctuary', `${p.name} ran into the church and claimed to be a candle. The guards have to wait outside.`, { big: this.any('illegal'), at: p, by: [this.latest('holy'), THINGS[o.why] ? this.law(o.why, 'illegal') : null] }); } }
        else { this.go(p, { x: clamp(p.x + (p.x - near.x || 1) * 2, 30, 960), y: clamp(p.y + (p.y - near.y) * 2, 312, 468) }, 58, dt); }
        if (this.rng() < dt * 0.5) this.say(p, this.pick(['It is not mine', 'Run!', 'I can explain'])); p.plan = null; return;
      }
    }
    if (guard && p.hunger < 0.86 && this.chase(p, dt, p.child ? 70 : 64)) { if (this.any('holy') && !p.kneel) this.pray(p); return; }
    if (guard && this.has('king', 'illegal') && this.rulings['king:dodge'] === true) { this.go(p, { x: PLACES.gate.x - 40 + (p.id % 5) * 22, y: PLACES.gate.y + 8 }, 60, dt); return; }

    if (!p.plan) this.decide(p);
    if (p.plan) { p.plan.t = (p.plan.t || 0) + dt; if (p.plan.t > 15) { p.plan = null; return; } this.doPlan(p, dt); } else this.roam(p, dt, p.child ? 56 : 38);
  }
  leave(p) { this.people = this.people.filter((q) => q !== p); this.left = (this.left || 0) + 1; this.story(`leave:${this.left}`, `${p.name} has left town. ${p.fem ? 'She' : 'He'} took the good ladder.`, { at: p }); }

  // Kneel when something holy is close by. This interrupts everything, which is the point.
  pray(p) {
    if (!this.any('holy') || (p.cool.pray || 0) > this.t) return false;
    const R = p.trait === 'pious' ? 150 : 92; let h = null, label = '', type = '';
    for (const q of this.people) if (q !== p && !h) { const e = this.wears(q, 'holy'); if (e && dist(p, q) < R) { h = q; label = this.nameOf(e); type = e.type; } }
    if (!h) h = this.geese.find((g) => this.is(g, 'holy') && dist(p, g) < R); if (h && h.kind === 'goose') { label = 'goose'; type = 'geese'; }
    if (!h) { h = [...this.items, ...this.mud].find((i) => this.is(i, 'holy') && dist(p, i) < R * 0.7); if (h) { label = this.nameOf(h); type = h.type; } }
    if (!h && this.is(this.king, 'holy') && dist(p, PLACES.gate) < 150) { h = this.king; label = 'king'; type = 'king'; }
    if (!h) return false;
    this.blame(this.law(type, 'holy')); this.story(`holy:${type}`, `${p.name} saw ${type === 'king' ? 'your castle' : type === 'mud' || type === 'bread' ? `some ${label === 'lump of mud' ? 'mud' : label === 'loaf' ? 'bread' : label}` : `a ${label}`} and dropped to ${p.fem ? 'her' : 'his'} knees. Work has stopped.`, { at: p });
    p.kneel = 2.4; p.cool.pray = this.t + (p.trait === 'pious' ? 6 : 10) + this.rng() * 5; this.y.kneels++; p.face = Math.sign(h.x - p.x) || 1; this.upset(p, -0.015);
    if (h.kind === 'person') h.fame = (h.fame || 0) + 1;
    if (p.prey) { this.story('guards+holy', `${p.name} was about to make an arrest, but had to kneel to a passing ${label}. The criminal walked off.`, { big: true, at: p }); p.prey.free = this.t + 5; p.prey = null; }
    if (h.kind === 'person' && h.fame >= 6) this.story('prophet', `People keep kneeling to ${h.name}. ${h.fem ? 'She' : 'He'} has started to say things like "my children".`, { at: h });
    if (h.kind === 'person' && this.any('money') && this.wealth(h) >= 3) this.story('money+holy', `${p.name} knelt to ${h.name}, who is both holy and rich. ${h.name} accepts donations.`, { big: true, at: h, by: [this.law(type, 'holy'), this.latest('money')] });
    this.say(p, this.pick([`O holy ${label}`, `Bless this ${label}`, 'So holy']));
    return true;
  }

  // ---- what do I want most right now?
  decide(p) {
    const opts = []; const add = (u, plan) => { if (plan && u > 0) opts.push([u + this.rng() * 0.12, plan]); };
    if (p.hunger > 0.42) add(p.hunger * 1.25, this.findFood(p));
    if (!p.child) {
      if (this.any('money')) add((p.trait === 'greedy' ? 0.95 : 0.55) - this.wealth(p) * 0.05, this.findMoney(p));
      const poor = this.wealth(p) === 0; if ((this.any('money') || this.goal().id === 'thief') && (p.trait === 'thief' || (poor && p.trait !== 'pious'))) if ((p.cool.steal || 0) < this.t) add(p.trait === 'thief' ? 0.72 : 0.42, this.findVictim(p));
    }
    if (this.any('holy')) add(p.trait === 'pious' ? 0.75 : 0.36, this.findHoly(p));
    if (this.has('king', 'money') && !p.child) add(p.trait === 'greedy' ? 0.85 : 0.35, { k: 'kidnap', to: PLACES.gate });
    if (this.any('holy') && this.any('money') && this.wealth(p) > 0) { const e = this.worn(p).find((q) => !q.self && this.is(q, 'money')); if (e) add(p.trait === 'pious' ? 0.8 : 0.22, { k: 'donate', to: PLACES.church }); }
    if (this.has('hats', 'illegal') && p.hats.some((e) => this.is(e, 'illegal')) && p.trait !== 'crafty') add(0.9, { k: 'unhat', to: { x: p.x + 20, y: p.y } });
    // An ordinary day.
    add(0.3, { k: 'work', to: { baker: PLACES.bakery, farmer: PLACES.field, monk: PLACES.church, guard: { x: 770, y: 400 }, merchant: { x: 480, y: 340 }, innkeeper: PLACES.house, weaver: { x: 640, y: 330 } }[p.job] || { x: 200 + this.rng() * 600, y: 330 + this.rng() * 120 } });
    add(0.26, null); opts.sort((a, b) => b[0] - a[0]); p.plan = opts[0] && this.rng() > 0.12 ? { ...opts[0][1] } : null;
  }
  nearest(p, list) { let b = null, d = 1e9; for (const e of list) { const q = dist(p, e); if (q < d) { d = q; b = e; } } return b; }
  taboo(p, e) { return p.hunger < 0.85 && ((this.is(e, 'holy') && this.rulings['eat:holy'] !== false && p.trait !== 'crafty') || (this.is(e, 'illegal') && p.trait !== 'crafty')); }
  edible(e) { return !e.fake && e.type === 'bread' ? true : this.is(e, 'food'); }
  findFood(p, only) {
    const own = !only && [...p.bag, ...p.hats].find((e) => this.edible(e) && !this.taboo(p, e)); if (own) return { k: 'eat', own, to: { x: p.x, y: p.y } };
    const c = only ? [] : this.items.filter((e) => this.edible(e) && !this.taboo(p, e) && !e.claimed);
    if ((!only || only === 'geese') && this.has('geese', 'food')) c.push(...this.geese.filter((g) => this.edible(g) && !g.jail && !this.taboo(p, g)));
    if ((!only || only === 'mud') && this.has('mud', 'food')) c.push(...this.mud);
    if ((!only || only === 'children') && this.has('children', 'food') && !p.child) c.push(...this.people.filter((q) => q.child && !q.jail && !q.dodge));
    if ((!only || only === 'hats') && this.has('hats', 'food')) c.push(...this.people.filter((q) => q !== p && q.hats.length && !q.jail));
    if (!only && this.has('king', 'food') && !p.child && this.rng() < 0.6) return { k: 'eatking', to: PLACES.gate };
    const e = this.nearest(p, c); return e ? { k: 'eat', target: e, to: e } : null;
  }
  findMoney(p, only) {
    if (p.hats.length >= 7 || p.bag.length >= 6) return null;
    const c = [];
    if ((!only || only === 'bread') && this.has('bread', 'money')) c.push(...this.items.filter((e) => this.is(e, 'money')));
    if ((!only || only === 'geese') && this.has('geese', 'money')) c.push(...this.geese.filter((g) => !g.owner && !g.jail && this.is(g, 'money')));
    if ((!only || only === 'children') && this.has('children', 'money')) c.push(...this.people.filter((q) => q.child && !q.owner && !q.jail));
    if ((!only || only === 'mud') && this.has('mud', 'money')) c.push(...this.mud);
    if ((!only || only === 'hats') && this.has('hats', 'money')) c.push(...this.people.filter((q) => q !== p && q.hats.length && q.hats.length <= p.hats.length && !q.jail && p.trait !== 'pious'), ...(this.rng() < 0.5 ? [{ ...PLACES.house, kind: 'hatshop' }] : []));
    const e = this.nearest(p, c); return e ? { k: 'take', target: e, to: e } : null;
  }
  findVictim(p) { const v = this.people.filter((q) => q !== p && !q.jail && !q.child && this.wealth(q) > (this.any('money') ? 0 : 1)).sort((a, b) => this.wealth(b) - this.wealth(a))[0]; return v ? { k: 'steal', target: v, to: v } : null; }
  findHoly(p) {
    if ((p.cool.pray || 0) > this.t) return null;
    const c = [...this.items, ...this.mud, ...this.geese].filter((e) => this.is(e, 'holy')); c.push(...this.people.filter((q) => q !== p && this.wears(q, 'holy'))); if (this.is(this.king, 'holy')) c.push(PLACES.gate);
    const e = this.nearest(p, c); return e ? { k: 'visit', target: e, to: e } : null;
  }

  doPlan(p, dt) {
    const a = p.plan, e = a.target, fast = { eat: 52, steal: 58, take: 54 }[a.k] || 42;
    if (e && ((e.kind === 'bread' && !this.items.includes(e)) || (e.kind === 'goose' && (!this.geese.includes(e) || (a.k === 'take' && e.owner))) || (e.kind === 'person' && e.jail && a.k !== 'visit'))) { p.plan = null; return; }
    const there = this.go(p, a.to, fast, dt) || (e && dist(p, e) < 18); if (!there) return;
    if (a.k === 'work') { a.w = (a.w || 0) + dt; if (a.w > 2.5) { if (!this.any('money') && this.rng() < 0.3 && p.coins < 4) p.coins++; p.plan = null; } return; }
    p.plan = null;
    if (a.k === 'donate') this.blame(this.latest('money'), this.latest('holy')); if (a.k === 'kidnap') this.blame(this.law('king', 'money')); if (a.k === 'eatking') this.blame(this.law('king', 'food')); if (a.k === 'unhat') this.blame(this.law('hats', 'illegal'));
    if (a.k === 'eat') this.eat(p, a.own || e, !!a.own);
    else if (a.k === 'take') this.take(p, e);
    else if (a.k === 'steal') this.steal(p, e);
    else if (a.k === 'unhat') { p.hats = p.hats.filter((h) => !this.is(h, 'illegal')); this.say(p, 'My head is cold'); this.story('unhat', `${p.name} threw away the hat. Hairlines have been revealed.`, { at: p }); }
    else if (a.k === 'donate') { const c = this.worn(p).find((q) => !q.self && this.is(q, 'money')); if (c) { p.bag = p.bag.filter((q) => q !== c); p.hats = p.hats.filter((q) => q !== c); const m = this.people.find((q) => q.job === 'monk'); if (m && m !== p) (c.type === 'hats' ? m.hats : m.bag).push(c); this.upset(p, -0.08); this.story('money+holy', `${p.name} gave a ${this.nameOf(c)} to the church. Brother Odo is thinking about a second roof.`, { big: true, at: p }); } }
    else if (a.k === 'kidnap') { this.say(p, 'He is worth a fortune', true); this.upset(p, 0.05); this.story('king:money', `The King is money, so ${p.name} came to the castle with a large sack.`, { at: p }); if (p.trait === 'thief' || p.trait === 'greedy') { p.wanted = 'kidnapping'; p.wantedBy = this.cause; } p.wait = 2; }
    else if (a.k === 'eatking') { this.say(p, 'Just a taste', true); this.upset(p, 0.06); this.story('king:food', `${p.name} is outside the castle with a fork and a napkin.`, { at: p }); p.wait = 2; }
  }
  eat(p, e, own) {
    const T = THINGS[e.type], holy = this.is(e, 'holy'), money = this.is(e, 'money'), illegal = this.is(e, 'illegal'), guard = this.is(e, 'guards'), type = e.kind === 'person' ? (this.hatTarget(e) ? 'hats' : 'children') : e.type, F = this.law(type, 'food'); this.blame(F);
    if (e.kind === 'person' && !this.hatTarget(e) && e.child) { this.say(e, 'I taste bad!', true); this.upset(e, 0.1, 'was nearly eaten'); this.story('children:food', `${p.name} chased ${e.name} with a napkin. ${e.name} is much faster.`, { at: p }); e.spot = { x: clamp(p.x + 400 * (this.rng() < 0.5 ? -1 : 1), 40, 950), y: 440 }; p.hunger = Math.max(0, p.hunger - 0.08); return; }
    if (e.kind === 'person') { const h = e.hats.pop(); if (!h) return; p.hunger = Math.max(0, p.hunger - 0.45); this.upset(e, 0.12, 'had a hat eaten'); this.say(p, 'Chewy', true); this.story('hats:eaten', `${p.name} ate the hat off ${e.name}'s head and asked if there was gravy.`, { at: p }); return; }
    if (e.kind === 'goose') {
      if (this.rng() < 0.5) { this.upset(p, 0.05); this.say(p, 'It bit me!', true); this.story('goose:bites', `${p.name} tried to eat a goose. The goose tried to eat ${p.name}. The goose won.`, { at: p }); e.plan = null; return; }
      this.geese = this.geese.filter((g) => g !== e);
    }
    p.hats = p.hats.filter((h) => h !== e); p.bag = p.bag.filter((h) => h !== e); if (e.kind === 'bread') this.items = this.items.filter((i) => i !== e);
    p.hunger = Math.max(0, p.hunger - (e.type === 'bread' ? 0.75 : e.type === 'geese' ? 0.9 : 0.5)); this.say(p, e.type === 'mud' ? 'Earthy' : e.type === 'hats' ? 'Chewy' : 'Mmm');
    if (e.type === 'mud') this.story('mud:eaten', `${p.name} had mud for lunch and said it needed salt.`, { at: p });
    if (e.type === 'hats') this.story('hats:own', `${p.name} ate ${p.fem ? 'her' : 'his'} own hat. No bet was involved.`, { at: p });
    if (e.type === 'geese') this.story('geese:eaten', `${p.name} had goose for dinner. The other geese are taking notes.`, { at: p });
    if (guard) this.blame(F, this.law(type, 'guards')); if (guard) this.story('eat:guard', `${p.name} ate a guard. It was a ${this.nameOf(e)}, but it was on duty.`, { big: true, at: p });
    if (illegal) this.blame(F, this.law(type, 'illegal')); if (illegal) this.story('eat:illegal', `${p.name} ate something illegal, very quickly, behind the bakery.`, { big: true, at: p });
    if (money) {
      this.blame(F, this.law(type, 'money')); this.story('money+food', `${p.name} got hungry and ate ${p.fem ? 'her' : 'his'} life savings.`, { big: true, at: p });
      if (this.rulings['eat:money'] === true) p.stomach = Math.min(4, (p.stomach || 0) + 1);
      this.raise({ key: 'eat:money', who: p, ask: `${p.name} ate all of ${p.fem ? 'her' : 'his'} money. Is ${p.fem ? 'she' : 'he'} still rich?`, yes: 'Yes, on the inside', no: 'No, that was lunch', apply: (yes) => { if (yes) { p.stomach = 3; this.story('eat:money:y', `Money still counts after you eat it. The richest people in town are now also the fullest.`, { big: true }); } else this.upset(p, 0.2); } });
    }
    if (holy) {
      this.blame(F, this.law(type, 'holy'));
      this.story('food+holy', `${p.name} ate a holy ${this.nameOf(e)}. Half the town gasped. The other half asked how it was.`, { big: true, at: p });
      const sin = this.rulings['eat:holy'];
      if (sin === true) { p.wanted = 'holy snack'; p.wantedBy = this.cause; } else if (sin === false) this.upset(p, -0.15);
      for (const q of this.people) if (q !== p && dist(p, q) < 160) this.upset(q, sin === false ? -0.03 : 0.07);
      this.raise({ key: 'eat:holy', who: p, ask: `${p.name} ate a holy ${this.nameOf(e)}. Is that a sin?`, yes: 'A terrible sin', no: 'No, a blessing', apply: (yes) => { if (yes) { p.wanted = 'holy snack'; p.wantedBy = this.cause; this.story('sin:y', 'Eating holy things is a sin. Lunch is now a crime scene.', { big: true }); } else { this.everyone(-0.05); this.story('sin:n', 'Eating holy things is a blessing. The church is out of holy things.', { big: true }); } } });
    }
  }
  hatTarget(e) { return this.has('hats', 'food') && e.hats.length > 0; }
  take(p, e) {
    this.blame(this.law({ bread: 'bread', goose: 'geese', mud: 'mud', hatshop: 'hats' }[e.kind] || (e.child ? 'children' : 'hats'), 'money'));
    if (e.kind === 'bread') { this.items = this.items.filter((i) => i !== e); p.bag.push(e); this.say(p, 'Mine'); this.story('bread:money', `${p.name} is saving up. It smells wonderful.`, { at: p }); }
    else if (e.kind === 'goose') { e.owner = p.id; this.say(p, 'Come, fortune'); this.story('geese:money', `${p.name} has opened a savings account. It honks.`, { at: p }); }
    else if (e.kind === 'mud') { p.bag.push({ type: 'mud' }); p.busy = this.t + 2.5; this.say(p, 'Rich dirt'); this.story('mud:money', `${p.name} is digging up the road and calling it a career.`, { at: p }); }
    else if (e.kind === 'hatshop') { p.hats.push({ type: 'hats', look: this.pick(['straw', 'cap', 'floppy', 'helm']) }); this.story('hats:money', `${p.name} is wearing ${p.hats.length} hat${p.hats.length > 1 ? 's' : ''}. It is a display of wealth.`, { at: p }); }
    else if (e.child) { e.owner = p.id; this.say(e, 'I have a room now?', true); this.story('children:money', `${p.name} adopted ${e.name} for financial reasons.`, { at: p }); }
    else if (e.hats?.length) { const h = e.hats.pop(); p.hats.push(h); this.upset(e, 0.12, 'had a hat stolen'); this.say(e, 'My hat!', true); if (p.trait !== 'greedy') { p.wanted = 'hat theft'; p.wantedBy = this.cause; } this.story('hats:grab', `${p.name} took a hat straight off ${e.name}. It was called an investment.`, { at: p }); }
  }
  steal(p, v) {
    p.cool.steal = this.t + 16 + this.rng() * 8; p.wanted = 'theft'; this.blame(this.geese.some((q) => q.owner === v.id) ? this.law('geese', 'money') : this.law((this.worn(v).find((e) => !e.self && this.is(e, 'money')) || {}).type, 'money')); p.wantedBy = this.cause; this.upset(v, 0.12, 'was robbed'); this.say(v, 'Thief!', true);
    if (!this.any('money')) { if (v.coins > 0) { v.coins--; p.coins++; } this.story('steal', `${p.name} robbed ${v.name}. The guards want a word.`, { at: p }); return; }
    const g = this.geese.find((q) => q.owner === v.id && this.is(q, 'money')); if (g) { g.owner = p.id; this.story('steal:goose', `${p.name} robbed ${v.name}. The money followed ${p.fem ? 'her' : 'him'} home, honking.`, { big: this.any('guards'), at: p }); return; }
    const c = this.worn(v).find((e) => !e.self && this.is(e, 'money')); if (c) { v.hats = v.hats.filter((e) => e !== c); v.bag = v.bag.filter((e) => e !== c); (c.type === 'hats' ? p.hats : p.bag).push(c); this.story(`steal:${c.type}`, `${p.name} stole a ${this.nameOf(c)} from ${v.name} and is now a wanted man.`.replace('wanted man', p.fem ? 'wanted woman' : 'wanted man'), { at: p }); }
  }

  goose(g, dt) {
    this.cause = [];
    g.moving = false;
    if (g.jail) { if (this.t >= g.jail) { g.jail = 0; g.free = this.t + 8; g.x = PLACES.jail.x - 90; g.y = PLACES.jail.y + 50; } return; }
    if (g.owner) { const o = this.people.find((p) => p.id === g.owner); if (!o) g.owner = null; else { const n = this.geese.filter((q) => q.owner === g.owner).indexOf(g); if (!o.jail) { this.go(g, { x: clamp(o.x - o.face * (40 + n * 26), 20, 1060), y: o.y + 4 + (n % 2) * 10 }, 74, dt); return; } } }
    if (this.is(g, 'guards')) {
      if (this.chase(g, dt, 72)) { if (this.rng() < dt * 0.6) this.say(g, 'HONK'); return; }
    }
    this.blame(this.law('geese', 'illegal')); const thr = this.is(g, 'illegal') && this.guards().find((q) => q.prey === g);
    if (thr) { this.go(g, { x: clamp(g.x + (g.x - thr.x || 1) * 3, 20, 960), y: clamp(g.y + (g.y - thr.y), 312, 470) }, 62, dt); this.story('geese:illegal', 'Geese are illegal. The geese have not been told, or do not care.', { at: g }); return; }
    // Nothing on the ground is safe from a goose. Laws do not apply.
    const b = this.items.find((i) => dist(g, i) < 90); if (b && this.rng() < dt * 0.25) g.snack = b;
    if (g.snack) { if (!this.items.includes(g.snack)) g.snack = null; else { if (this.go(g, g.snack, 50, dt)) { this.items = this.items.filter((i) => i !== g.snack); g.snack = null; this.say(g, 'honk'); if (this.laws.some((l) => l.thing === 'bread' && l.role !== 'food')) this.story('goose:snack', 'A goose ate some very important bread and walked away. No law covers this.', { at: g, by: [this.laws.find((l) => l.thing === 'bread')] }); } return; } }
    this.roam(g, dt, 26);
  }

  // ---- how it ends
  finish(how) {
    if (this.over) return;
    const richest = this.people.slice().sort((a, b) => this.wealth(b) - this.wealth(a))[0], prophet = this.people.slice().sort((a, b) => (b.fame || 0) - (a.fame || 0))[0];
    const gooseRoles = this.laws.filter((l) => l.thing === 'geese' && ['money', 'holy', 'guards'].includes(l.role)).length;
    const E = {
      storm: ['Overthrown', 'Half the town came through the front door. They were quite polite about it, considering.', false],
      arrested: ['Arrested by your own guards', 'You made the King illegal. The guards agreed. Your cell has a view of the balcony.', false],
      empty: ['King of nobody', 'Everyone left. You still pass laws. The furniture is very obedient.', false],
      goose: ['The goose takes over', 'With money, faith and force on its side, a goose climbed onto the throne. Taxes went down. Nobody misses you.', true],
      kings: ['One of many kings', 'There are so many kings now that you have to queue for the balcony. You are allowed out on Tuesdays.', true],
      god: ['Worshipped as a god', 'They built a statue of you. It is not a good likeness, but you are not allowed to say so.', true],
      children: ['Bedtime for the King', 'The children run the town now. You were given some warm milk and sent to bed.', true],
      bought: [`${richest?.name} bought your throne`, `${richest?.name} offered you ${this.any('money') ? THINGS[this.laws.find((l) => l.role === 'money').thing].name.toLowerCase() : 'coins'} for the crown. It was a fair price, and you were tired.`, true],
      prophet: [`The faith of ${prophet?.name}`, `The town follows ${prophet?.name} now. You are mentioned in the holy book, briefly, as a warning.`, true],
      peace: ['A peaceful retirement', 'You handed over the crown and walked out through the gate. Somebody waved. It might have been a goose.', true],
      chaos: ['Somehow, still king', 'Ten years. Nobody understands how, least of all you.', true],
    };
    if (!how) how = gooseRoles >= 2 ? 'goose' : this.people.filter((p) => p.claims === 'king' && this.rulings['king:fake']).length >= 2 ? 'kings' : this.has('king', 'holy') ? 'god' : this.has('children', 'guards') && this.laws.filter((l) => l.thing === 'children').length >= 2 ? 'children'
      : this.any('money') && this.wealth(richest) >= 6 ? 'bought' : (prophet?.fame || 0) >= 14 ? 'prophet' : DREAMS[1].done(this) ? 'peace' : 'chaos';
    const [title, text, survived] = E[how];
    this.over = { id: how, title, text, survived, dream: survived && this.dream.done(this), name: this.epithet() }; this.events.push({ type: 'over' });
  }
  epithet() {
    const n = {}; for (const l of this.laws) n[l.thing] = (n[l.thing] || 0) + 1; const top = Object.entries(n).sort((a, b) => b[1] - a[1])[0]?.[0];
    const role = this.laws.filter((l) => l.thing === top)[0]?.role;
    const A = { bread: { money: 'the Crusty', food: 'the Obvious', guards: 'the Well-Baked', holy: 'the Loafer', illegal: 'the Hungry' }, geese: { money: 'the Honking Rich', food: 'the Bitten', guards: 'the Goose Marshal', holy: 'the Feathered', illegal: 'the Optimist' }, hats: { money: 'the Many-Hatted', food: 'the Hat Eater', guards: 'the Brim', holy: 'the Tall', illegal: 'the Bareheaded' }, children: { money: 'the Bad Uncle', food: 'the Alarming', guards: 'the Outsmarted', holy: 'the Babysitter', illegal: 'the Quiet' }, mud: { money: 'the Filthy Rich', food: 'the Earthy', guards: 'the Stuck', holy: 'the Unwashed', illegal: 'the Spotless' }, king: { money: 'the Valuable', food: 'the Delicious', guards: 'the Out of Breath', holy: 'the Modest', illegal: 'the Self-Arrested' } };
    return top ? A[top][role] : 'the Silent';
  }
}
