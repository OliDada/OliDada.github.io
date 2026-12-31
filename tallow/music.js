// Tallow: music. Every song was made in the Studio's format and opens there (/music/, Open). Each region's song has
// parts whose names start with "Battle": they are silent until a fight begins, then join in on the beat.
// If a visitor has put their own song in Tallow from the Studio, it plays in the first region.
// Like the other games, the site's Music button turns it on and off, and the choice is remembered.
import { createPlayer, loadGameSong, normalizeSong } from "/music/player.js";
import { decodeShare } from "/music/share.js";

const S = "/music/songs/tallow-";
const URLS = {
    1: S + "1-forty-one-sheep.json", 2: S + "2-the-birds-stopped.json", 3: S + "3-a-church-under-there.json",
    4: S + "4-nobody-is-at-home.json", 5: S + "5-do-not-look.json", 6: S + "6-forty-two-sheep.json",
    7: S + "7-carried-over.json", 8: S + "8-the-last-name.json",
    // the big fights: early ones, late ones, the great candle, and what was in it
    boss: S + "boss.json", boss2: S + "boss-2.json", last: S + "the-last-one.json", flame: S + "what-was-burning.json",
    // before, between and after
    title: S + "title.json", village: S + "village.json", prologue: S + "prologue.json",
    out: S + "very-quiet.json", dawn: S + "dawn.json", years: S + "a-year.json", lost: S + "they-will-ask-again.json",
};
const QUICK = new Set(["boss", "boss2", "last", "flame"]), SLOW = new Set(["out", "lost", "years"]);
const phone = matchMedia("(pointer:coarse)").matches;
// a phone gets smaller sections: two players on a part instead of four
const small = (s) => { if (phone && s) for (const i of Object.values(s.instruments)) if (i.unison > 2) i.unison = 2; return s; };
const MUTE_KEY = "olid-music:game-muted", LOUD = 0.5;
const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* blocked */ } },
};
// what the menu asked for before this file had loaded
let vol = window.tallowVol_ ?? 1, hush = false; // the slider in the settings, and whether a menu is open
const level = () => music.setVolume(LOUD * vol * (hush ? 0.4 : 1));
const music = createPlayer({ volume: LOUD * vol });
const songs = {};
let on = store.get(MUTE_KEY) !== "1", gestured = false, want = 1, playing = null, fighting = false, busy = false;

const load = (k) => songs[k] ??= (async () => {
    if (k === 1) {
        const code = new URLSearchParams(location.search).get("music");
        try { if (code) return normalizeSong(JSON.parse(await decodeShare(code))); } catch { /* broken link */ }
    }
    return loadGameSong(k === 1 ? "tallow" : `tallow-${k}`, URLS[k]);
})().then(small).catch(() => null);

const parts = (song) => (fighting ? [] : Object.keys(song.instruments).filter((n) => n.startsWith("Battle")));
const report = async () => {
    if (window.parent === window) return;
    const s = await load(1);
    window.parent.postMessage({ type: "olid-music", slot: "tallow", title: s?.title || "Tallow", on }, location.origin);
};
async function apply() {
    if (!on || document.hidden || !gestured) { if (music.context?.state === "running") music.context.suspend(); return; }
    if (busy) return;
    if (playing !== want) {
        busy = true;
        const k = want, song = await load(k), quick = QUICK.has(k), slow = SLOW.has(k);
        busy = false;
        if (k !== want || !on || document.hidden) return apply();
        playing = k;
        if (!song) return;
        music.setMix({ muted: parts(song) });
        await music.play(song, { loop: k !== "dawn" && k !== "years", fadeIn: quick ? 0.05 : k === "dawn" ? 0.4 : 2.2, fadeOut: quick ? 0.5 : slow ? 1.2 : 2 });
    } else if (music.context?.state !== "running") music.context?.resume();
}
const api = {
    get on() { return on; },
    region(n) { want = n; load(n); if (n < 8) setTimeout(() => load(n + 1), 4000); load(P?.floor > 3 ? "boss2" : "boss"); if (P && P.floor >= P.limit - 1) { load("last"); setTimeout(() => load("flame"), 6000); } apply(); },
    // v: true for the last fight of the road, "last" or "flame" for its parts
    boss(v) { want = v === true ? "boss2" : v || (P?.floor > 3 ? "boss2" : "boss"); apply(); },
    // title, village, prologue, out, dawn, years, lost
    song(k) { want = k; hush = false; level(); if (k === "out") { load("dawn"); load("years"); } apply(); },
    async fight(v) { if (v === fighting) return; fighting = v; const s = music.song; if (s) music.setMix({ muted: parts(s) }); },
    quiet(v) { hush = !!v; level(); },
    volume(v) { vol = v; level(); },
    toggle(v = !on) { on = v; gestured = true; store.set(MUTE_KEY, on ? null : "1"); apply(); report(); },
};
window.tallowMusic = api;
for (const type of ["pointerdown", "pointerup", "touchend", "click", "keydown"]) {
    addEventListener(type, () => { if (gestured && music.context?.state === "running") return; gestured = true; apply(); }, { capture: true, passive: true });
}
document.addEventListener("visibilitychange", apply);
addEventListener("message", (e) => { if (e.source === window.parent && e.data?.type === "olid-music:toggle") api.toggle(); });
// the game may already have moved on while this was loading
try { if (window.tallowSong_) api.song(window.tallowSong_); else if (P) api.region(TH.song); } catch { /* not started yet */ }
report();
