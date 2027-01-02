// The Studio: a wall of the songs from the games, and one song at a time to play with. What there is to change: its
// mood, which instruments play, the speed, and the notes (roll.js draws them). A change is always made from the
// original song, and notes only land where they fit, so it can't go very wrong.
// The address holds the whole remix (#stillwater/cosy/1.2/drums,bass/changed notes), so a link is all it takes to share.
// The note editor, for making songs from nothing, is pro.html (also /music/?pro).
import { createPlayer, loadSong, normalizeSong, serializeSong, getGameSongOverride, setGameSong } from "./player.js";
import { roleOf } from "./presets.js";
import { MOODS, remix } from "./moods.js?v=3";
import { icon } from "./mood-icons.js?v=2";
import { encodeShare, decodeShare } from "./share.js";
import { COLOURS, GROUND } from "./looks.js?v=3";
import { createRoll } from "./roll.js?v=6";

const $ = (s) => document.querySelector(s), esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const pick = (a) => a[Math.floor(Math.random() * a.length)];

const ROLE = { lead: "Melody", keys: "Keys", pad: "Chords", bass: "Bass", drum: "Drums" };
let list = [], cur = null, orig = null, built = null, groups = [], mood = "", speed = 1, off = new Set(), want = false, turn = 0;
let base = null, edits = {}, past = [], sel = null, hold = false, code = "";
const player = createPlayer({ volume: 0.7 });

