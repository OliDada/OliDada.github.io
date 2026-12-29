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
    boss: S + "boss.json", last: S + "the-last-one.json",
};
const MUTE_KEY = "olid-music:game-muted", LOUD = 0.5;
const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* blocked */ } },
};
const music = createPlayer({ volume: LOUD });
const songs = {};
let on = store.get(MUTE_KEY) !== "1", gestured = false, want = 1, playing = null, fighting = false, busy = false;

const load = (k) => songs[k] ??= (async () => {
    if (k === 1) {
        const code = new URLSearchParams(location.search).get("music");
        try { if (code) return normalizeSong(JSON.parse(await decodeShare(code))); } catch { /* broken link */ }
    }
    return loadGameSong(k === 1 ? "tallow" : `tallow-${k}`, URLS[k]);
})().catch(() => null);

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
        const k = want, song = await load(k), quick = k === "boss" || k === "last";
        busy = false;
        if (k !== want || !on || document.hidden) return apply();
        playing = k;
        if (!song) return;
        music.setMix({ muted: parts(song) });
        await music.play(song, { loop: true, fadeIn: quick ? 0.05 : 2.5, fadeOut: quick ? 0.5 : 2.2 });
    } else if (music.context?.state !== "running") music.context?.resume();
}
const api = {
    get on() { return on; },
    region(n) { want = n; load(n); if (n < (P?.limit || 6)) setTimeout(() => load(n + 1), 4000); load(n < 6 ? "boss" : "last"); apply(); },
    boss(last) { want = last ? "last" : "boss"; apply(); },
    async fight(v) { if (v === fighting) return; fighting = v; const s = music.song; if (s) music.setMix({ muted: parts(s) }); },
    quiet(v) { music.setVolume(v ? LOUD * 0.4 : LOUD); },
    toggle(v = !on) { on = v; gestured = true; store.set(MUTE_KEY, on ? null : "1"); apply(); report(); },
};
window.tallowMusic = api;
for (const type of ["pointerdown", "pointerup", "touchend", "click", "keydown"]) {
    addEventListener(type, () => { if (gestured && music.context?.state === "running") return; gestured = true; apply(); }, { capture: true, passive: true });
}
document.addEventListener("visibilitychange", apply);
addEventListener("message", (e) => { if (e.source === window.parent && e.data?.type === "olid-music:toggle") api.toggle(); });
// the game may already have moved on while this was loading
try { if (P) api.region(TH.song); } catch { /* not started yet */ }
report();
