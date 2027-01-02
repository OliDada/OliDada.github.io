// The Studio: a wall of the songs from the games, and one song at a time to play with. Three things to change: its
// mood, which instruments play, and the speed. A change is always made from the original song, so it can't go wrong.
// The address holds the whole remix (#stillwater/cosy/1.2/drums,bass), so a link is all it takes to share one.
// The note editor, for making songs from nothing, is pro.html (also /music/?pro).
import { createPlayer, loadSong, normalizeSong, serializeSong, withDefaults, getGameSongOverride, setGameSong } from "./player.js";
import { findPreset, remapNote, roleOf, kitDrum, STYLES } from "./presets.js";
import { instrument } from "./icons.js?v=1";

const $ = (s) => document.querySelector(s), esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const pick = (a) => a[Math.floor(Math.random() * a.length)];

// a mood is a scale and a set of sounds
const MOODS = [
    { id: "", name: "Original", c: "#ffffff" },
    { id: "arcade", gain: .85, name: "Arcade", scale: "major", style: "chip", c: "#a3e05f" },
    { id: "cosy", gain: .62, name: "Cosy", scale: "dorian", style: "lofi", c: "#ff9a5c" },
    { id: "dreamy", gain: .7, name: "Dreamy", scale: "lydian", style: "dreamy", c: "#b9a8ff" },
    { id: "neon", gain: 1.9, name: "Neon", scale: "minor", style: "synth", c: "#ff6fb1" },
    { id: "fairytale", name: "Fairytale", scale: "mixolydian", style: "fairy", c: "#7ee6a4" },
    { id: "sad", name: "Sad", scale: "minor", style: "fairy", c: "#8cc6ff" },
    { id: "spooky", gain: .65, name: "Spooky", scale: "harmonic", style: "dreamy", c: "#63dccf" },
];
const ROLE = { lead: "Melody", keys: "Keys", pad: "Chords", bass: "Bass", drum: "Drums" };
const TINT = { lead: "#ff8fc4", keys: "#ffd24a", pad: "#b9a8ff", bass: "#63dccf", drum: "#ff9a5c", battle: "#ff6b57" };

let list = [], cur = null, orig = null, built = null, groups = [], mood = "", speed = 1, off = new Set(), want = false, turn = 0;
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
    return out;
}

// the original song with the changes made to it
function build() {
    const s = structuredClone(orig), m = MOODS.find((x) => x.id === mood);
    if (m?.scale) {
        const style = STYLES.find((x) => x.id === m.style);
        if (s.scale !== m.scale) for (const p of Object.values(s.patterns)) for (const [t, notes] of Object.entries(p.tracks)) if (s.instruments[t].type !== "drum") for (const n of notes) n.note = remapNote(n.note, s.key, s.scale, m.scale);
        for (const [t, was] of Object.entries(s.instruments)) {
            const r = roleOf(t, was), to = was.type === "drum" ? kitDrum(style.kit, was.kind) : { ...findPreset(style.sounds[r] ?? style.sounds.lead), role: r };
            s.instruments[t] = withDefaults({ ...to, color: was.color });
        }
        // a big orchestra on a few new sounds would be too loud: every sound gives a little when many share it
        const tuned = Object.values(s.instruments).filter((i) => i.type !== "drum"), k = Math.min(1, Math.sqrt(5 / Math.max(1, tuned.length))); for (const i of tuned) i.volume *= k * (m.gain ?? 1);
        if (m.gain < 1) for (const i of Object.values(s.instruments)) if (i.type === "drum") i.volume *= m.gain; // gain evens out the moods (measured)
        s.scale = m.scale; s.swing = style.swing; s.style = style.id;
    }
    s.bpm = Math.round(orig.bpm * speed);
    return normalizeSong(s);
}
const silent = () => groups.filter((g) => off.has(g.id)).flatMap((g) => g.tracks);
const same = () => !mood && Math.round(orig.bpm * speed) === orig.bpm && !groups.some((g) => off.has(g.id) !== (g.id === "battle"));

function apply() {
    built = build(); player.replaceSong(built); player.setMix({ muted: silent() }); film(); draw();
    const o = [...off].filter((x) => groups.some((g) => g.id === x)).join(",");
    history.replaceState(null, "", "#" + (same() ? cur.id : [cur.id, mood || "original", speed.toFixed(2), o].join("/")));
}

function film() { const v = $("#film video"); if (!v) return; v.playbackRate = Math.max(.5, Math.min(2, speed)); if (want && !calm) v.play().catch(() => {}); else v.pause(); }

async function open(id, m = "", sp = "1", o = null) {
    const s = list.find((x) => x.id === id); if (!s) return shut(); const t = ++turn, fresh = cur !== s;
    $("#wall").hidden = true; $(".top").hidden = true; $("#song").hidden = false; document.body.classList.add("in"); scrollTo(0, 0);
    if (fresh) { player.stop(); cur = s; orig = null; $("#film").innerHTML = `<img src="${esc(s.pic)}" alt="">${s.clip ? `<video src="/styles/clips/${s.clip}.mp4" muted loop playsinline></video>` : ""}`; const v = $("#film video"); if (v) v.addEventListener("playing", () => v.classList.add("on"), { once: true }); $("#title").textContent = s.title; $("#from").textContent = s.game; document.title = `${s.title} · Studio`; }
    try { if (!orig) orig = structuredClone(await loadSong("/music/songs/" + s.file)); } catch { return toast("That song didn't load. Try again in a moment."); }
    if (t !== turn) return;
    groups = band(orig); mood = MOODS.some((x) => x.id === m) ? m : ""; speed = Math.max(.5, Math.min(1.7, Number(sp) || 1));
    off = new Set(o == null ? groups.some((g) => g.id === "battle") && groups.length > 1 ? ["battle"] : [] : o.split(",").filter(Boolean));
    render(); apply(); if (fresh) start();
}
function shut() { turn++; want = false; player.stop(); cur = null; $("#film").innerHTML = ""; $("#song").hidden = true; $("#wall").hidden = false; $(".top").hidden = false; document.body.classList.remove("in"); document.title = "Studio · olid.is"; }