// ---------- the songs ----------
async function songs() {
    const [m, projects, extra] = await Promise.all(["/music/songs/index.json", "/data/projects.json", "/styles/games.json"].map((u) => fetch(u).then((r) => r.json()).catch(() => ({}))));
    const games = new Map((Array.isArray(projects) ? projects : []).map((p) => [p.path, p])), title = (f) => m.songs.find((s) => s.file === f)?.title ?? "";
    const one = (id, file, path, slot) => { const g = games.get(path); return g && { id, file, slot, path, title: title(file), game: g.title, pic: "/" + g.thumbnail.replace(/^\//, ""), clip: extra[path]?.clip }; };
    list = m.slots.map((s) => one(s.id, s.default, s.path, s.id)).filter(Boolean);
    // Ever After has a song but plays it its own way, so it can be heard and changed here, not sent to the game
    for (const s of m.songs) if (s.game === "zelda-game") list.push(one("ever-after", s.file, "/zelda-game/index.html", null));
    list = list.filter(Boolean);
    // a game's songs stand together, in the order the games have on the front page
    const order = [...games.keys()]; list.sort((a, b) => order.indexOf(a.path) - order.indexOf(b.path));
}

function wall() {
    const seen = new Map(); for (const s of list) seen.set(s.path, [...(seen.get(s.path) ?? []), s]);
    $("#songs").innerHTML = [...seen.values()].map((a) => { const s = a[0]; return `<li><a href="#${s.id}"><span class="p"><img src="${esc(s.pic)}" alt="" loading="lazy"><i class="pp" aria-hidden="true"></i></span><b>${esc(s.title)}</b><small>${esc(s.game)}${a.length > 1 ? `, and ${a.length - 1} more` : ""}</small></a></li>`; }).join("");
}

// ---------- one song ----------
const isBattle = (t) => t.startsWith("Battle"); // in Tallow these are silent until a fight begins
// up to eight instruments each get a button, and the drums share one. In a bigger song they stand in groups.
function band(s) {
    const used = new Set(Object.values(s.patterns).flatMap((p) => Object.entries(p.tracks).filter(([, n]) => n.length).map(([t]) => t)));
    const names = Object.keys(s.instruments).filter((t) => used.has(t)), plain = names.filter((t) => !isBattle(t)), role = (t) => roleOf(t, s.instruments[t]);
    const tuned = plain.filter((t) => role(t) !== "drum"), drums = plain.filter((t) => role(t) === "drum"), fight = names.filter(isBattle);
    const out = tuned.length <= 7
        ? tuned.map((t) => ({ id: t.toLowerCase().replace(/[^a-z0-9]+/g, "-"), name: t, r: role(t), tracks: [t] }))
        : ["lead", "keys", "pad", "bass"].map((r) => ({ id: r, name: ROLE[r], r, tracks: tuned.filter((t) => role(t) === r) })).filter((g) => g.tracks.length);
    if (drums.length) out.push({ id: "drums", name: "Drums", r: "drum", tracks: drums });
    if (fight.length) out.push({ id: "battle", name: "The fight", r: "battle", tracks: fight });
    const c = (COLOURS[cur.path] ?? GROUND).slice(1); out.forEach((g, i) => (g.c = c[i % c.length]));
    return out;
}

const silent = () => groups.filter((g) => off.has(g.id)).flatMap((g) => g.tracks);
const same = () => !mood && Math.round(orig.bpm * speed) === orig.bpm && !code && !groups.some((g) => off.has(g.id) !== (g.id === "battle"));

// the original with the visitor's own notes in it, still in the original mood
function withEdits() { const s = structuredClone(orig); for (const [p, ts] of Object.entries(edits)) for (const [t, n] of Object.entries(ts)) if (t === "~") s.patterns[p].chords = [...n]; else s.patterns[p].tracks[t] = structuredClone(n); return normalizeSong(s); }
function address() {
    const o = [...off].filter((x) => groups.some((g) => g.id === x)).join(",");
    history.replaceState(null, "", "#" + (same() ? cur.id : [cur.id, mood || "original", speed.toFixed(2), o, ...(code ? [code] : [])].join("/")));
}
function apply() {
    if (!orig) return; // still loading
    base = withEdits(); built = remix(base, mood, speed); roll.song(base, built); player.replaceSong(roll.playable); if (roll.moved && want) { player.seek(...roll.moved, true); if (hold) player.setPattern(roll.part); } player.setMix({ muted: silent() }); film(); draw(); address();
}
// the changed notes go in the address too, packed small
let packing = 0;
async function pack() {
    const n = ++packing, e = {}; for (const [p, ts] of Object.entries(edits)) { e[p] = {}; for (const [t, a] of Object.entries(ts)) e[p][t] = t === "~" ? a : a.map((x) => [x.step, x.note, x.length, Math.round(x.velocity * 100) / 100]); }
    const c = Object.keys(e).length ? await encodeShare(JSON.stringify(e)) : ""; if (n !== packing || !cur) return; code = c; address(); draw();
}
async function unpack(c) {
    const out = {}; try {
        const num = (v, a, b) => Math.max(a, Math.min(b, Number(v) || 0));
        for (const [p, ts] of Object.entries(JSON.parse(await decodeShare(c)))) { const pat = orig.patterns[p]; if (!pat) continue; for (const [t, a] of Object.entries(ts)) { if (t === "~") { if (Array.isArray(a) && a.length === pat.chords?.length) (out[p] ??= {})[t] = a.map((x) => Math.round(num(x, 0, 6))); continue; } const i = orig.instruments[t]; if (!i || !Array.isArray(a)) continue; (out[p] ??= {})[t] = a.slice(0, 600).map((x) => ({ step: num(x[0], 0, pat.steps - 1), note: i.type === "drum" ? null : Math.round(num(x[1], 12, 115)), length: num(x[2] ?? 1, .25, 64), velocity: num(x[3] ?? 1, .05, 1) })); } }
    } catch { /* a broken link: the song without them */ } return out;
}
const remember = () => { past.push(JSON.stringify(edits)); if (past.length > 80) past.shift(); };
function undo() { if (!past.length) return; edits = JSON.parse(past.pop()); code ||= "-"; apply(); pack(); }
function setHold(v) { hold = v; if (want) player.setPattern(v ? roll.part : null); draw(); }

const roll = createRoll($("#roll"), $("#map"), {
    player, groups: () => groups, off: () => off, sel: () => sel, playing: () => want, hold: () => hold, calm,
    pick: (id) => choose(id), ground: () => (COLOURS[cur?.path] ?? GROUND)[0],
    // notes of one instrument in one part, ready to be changed
    notes: (p, t) => ((edits[p] ??= {})[t] ??= structuredClone(base.patterns[p].tracks[t] ?? [])),
    begin: () => { remember(); code ||= "-"; if (want && !hold) setHold(true); },
    change: apply, done: pack,
    go: (i) => { if (!want) return; player.seek(i); if (hold) player.setPattern(roll.part); },
});

function film() { const v = $("#film video"); if (!v) return; v.playbackRate = Math.max(.5, Math.min(2, speed)); if (want && !calm) v.play().catch(() => {}); else v.pause(); }

async function open(id, m = "", sp = "1", o = null, e = "") {
    const s = list.find((x) => x.id === id); if (!s) return shut(); const t = ++turn, fresh = cur !== s;
    $("#shelf").hidden = true; $("#song").hidden = false; document.body.classList.add("in"); scrollTo(0, 0);
    if (fresh) { player.stop(); cur = s; orig = null; $("#film").innerHTML = `<img src="${esc(s.pic)}" alt="">${s.clip ? `<video src="/styles/clips/${s.clip}.mp4?v=2" muted loop playsinline></video>` : ""}`; const v = $("#film video"); if (v) v.addEventListener("playing", () => v.classList.add("on"), { once: true }); $("#title").textContent = s.title; $("#song").style.setProperty("--ground", (COLOURS[s.path] ?? GROUND)[0]); $("#from").textContent = s.game; document.title = `${s.title} · Studio`; }
    try { if (!orig) orig = structuredClone(await loadSong("/music/songs/" + s.file)); } catch { return toast("That song didn't load. Try again in a moment."); }
    if (t !== turn) return;
    groups = band(orig); sel = null; hold = false; past = []; edits = e ? await unpack(e) : {}; if (t !== turn) return; code = Object.keys(edits).length ? e : ""; roll.reset(); mood = MOODS.some((x) => x.id === m) ? m : ""; speed = Math.max(.5, Math.min(1.7, Number(sp) || 1));
    off = new Set(o == null ? groups.some((g) => g.id === "battle") && groups.length > 1 ? ["battle"] : [] : o.split(",").filter(Boolean));
    base = withEdits(); roll.song(base, remix(base, mood, speed)); render(); apply(); if (fresh) start();
}
function shut() { turn++; want = false; player.stop(); cur = null; $("#film").innerHTML = ""; $("#song").hidden = true; $("#shelf").hidden = false; document.body.classList.remove("in"); document.title = "Studio · olid.is"; }

async function start() {
    if (!orig || !roll.playable) return; // still loading
    want = true; film(); draw(); const t = turn; roll.wake(); await player.play(roll.playable, { loop: true, from: roll.index }); if (t !== turn) return; player.setMix({ muted: silent() }); if (hold) player.setPattern(roll.part);
    // a link from a friend opens before anything has been pressed, and browsers keep quiet until then
    if (player.context?.state !== "running") { want = false; player.stop(); film(); draw(); }
}
function toggle() { if (!orig) return; if (want) { want = false; player.stop(); film(); draw(); } else start(); }

function render() {
    $("#moods").innerHTML = MOODS.map((m) => `<button type="button" data-mood="${m.id}"><i>${m.id ? icon(m.id) : `<img src="${esc(cur.pic)}" alt="">`}</i><span><b>${m.name}</b>${m.what || `As in ${esc(cur.game)}`}</span></button>`).join("");
    const by = new Map(groups.map((g) => [g.id, g])); $("#band").innerHTML = roll.names().map((id) => by.get(id)).map((g) => `<div class="in-row" data-g="${g.id}" style="--c:${g.c}"><button type="button" class="nm" title="Change its notes">${esc(g.name)}</button><button type="button" class="ear"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="box" d="M3 9h4l6-5v16l-6-5H3z"/><path class="on" d="M16.5 8.5q3 3.5 0 7M19.3 5.5q5.5 6.500 0 13"/><path class="no" d="M17 9l5.5 6M22.5 9L17 15"/></svg></button></div>`).join("") + `<button type="button" class="all" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4l-8 8 8 8"/></svg>All</button>`;
}
function choose(id) { sel = id; roll.snap(); if (sel) off.delete(sel); apply(); if (sel) roll.show(groups.find((g) => g.id === sel).tracks); }
function draw() {
    if (!orig || !cur) return; $("#song").classList.toggle("playing", want); $("#song").classList.toggle("pick", !!sel); $("#speed").value = speed; $("#speed").style.setProperty("--at", (speed - .5) / 1.2);
    for (const b of document.querySelectorAll("[data-mood]")) b.setAttribute("aria-pressed", String(b.dataset.mood === mood));
    for (const b of document.querySelectorAll("[data-g]")) { const on = !off.has(b.dataset.g), g = groups.find((x) => x.id === b.dataset.g), e = b.querySelector(".ear"), me = b.dataset.g === sel; b.classList.toggle("off", !on); b.classList.toggle("me", me); b.querySelector(".nm").setAttribute("aria-pressed", String(me)); e.setAttribute("aria-pressed", String(on)); e.setAttribute("aria-label", `${g?.name} sound`); e.title = on ? "Turn off" : "Turn on"; }
    const one = groups.find((g) => g.id === sel); $("#band .all").hidden = !one;
    $("#hold").setAttribute("aria-pressed", String(hold)); $("#undo").disabled = !past.length; $("#go").setAttribute("aria-label", want ? "Stop" : "Play"); $("#hint").textContent = !one ? "Press an instrument to change its notes, or its speaker to turn it off." : one.r === "drum" ? "Press an empty spot to add a hit. Press a hit to remove it." : "Drag a note to move it, or pull its end to make it longer. Press an empty spot to add one, press a note to remove it."; roll.wake();
    const mine = cur.slot && getGameSongOverride(cur.slot); $("#reset").hidden = same() && !mine;
    $("#play").textContent = cur.slot && !same() ? `Play ${cur.game} with it` : `Play ${cur.game}`;
}

// ---------- buttons ----------
let tt = 0; function toast(s) { const e = $("#toast"); e.textContent = s; e.hidden = false; clearTimeout(tt); tt = setTimeout(() => (e.hidden = true), 3200); }
$("#moods").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; mood = b.dataset.mood; apply(); if (!want) start(); };
// a name opens that instrument's notes (again, or All, goes back), its speaker turns it on and off
$("#band").onclick = (e) => {
    const b = e.target.closest("button"); if (!b) return; if (b.className === "all") return choose(null); const id = b.parentNode.dataset.g; if (b.className === "nm") return choose(sel === id ? null : id);
    off.has(id) ? off.delete(id) : off.add(id); apply(); if (!want && !off.has(id)) start();
};
$("#go").onclick = toggle; $("#undo").onclick = undo; $("#hold").onclick = () => setHold(!hold);
$("#speed").oninput = (e) => { speed = Number(e.target.value); if (Math.abs(speed - 1) < .035) speed = 1; apply(); };
$("#dice").onclick = () => {
    if (off.has(sel)) sel = null; const was = mood; do mood = pick(MOODS).id; while (mood === was); speed = Math.round((.7 + Math.random() * .75) * 100) / 100; off = new Set();
    // now and then something sits out, but never more than half the band
    for (const g of groups) if ((g.id === "battle" ? Math.random() < .6 : Math.random() < .2) && off.size < Math.floor(groups.length / 2)) off.add(g.id);
    if (off.has(sel)) sel = null; apply(); if (!want) start();
};
$("#reset").onclick = () => { if (cur.slot && getGameSongOverride(cur.slot)) { setGameSong(cur.slot, null); toast(`${cur.game} has its own song again.`); } if (Object.keys(edits).length) remember(); edits = {}; code = ""; packing++; mood = ""; speed = 1; off = new Set(groups.some((g) => g.id === "battle") && groups.length > 1 ? ["battle"] : []); apply(); };
$("#play").onclick = () => {
    if (cur.slot && !same()) {
        // instruments that are off leave the song for good, except the fight, which the game starts itself
        const s = structuredClone(built), gone = groups.filter((g) => off.has(g.id) && g.id !== "battle").flatMap((g) => g.tracks); for (const p of Object.values(s.patterns)) for (const t of gone) delete p.tracks[t];
        if (!setGameSong(cur.slot, normalizeSong(JSON.parse(serializeSong(s))))) return toast("Your browser wouldn't save it, so the game keeps its own song.");
    }
    location.href = cur.path;
};
$("#pic").onclick = toggle; $("#back").onclick = () => { if (history.state?.w) history.back(); else location.hash = ""; };
for (const b of document.querySelectorAll("[data-step]")) b.onclick = () => { const i = list.indexOf(cur), n = list[(i + Number(b.dataset.step) + list.length) % list.length]; history.replaceState(null, "", "#" + n.id); open(n.id); };
addEventListener("keydown", (e) => { if (!cur) return; if ((e.ctrlKey || e.metaKey) && e.key === "z") { e.preventDefault(); return undo(); } if (e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === "Escape") { if (sel) choose(null); else location.hash = ""; } else if (e.code === "Space" && !e.target.closest("button,a")) { e.preventDefault(); toggle(); } });
document.addEventListener("visibilitychange", () => { if (document.hidden && matchMedia("(pointer: coarse)").matches && want) toggle(); });

// ---------- start ----------
const route = () => { const [id, m, sp, o, e] = decodeURIComponent(location.hash.slice(1)).split("/"); if (id) open(id, m === "original" ? "" : m, sp, o ?? null, e); else shut(); };
await songs(); wall();
try { if (Object.keys(JSON.parse(localStorage.getItem("olid-music:mysongs") || "{}")).length) $(".mine").hidden = false; } catch { /* blocked */ }
const q = new URLSearchParams(location.search).get("game"); // the Music button in a game links here
if (q && !location.hash) history.replaceState(null, "", location.pathname + "#" + q);
addEventListener("hashchange", route); route();
for (const e of document.querySelectorAll("[data-pix]")) e.innerHTML = icon(e.dataset.pix);
// Pip's site is at the top once you have found it (bit.js does this on the other pages)
try { if (JSON.parse(localStorage.getItem("bit-memory") || "{}").roomVisited) { const a = document.createElement("a"); a.className = "btn pip-room-link"; a.href = "/pip/"; a.setAttribute("aria-label", "Pip's site"); a.innerHTML = `<span class="pl-long">Pip's site</span><span class="pl-face" aria-hidden="true"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="11" fill="#fffaf0" stroke="#1d1a2b" stroke-width="2"></circle><g class="eyes"><path d="M10 13.6 h4 a2 2 0 0 1 -4 0z" fill="#1d1a2b"></path><path d="M18 13.6 h4 a2 2 0 0 1 -4 0z" fill="#1d1a2b"></path><path d="M9.6 13.4 h4.8 M17.6 13.4 h4.8" stroke="#1d1a2b" stroke-width="1.4" stroke-linecap="round"></path></g><path d="M13 20.4 Q17.4 21.8 20.4 18.8" stroke="#1d1a2b" stroke-width="2" fill="none" stroke-linecap="round"></path></svg></span>`; $(".site-nav").append(a); } } catch { /* no memory of him */ }
