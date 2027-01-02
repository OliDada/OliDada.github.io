// The moods, and what one does to a song. Used by the Studio (play.js) and its corner of the front page (styles/main.js).
import { normalizeSong, withDefaults } from "./player.js";
import { findPreset, remapNote, roleOf, kitDrum, STYLES } from "./presets.js";

// a mood is a scale and a set of sounds
export const MOODS = [
    { id: "", name: "Original", what: "" },
    { id: "arcade", gain: .85, name: "Arcade", what: "Old games machine", scale: "major", style: "chip" },
    { id: "cosy", gain: .62, name: "Cosy", what: "Soft and lazy", scale: "dorian", style: "lofi" },
    { id: "dreamy", gain: .7, name: "Dreamy", what: "Bells, far away", scale: "lydian", style: "dreamy" },
    { id: "neon", gain: 1.9, name: "Neon", what: "Eighties synths", scale: "minor", style: "synth" },
    { id: "fairytale", name: "Fairytale", what: "Flute and strings", scale: "mixolydian", style: "fairy" },
    { id: "sad", name: "Sad", what: "Flute, minor key", scale: "minor", style: "fairy" },
    { id: "spooky", gain: .65, name: "Spooky", what: "Bells gone wrong", scale: "harmonic", style: "dreamy" },
];

// the original song in another mood and at another speed; the original is left alone
export function remix(orig, mood = "", speed = 1) {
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