async function start() {
    want = true; film(); draw(); const t = turn; await player.play(built, { loop: true }); if (t !== turn) return; player.setMix({ muted: silent() });
    // a link from a friend opens before anything has been pressed, and browsers keep quiet until then
    if (player.context?.state !== "running") { want = false; player.stop(); film(); draw(); }
}
function toggle() { if (!orig) return; if (want) { want = false; player.stop(); film(); draw(); } else start(); }

function render() {
    $("#moods").innerHTML = MOODS.map((m) => `<button type="button" data-mood="${m.id}" style="--c:${m.c}">${m.name}</button>`).join("");
    $("#band").innerHTML = groups.map((g) => `<button type="button" data-g="${g.id}" style="--c:${TINT[g.r]}"><span class="pad">${instrument(g.r === "battle" ? "drum" : g.r, { preset: g.tracks.length > 1 ? undefined : g.name })}</span>${esc(g.name)}</button>`).join("");
}
function draw() {
    if (!orig || !cur) return; $("#song").classList.toggle("playing", want); $("#speed").value = speed;
    for (const b of document.querySelectorAll("[data-mood]")) b.setAttribute("aria-pressed", String(b.dataset.mood === mood));
    for (const b of document.querySelectorAll("[data-g]")) b.setAttribute("aria-pressed", String(!off.has(b.dataset.g)));
    const mine = cur.slot && getGameSongOverride(cur.slot); $("#reset").hidden = same() && !mine;
    $("#play").textContent = cur.slot && !same() ? `Play ${cur.game} with it` : `Play ${cur.game}`;
}

// an instrument jumps when it plays
player.onStep((i) => {
    if (!i || !built || document.hidden) return; const p = built.patterns[i.pattern]; if (!p) return;
    for (const g of groups) { if (off.has(g.id)) continue; let v = 0; for (const t of g.tracks) for (const n of p.tracks[t] ?? []) if (Math.floor(n.step) === i.step) v = Math.max(v, n.velocity); if (v && !calm) document.querySelector(`[data-g="${g.id}"] .pad`)?.animate([{ transform: `translateY(${-3 - v * 7}px) scale(${1 + v * .07})` }, { transform: "none" }], { duration: 260, easing: "cubic-bezier(.3,1.6,.6,1)" }); }
});

// ---------- buttons ----------
let tt = 0; function toast(s) { const e = $("#toast"); e.textContent = s; e.hidden = false; clearTimeout(tt); tt = setTimeout(() => (e.hidden = true), 3200); }
$("#moods").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; mood = b.dataset.mood; apply(); if (!want) start(); };
$("#band").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; const id = b.dataset.g; off.has(id) ? off.delete(id) : off.add(id); apply(); if (!want && !off.has(id)) start(); };
$("#speed").oninput = (e) => { speed = Number(e.target.value); if (Math.abs(speed - 1) < .035) speed = 1; apply(); };
$("#dice").onclick = () => {
    const was = mood; do mood = pick(MOODS).id; while (mood === was); speed = Math.round((.7 + Math.random() * .75) * 100) / 100; off = new Set();
    // now and then something sits out, but never more than half the band
    for (const g of groups) if ((g.id === "battle" ? Math.random() < .6 : Math.random() < .2) && off.size < Math.floor(groups.length / 2)) off.add(g.id);
    apply(); if (!want) start();
};
$("#reset").onclick = () => { if (cur.slot && getGameSongOverride(cur.slot)) { setGameSong(cur.slot, null); toast(`${cur.game} has its own song again.`); } mood = ""; speed = 1; off = new Set(groups.some((g) => g.id === "battle") && groups.length > 1 ? ["battle"] : []); apply(); };
$("#share").onclick = async () => { const url = location.href; if (navigator.share && matchMedia("(pointer: coarse)").matches) { try { await navigator.share({ title: cur.title, url }); } catch { /* closed */ } return; } try { await navigator.clipboard.writeText(url); toast("Link copied. Whoever opens it hears your version."); } catch { toast("Copy the address of this page. It holds your version."); } };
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
addEventListener("keydown", (e) => { if (!cur || e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === "Escape") location.hash = ""; else if (e.code === "Space" && !e.target.closest("button,a")) { e.preventDefault(); toggle(); } });
document.addEventListener("visibilitychange", () => { if (document.hidden && matchMedia("(pointer: coarse)").matches && want) toggle(); });

// ---------- start ----------
const route = () => { const [id, m, sp, o] = decodeURIComponent(location.hash.slice(1)).split("/"); if (id) open(id, m === "original" ? "" : m, sp, m == null ? null : o ?? ""); else shut(); };
await songs(); wall();
try { if (Object.keys(JSON.parse(localStorage.getItem("olid-music:mysongs") || "{}")).length) $(".mine").hidden = false; } catch { /* blocked */ }
const q = new URLSearchParams(location.search).get("game"); // the Music button in a game links here
if (q && !location.hash) history.replaceState(null, "", location.pathname + "#" + q);
addEventListener("hashchange", route); route();
