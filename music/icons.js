// The instruments, as flat pictures: one tile in the instrument's colour with a dark drawing on it.
// Which drawing depends on the sound, so a change of sound can be seen. (band.js, the monsters, is no longer used.)
//
// Class names the Studio animates: .bob .squash .mouth

const INK = "#1d1a2b";
const s = (d, w = 3.4) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const f = (d) => `<path d="${d}" fill="${INK}"/>`;
const hole = (d) => `<path d="${d}" fill="var(--c)"/>`;
const dot = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/>`;

const ART = {
    piano: f("M12 15h40a3 3 0 0 1 3 3v28a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3V18a3 3 0 0 1 3-3z") + hole("M13.5 19h6v26h-6zM24 36h-2V19h0zM22.5 37h6v8h-6zM31 37h6v8h-6zM40 37h2v-18h0zM44.5 19h6v26h-6zM27.5 19h2v15h-2zM34 19h2v15h-2z"),
    epiano: s("M10 24h44v13H10zM16 37l-4 14M48 37l4 14") + [17, 24, 31, 38, 45].map((x) => s(`M${x} 30v7`, 2.6)).join(""),
    organ: [[13, 26], [22, 18], [31, 12], [40, 18], [49, 26]].map(([x, y]) => f(`M${x - 3} ${y}h7v${47 - y}l-3.5 5l-3.5-5z`)).join(""),
    bell: f("M32 11c-9 0-13 7-13 16 0 9-3 12-6 16h38c-3-4-6-7-6-16 0-9-4-16-13-16z") + dot(32, 49, 4.5),
    box: s("M11 29h42v22H11zM15 29l5-12h24l5 12") + dot(22, 40, 2.4) + dot(32, 36, 2.4) + dot(42, 42, 2.4),
    square: s("M8 42V23h12v19h12V23h12v19h12V23", 4.4),
    saw: s("M8 42l16-20v20l16-20v20l16-20v20", 4.4),
    sine: s("M8 32c6-16 14-16 20 0s14 16 20 0c2-5 4-8 7-10", 4.8),
    flute: s("M11 50L52 14", 7.5) + `<g fill="var(--c)"><circle cx="25" cy="37.7" r="1.9"/><circle cx="32" cy="31.6" r="1.9"/><circle cx="39" cy="25.5" r="1.9"/></g>`,
    harp: s("M16 50C14 30 18 15 30 13c9 0 12 6 20 4v33z") + s("M24 46V22M32 46V20M40 46V23", 2.4),
    cloud: f("M19 46a10 10 0 0 1-1-20 14 14 0 0 1 27-2 11 11 0 0 1 1 22z"),
    glass: s("M19 13h26l-3 15a10 10 0 0 1-20 0zM32 38v12M22 51h20"),
    violin: f("M32 24c-8 0-11 4-10 9 1 3 3 3 2 6-4 9 1 14 8 14s12-5 8-14c-1-3 1-3 2-6 1-5-2-9-10-9z") + s("M32 24V9", 4.4) + s("M28 11h8", 2.8) + `<path d="M32 34v12" stroke="var(--c)" stroke-width="2.4" stroke-linecap="round"/>`,
    choir: f("M20 27a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM44 27a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM9 49c0-12 4-18 11-18 5 0 8 3 9.5 8-1 3-1.5 6-1.5 10zM36 49c0-4-.5-7-1.5-10 1.5-5 4.5-8 9.5-8 7 0 11 6 11 18z"),
    bass: f("M27 31c-7-1-16 3-16 12 0 8 7 12 14 10 7-1 12-7 11-14-1-4-4-7-9-8z") + s("M30 36L50 13", 4.8) + s("M46 11l8 6", 3.2),
    sub: f("M11 25h8l13-11v36L19 39h-8z") + s("M39 24c4 5 4 11 0 16M46 18c8 9 8 19 0 28"),
    wind: s("M9 25h29c9 0 8-12 0-11M9 34h40c9 0 8 13 0 12M9 43h20c7 0 7 9 1 9", 4),
    horn: f("M12 27h20c8 0 13-4 20-13v36c-7-9-12-13-20-13H12z") + s("M10 25v14", 4.4) + s("M22 37v9h9v-9", 3),
    bolt: f("M37 8L15 36h14l-4 20 24-30H35z"),
    drum: f("M10 27h44v17c0 5-10 9-22 9s-22-4-22-9z") + `<ellipse cx="32" cy="27" rx="22" ry="7.5" fill="var(--c)" stroke="${INK}" stroke-width="3.4"/>` + s("M38 24L54 11M26 24L10 11"),
    chords: [[12, 38], [23, 24], [34, 31], [45, 17]].map(([x, y]) => `<rect x="${x}" y="${y}" width="8" height="${49 - y}" rx="2.5" fill="${INK}"/>`).join(""),
};
const BY_SOUND = {
    "Piano": "piano", "Electric Piano": "epiano", "Organ": "organ", "Bell": "bell", "Music Box": "box",
    "Chip Lead": "square", "Saw Lead": "saw", "Soft Lead": "sine", "Flute": "flute", "Pluck": "harp",
    "Warm Pad": "cloud", "Glass Pad": "glass", "Strings": "violin", "Choir": "choir",
    "Sub Bass": "sub", "Synth Bass": "saw", "Chip Bass": "square", "Pluck Bass": "bass", "Wind": "wind", "Laser": "bolt",
};
// the games' own instruments, by what their name says
const LIKE = [[/violin|fiddle|cello|bow|viola|string|marcato|swell/i, "violin"], [/harp|lyre|cembalo|dulcimer/i, "harp"], [/guitar|pizz|lute|pluck/i, "bass"],
    [/flute|oboe|clarinet|whistle|pipe/i, "flute"], [/brass|horn|trumpet/i, "horn"], [/bell|toll|chime/i, "bell"], [/box|celesta/i, "box"],
    [/choir|chant|voice/i, "choir"], [/glass/i, "glass"], [/organ|squeeze/i, "organ"], [/timp|skin|drum/i, "drum"], [/wind|^air/i, "wind"], [/piano/i, "piano"], [/bass/i, "bass"]];
const BY_ROLE = { lead: "sine", keys: "piano", pad: "cloud", bass: "bass", drum: "drum", chords: "chords" };

export function instrument(role, { preset } = {}) {
    const art = ART[role === "drum" || role === "chords" ? role : BY_SOUND[preset] ?? LIKE.find(([re]) => re.test(preset ?? ""))?.[1] ?? BY_ROLE[role] ?? "sine"];
    return `<svg class="instr" viewBox="0 0 64 64" aria-hidden="true"><g class="bob"><g class="squash"><rect x="1" y="1" width="62" height="62" rx="17" fill="var(--c)"/>${art}<g class="mouth"></g></g></g></svg>`;
}
