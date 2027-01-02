// How the notes look (roll.js works out what is where), and the colours of each song, which come from its game's picture.
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), TAU = Math.PI * 2;

// the ground, and a colour for each instrument in order
export const COLOURS = {
    "/stillwater/index.html": ["#0c191b", "#e4ffdd", "#8fbf96", "#5f9a78", "#c3dcb4", "#7cae9f", "#a9c48a"],
    "/worm-hole/index.html": ["#020702", "#39ff4a", "#f4fff2", "#12b32a", "#a6ff8a", "#5bd08a", "#c9e86a"],
    "/balance-game/index.html": ["#24305a", "#ffd84f", "#f7a3b5", "#9ad7e3", "#b3d68c", "#ffffff", "#f0a064"],
    "/farm-frenzy/index.html": ["#16331b", "#ffd23e", "#37b0f5", "#8fdc5a", "#ffffff", "#f07f45", "#f5b7c4"],
    "/galaxy-explorer/index.html": ["#0b0b10", "#eadcc4", "#d78b4e", "#a7b4c8", "#b8603a", "#f2b98a", "#7f93b5"],
    "/niceland/index.html": ["#1c2a1a", "#f2efe6", "#93c45a", "#e08a58", "#9db9cc", "#cdbb7c", "#6fa39a"],
    "/deepwood/index.html": ["#0f1d0d", "#ff7428", "#a5e04b", "#dcd6bd", "#56b04a", "#f0e07a", "#b9764a"],
    "/simulations/Falling_Sand/falling_sand.html": ["#11121e", "#ff9431", "#3fb4c2", "#e6c483", "#e8557c", "#5fd873", "#8fb0ff"],
    "/valley/index.html": ["#271a22", "#ffb070", "#e5484d", "#f3dcae", "#a9a6c4", "#c2b455", "#e08660"],
    "/tallow/index.html": ["#1a0f25", "#f9a13c", "#93cbd4", "#d75f68", "#a3c05a", "#efe2c6", "#a779cf"],
    "/zelda-game/index.html": ["#143720", "#ff9a4d", "#67cbe3", "#ffe14d", "#f27ab0", "#ffffff", "#b3de77"],
};
export const GROUND = ["#1d1a2b", "#ffb070", "#8fd0c8", "#f3dcae", "#e5656d", "#b7c95f", "#a9a6c4"];

const bar = (g, x0, x1, y, hh) => { const w = Math.max(3, x1 - x0 - 1.5); g.beginPath(); g.roundRect(x0, y - hh / 2, w, hh, Math.min(4, hh / 3, w / 3)); g.fill(); };

export function paint(o) {
    const { g, bits } = o; g.fillStyle = "#ffffff";
    for (const b of o.grid) { g.globalAlpha = b.bar ? .2 : .05; g.fillRect(b.x - .5, 0, 1, o.h); }
    for (const l of o.lines) { g.globalAlpha = l.home ? .15 : .055; g.fillRect(0, l.y - .5, o.w, 1); }
    // with all the instruments showing, each has a row of its own, beside its name
    for (const l of o.lanes) { if (l.hov) { g.globalAlpha = .08; g.fillRect(0, l.y, o.w, l.h); } if (l.y) { g.globalAlpha = .16; g.fillRect(0, l.y - .5, o.w, 1); } }
    if (o.rows) { g.textBaseline = "middle"; g.font = "700 15px 'Nunito V', sans-serif"; o.rows.forEach((t, i) => { if (i) { g.globalAlpha = .12; g.fillRect(0, o.mid + i * o.dh, o.w, 1); } g.globalAlpha = .7; g.fillText(t, 4, o.mid + i * o.dh + 14); }); }
    for (const n of o.list) {
        const hh = n.hh + n.grow * 6 + (n.hov ? 3 : 0), x1 = n.dr ? n.x0 + Math.min(o.cw * .8, Math.max(hh, 5)) : n.x1, gone = o.head != null && n.since >= 0; g.fillStyle = n.c;
        // what has been played is dimmed, and what sounds now burns where the line crosses it
        g.globalAlpha = n.off ? .14 : gone && !(n.dr && n.lit) ? .4 : 1; if (n.dr && n.lit && !n.off) g.fillStyle = "#fff"; bar(g, n.x0, x1, n.y, hh); if (n.off || !gone) continue;
        if (!n.dr && n.lit && o.hx < x1) { g.save(); g.beginPath(); g.rect(o.hx, 0, x1 - o.hx + 2, o.h); g.clip(); g.globalAlpha = 1; bar(g, n.x0, x1, n.y, hh); g.restore(); g.globalAlpha = 1; g.fillStyle = "#fff"; g.beginPath(); g.arc(o.hx, n.y, clamp(hh * .3, 2.5, 5) + n.hit * 2, 0, TAU); g.fill(); }
        if (n.lit && !o.calm && n.since < .25 && bits.length < 120) for (let i = 0; i < 2; i++) { const v = 30 + Math.random() * 70, d = -Math.PI / 2 + (Math.random() - .65) * 2; bits.push({ x: o.hx, y: n.y, vx: Math.cos(d) * v, vy: Math.sin(d) * v, l: 1, c: n.c }); }
    }
    // where a note would land
    if (o.ghost) { const q = o.ghost; g.globalAlpha = .35; g.fillStyle = q.c; bar(g, q.x0, q.dr ? q.x0 + Math.min(o.cw * .8, q.hh) : q.x1, q.y, q.hh); }
    for (let i = bits.length - 1; i >= 0; i--) { const b = bits[i]; b.l -= o.dt * 1.9; if (b.l <= 0) { bits.splice(i, 1); continue; } b.vy += 170 * o.dt; b.x += b.vx * o.dt; b.y += b.vy * o.dt; g.globalAlpha = b.l; g.fillStyle = b.c; g.fillRect(b.x, b.y, 2, 2); }
    if (o.hx != null) { g.globalAlpha = .8; g.fillStyle = "#fff"; g.fillRect(o.hx - .75, 0, 1.5, o.h); }
    return bits.length > 0;
}
