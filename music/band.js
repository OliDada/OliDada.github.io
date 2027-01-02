// The band: five odd monsters, drawn as small SVGs. Each is built around how it plays, and the number of eyes tells them apart:
//   lead → one huge eye on a long neck. A diva, in platform boots
//   keys → two eyes on stalks that look at different things, and too many arms, one of them always holding coffee
//   pad  → a pile of hair with something shy inside it
//   bass → a slab with tiny eyes, a big jaw, and a small bird asleep on its head
//   drum → three eyes, mostly teeth, hair that stands on end
// What they hold follows the sound (preset or drum kit), their expression follows the song's mood, and the whole band
// dresses for the song's style. Two singers in one song do not look the same: look.seed picks hair, markings and so on.
//
// Class names the Studio animates: .bob .squash .mouth .pupil .eyes .lids .ears .flair .stick-l .stick-r

const INK = "#1a1322";
const BONE = "#fff3d9";
const MOUTH = "#3a0f24";
const TONGUE = "#ff6f6a";

const MOOD_OF = {
    major: "happy", pentatonic: "happy", mixolydian: "sunny", lydian: "dreamy", dorian: "cool", blues: "cool",
    minorPentatonic: "cool", minor: "sad", harmonic: "spooky", phrygian: "spooky",
};
// what a mood does to an eye: how much the upper and the lower lid cover, how the upper one tilts (outer end down is
// sad), the size of the pupil, and where it looks (parts of the eye's radius)
const EYES = {
    happy: [.1, 0, 0, 1, .12, .1], sunny: [0, .3, 0, 1.1, 0, -.1], dreamy: [.34, 0, 6, 1.2, .1, -.28],
    cool: [.5, .04, 0, .95, .3, .12], sad: [.3, 0, 20, 1.05, -.05, .34], spooky: [0, 0, 0, .5, 0, 0],
};
const n = (v) => Math.round(v * 100) / 100;
const O = `stroke="${INK}" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"`; // the ink line round things
const shape = (d, fill = "var(--c)", more = "") => `<path d="${d}" fill="${fill}" ${O} ${more}/>`;
const line = (d, w = 1.3, c = INK) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
// an arm, a leg or a neck: a thick line with ink round it
const limb = (d, w, c = "var(--c)") => line(d, w + 2.6) + line(d, w, c);
const dot = (x, y, r, fill, more = "") => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}" ${more}/>`;
const hand = (x, y, r = 3) => dot(x, y, r, "var(--c)", O);

// An eye with real lids. o.shadow: colour of the upper lid. side: -1 left, 1 right, 0 alone in the middle
function eye(x, y, r, mood, side, o = {}) {
    const [up, low, tilt, size, dx, dy] = EYES[mood] ?? EYES.happy, pr = r * (o.pupil ?? .46) * size;
    const px = x + r * (dx + (o.dx ?? 0)), py = y + r * (dy + (o.dy ?? 0));
    const lid = (f, turn, fill) => {
        if (f <= 0) return "";
        const R = r + .2, h = R * (1 - 2 * f), w = Math.sqrt(R * R - h * h);
        return `<g transform="translate(${x} ${y}) rotate(${n(turn)})"><path d="M${n(-w)} ${n(-h)}A${n(R)} ${n(R)} 0 ${h < 0 ? 1 : 0} 1 ${n(w)} ${n(-h)}Z" fill="${fill}" ${O}/></g>`;
    };
    return dot(x, y, r, o.white ?? BONE, O) + `<g class="pupil">${dot(px, py, pr, INK)}${dot(px + pr * .35, py - pr * .4, pr * .28, "#fff")}</g>`
        + lid(up + (o.up ?? 0), side ? side * tilt : 0, o.shadow ?? "var(--c)") + lid(low, 180, "var(--c)");
}
const asleep = (eyes) => `<g class="lids">${eyes.map(([x, y, r]) => dot(x, y, r, "var(--c)", O) + line(`M${n(x - r * .8)} ${n(y + r * .15)}q${n(r * .8)} ${n(r * .7)} ${n(r * 1.6)} 0`, 1.5)).join("")}</g>`;
const tear = (x, y) => `<path class="tear" d="M${x} ${y}q2.6 3.8 0 5.400q-2.6-1.6 0-5.400z" fill="#8fd3ff" stroke="${INK}" stroke-width=".9"/>`;

// A mouth that opens when they play. w: half its width, teeth: pointed ones along the top
function mouth(x, y, w, mood, teeth = 0) {
    const open = { happy: .75, sunny: 1.15, dreamy: .45, cool: .3, sad: .4, spooky: .8 }[mood] ?? .7, h = w * open, q = 2 * w / (teeth || 1);
    if (mood === "sad") return `<g class="mouth">${shape(`M${n(x - w * .8)} ${n(y + h + 1)}Q${x} ${n(y - h - 1.5)} ${n(x + w * .8)} ${n(y + h + 1)}Q${x} ${n(y + h * .4)} ${n(x - w * .8)} ${n(y + h + 1)}Z`, MOUTH)}</g>`;
    if (mood === "spooky") return `<g class="mouth"><ellipse cx="${x}" cy="${n(y + h * .6)}" rx="${n(w * .62)}" ry="${n(h)}" fill="${MOUTH}" ${O}/></g>`;
    const tilt = mood === "cool" ? -w * .35 : 0;
    return `<g class="mouth">${shape(`M${n(x - w)} ${y}Q${x} ${n(y + 1)} ${n(x + w)} ${n(y + tilt)}Q${n(x + w * .7)} ${n(y + h * 1.9)} ${x} ${n(y + h * 1.9)}Q${n(x - w * .7)} ${n(y + h * 1.9)} ${n(x - w)} ${y}Z`, MOUTH)}`
        + (h > 2.4 ? `<ellipse cx="${n(x + w * .1)}" cy="${n(y + h * 1.45)}" rx="${n(w * .42)}" ry="${n(h * .32)}" fill="${TONGUE}"/>` : "")
        + (teeth ? `<path d="M${n(x - w * .9)} ${n(y + .3)}${Array.from({ length: teeth }, () => `l${n(q * .45)} ${n(Math.min(3, h * .8))}l${n(q * .45)} ${n(-Math.min(3, h * .8))}`).join("")}z" fill="${BONE}"/>` : "") + `</g>`;
}

// ----- the five characters. v: 0, 1 or 2, which of its looks this one has. shade(d): a printed shadow inside outline d -----
const SPECIES = {
    lead(mood, v, look, shade) {
        const hair = [
            `<path class="tint" d="M25 0C17-3 16-11 22-14C21-10 24-8 27-8C25-14 30-18 36-16C32-13 34-10 37-8C40-12 46-11 47-6C43-7 42-3 41 0Z" fill="var(--c)" ${O}/>`,
            `<path class="tint" d="M27 0C22-4 12-4 8 4C6 10 9 14 6 19C12 19 16 14 16 8C18 4 24 4 29 4ZM38-2C34-10 24-12 19-8C26-8 28-4 29 1Z" fill="var(--c)" ${O}/>`,
            line("M28-2C26-9 22-10 20-14M39-2C42-9 46-9 47-14", 1.7) + dot(20, -14.5, 3, "#ffe14d", O) + dot(47.5, -14.5, 3, "#ffe14d", O),
        ][v];
        const body = "M21 50C16 43 22 37 26 31C29 26 29 21 28 15L40 15C39 21 40 26 42 31C46 37 50 43 45 50C40 54 26 54 21 50Z";
        const head = "M17 9C16 1 24-3 33-3C43-3 52 1 51 9C50 17 43 20 34 20C25 20 18 17 17 9Z";
        const marks = [line("M29 24q5 2 10 0M27.500 29q6.500 2.5 13 0M25 34q9 3 17 0", 1.6), dot(28, 41, 1.6, INK) + dot(34, 45, 2, INK) + dot(39, 39, 1.3, INK) + dot(33, 35, 1.2, INK), line("M33 22v22M37 23v18M29.500 27v14", 1.1)][v];
        const E = [34, 2, 8.4];
        return {
            hx: 34, top: -4, hat: .8, above: -13, visor: [24, -3.5, 20, 10],
            back: limb("M28 50L27 57", 3.2) + limb("M39 50L40 57", 3.2) + shape("M20 61C20 57 24 55 30 56V61Z", "#ff3d7f") + shape("M37 61V56C43 55 47 57 47 61Z", "#ff3d7f") + limb("M23 39C13 39 12 47 20 48", 3) ,
            body: `<g class="flair">${hair}</g>${shape(body)}${shade(body)}<g opacity=".55">${marks}</g>${shape(head)}${shade(head)}
                ${shape("M21 36q3 4 6 1q3 4 7 1q4 3 7 0q3 2 6-1q1 5-3 6q-4 3-7 0q-4 3-7 0q-4 2-6-1q-4-1-3-6z", "#ffe14d")}`,
            face: `<g class="eyes">${eye(...E, mood, 0, { shadow: "#4b2fd0", up: .12 })}${line("M26.500-1.500l-3.200-2.200M28-4l-2.400-3M41.500-1.500l3.200-2.200M40-4l2.400-3", 1.5)}</g>${asleep([E])}
                ${mood === "sad" ? tear(41, 7) : ""}${mouth(34, 12.4, 6.6, mood)}`,
        };
    },
    keys(mood, v, look, shade) {
        const body = "M15 60C13 44 13 27 24 23C29 21 36 21 41 23C51 27 51 44 49 60Z";
        const A = [[20, 10, 6.6], [18, 12, 6.6], [22, 7, 6]][v], B = [[43, 4, 5.4], [44, 9, 6.6], [44, 12, 7]][v];
        const marks = [dot(20, 31, 1.7, INK) + dot(44, 29, 2, INK) + dot(41, 34, 1.1, INK) + dot(23.5, 27.5, 1, INK), line("M18 30q3-2 5 0M41 28q3-2 5 0M17.500 34q3-2 5 0M42 32.500q3-2 5 0", 1.3), line("M26 25v4M32 23v4M38 25v4", 1.7)][v];
        return {
            hx: 32, top: 21.5, hat: .95, above: -4, visor: [A[0] - 7, Math.min(A[1], B[1]) - 4, B[0] - A[0] + 14, Math.abs(A[1] - B[1]) + 9],
            back: limb("M18 36C6 38 3 32 5 25", 3.2) + `<g class="mug">${line("M2 19q-4 .5-3 4q1 2.500 4 1.5", 2.6)}${shape("M1.500 16h8.500l-.8 9h-7z", BONE)}${line("M4 13q-1.500-2 0-3.500t0-3.5M7.500 13q-1.500-2 0-3.500", 1, "#ffffff88")}</g>${hand(6, 26, 2.8)}`
                + limb("M46 36C58 39 61 31 59 24", 3.2) + shape("M57 10l3.200.4l-1.600 15l-3.200-.4z", "#ffc23d") + shape("M57 10l2-4l1.200 4.400z", BONE) + hand(58.5, 23, 2.8),
            body: `<g class="flair">${limb(`M26 26C25 20 ${A[0]} 20 ${A[0]} ${A[1]}`, 4)}${limb(`M38 26C39 18 ${B[0]} 18 ${B[0]} ${B[1]}`, 4)}</g>${shape(body)}${shade(body)}<g opacity=".55">${marks}</g>`,
            face: `<g class="eyes">${eye(...A, mood, -1, { dx: -.12, dy: .12 })}${eye(...B, mood, 1, { dx: .2, dy: -.05 })}</g>${asleep([A, B])}
                ${mood === "sad" ? tear(A[0] + 3, A[1] + 5) : ""}${mouth(32, 31.5, 5.4, mood)}
                ${shape("M32 43l-7-3.500v7zM32 43l7-3.500v7z", "#ff3d5a")}${dot(32, 43, 1.7, "#ff3d5a", O)}`,
        };
    },
    pad(mood, v, look, shade) {
        const top = ["M32 3C28-2 31-7 36-6", "M30 3C24 0 24-7 29-9M34 3C36-2 41-3 44-6", "M26 5C20 2 19-3 22-6M32 3C31-2 33-6 32-9M39 5C43 2 45-3 42-6"][v];
        const body = "M32 2C48 2 54 14 55 28C56 38 60 46 62 57C58 59 55 57 53 54C53 59 48 61 45 56C43 61 37 62 35 57C33 62 27 62 26 57C23 61 17 61 16 56C13 60 8 59 9 54C7 57 4 58 2 56C6 46 8 38 9 28C10 14 16 2 32 2Z";
        const glow = "#ffe36e", s = { spooky: .6, dreamy: 1.2, sad: .95 }[mood] ?? 1, peep = (x, i) => {
            const c = `<circle cx="${x}" cy="28" r="${n(4.1 * s)}" fill="${glow}"/><circle class="pupil" cx="${x + .5}" cy="${mood === "dreamy" ? 26.6 : 28.6}" r="${n(1.9 * s)}" fill="${INK}"/>`, cut = (d) => `<path d="${d}" fill="#150d20"/>`;
            if (mood === "cool") return c + cut(`M${x - 6} 22h12v5.400h-12z`); if (mood === "sunny") return c + cut(`M${x - 6} 30.500q6-3.500 12 0v4h-12z`);
            if (mood === "sad") return c + cut(i ? `M${x - 6} 21h12v8z` : `M${x + 6} 21h-12v8z`); return c; };
        return {
            hx: 32, top: 4, hat: 1, above: -6, visor: [16, 23, 32, 10],
            back: "",
            body: `<g class="flair">${limb(top, 2.6)}</g>${shape(body)}${shade(body)}
                <g opacity=".5">${line("M14 44q-1 6-4 10M21 45q0 6-3 10M43 45q0 6 2 10M50 43q1 6 4 10M30 46q0 6-2 9M36 46q0 5 2 9M14 20q-1 4-1 8M50 19q2 4 2 9", 1.2)}</g>
                <path d="M15 28C15 19 23 17 32 17C41 17 49 19 49 28C49 37 41 40 32 40C23 40 15 37 15 28Z" fill="#150d20" ${O}/>`,
            face: `<g class="eyes">${peep(24.5, 0)}${peep(39.5, 1)}</g><g class="lids">${line("M21 29q3.500 2.400 7 0M36 29q3.500 2.400 7 0", 1.6, glow)}</g>
                <ellipse class="mouth" cx="32" cy="35.2" rx="${mood === "sunny" ? 3 : 2}" ry="${mood === "spooky" ? 2 : 1.1}" fill="#ff8a5c"/>
                ${shape(["M13 24C14 12 24 9 32 9C41 9 50 12 51 24C48 23 46 20 45 18C44 23 40 24 38 19C36 24 32 24 31 19C29 25 25 24 24 19C22 23 18 25 13 24Z", "M13 25C13 12 24 9 32 9C42 9 50 12 51 22C45 23 41 20 39 18C38 23 33 27 29 25C31 23 30 20 29 19C27 26 19 29 13 25Z", "M13 23C14 12 24 9 32 9C40 9 50 12 51 23C47 24 41 22 33 15C28 22 20 25 13 23Z"][v], "var(--c)")}
                ${hand(12, 42, 3.4)}${hand(52, 42, 3.4)}${mood === "sad" ? tear(43, 33) : ""}`,
        };
    },
    bass(mood, v, look, shade) {
        const body = ["M2 60C0 42 1 25 9 20C18 15 40 15 51 19C61 23 64 42 62 60Z", "M3 60C0 46 6 22 15 17C24 13 36 14 44 16C57 20 64 42 62 60Z", "M2 60C2 44 2 24 6 19C16 16 46 15 57 18C62 24 62 44 62 60Z"][v];
        const top = [17, 15, 17][v], horn = [
            shape("M9 21C3 18 2 12 4 8C7 11 11 13 15 17Z", BONE) + shape("M52 20C59 17 61 11 59 7C56 10 51 12 47 17Z", BONE),
            shape("M13 20C6 20 2 24 2 29C7 30 11 27 14 24Z") + shape("M49 19C57 19 62 23 62 28C57 29 52 27 49 24Z"),
            shape("M8 20l2-7l4 6l4-8l3 7Z", "var(--c)") + shape("M43 17l4-7l3 8l4-6l2 8Z", "var(--c)"),
        ][v];
        const marks = [line("M50 30l6 5M56 30l-6 5", 1.5), dot(53, 28, 2.4, INK) + dot(56, 34, 1.4, INK) + dot(8, 47, 2, INK), line("M5 48h8M4.500 52h7M51 27h7M52 31h6", 1.5)][v];
        const E = [[15, 29, 4.2], [37, 29, 4.2]];
        return {
            hx: 23, top: top + .5, hat: 1.05, above: 8, visor: [8, 24.5, 36, 9],
            back: "",
            body: `<g class="ears">${horn}</g>${shape(body)}${shade(body)}<g opacity=".55">${marks}</g>
                ${look.style && look.style !== "synth" && look.style !== "chip" ? "" : `<g class="flair" transform="translate(${v === 1 ? 29 : 31} ${top - 1})">${line("M-2 0v2M1 0v2", 1)}${shape("M-7-3.500C-7-8-3-9.500 0-9C3-8.500 4-6 7.500-7C7-1.500 3 .5-1 .5C-4 .5-7-.5-7-3.500Z", "#ffe14d")}${shape("M-7-5.500l-3 1.500l3 1z", "#ff7a2f")}${line("M-5-5.600q1 .9 2 0", 1)}${line("M0-4q2 2 4.500 0", 1)}</g>`}`,
            face: `<g class="eyes">${eye(...E[0], mood, -1, { up: .16, pupil: .5 })}${eye(...E[1], mood, 1, { up: .16, pupil: .5 })}</g>${asleep(E)}
                ${shape({ sad: "M9 23.500q8-4 17-2q9-2 17 2l-1 2.500q-8-3-16-1.500q-8-1.500-16 1.500z", spooky: "M9 19q8-3 17-1q9-2 17 1l-1 2.800q-8-2-16-.8q-8-1.200-16 .8z" }[mood] ?? "M8 22.500q9-2.500 18-.5q9-2 18 .5l-.5 3q-9-2-17.500-.5q-9-1.500-17.500.5z", INK)}
                ${mood === "sad" ? tear(40, 32) : ""}
                <g class="mouth">${shape({ happy: "M8 39Q26 44 44 39Q42 49 26 49Q10 49 8 39Z", sunny: "M7 38Q26 42 45 38Q43 52 26 52Q9 52 7 38Z", dreamy: "M12 41Q26 44 40 41Q36 47 26 47Q16 47 12 41Z", cool: "M10 42Q26 45 43 39Q40 47 26 47Q14 47 10 42Z", sad: "M10 47Q26 36 42 47Q26 43 10 47Z", spooky: "M8 41Q14 38 20 41T32 41T44 41Q42 49 26 49Q10 49 8 41Z" }[mood], MOUTH)}
                ${mood === "sad" ? shape("M15 45.500l1.500-5l3 3.500z", BONE) + shape("M37 45.500l-1.500-5l-3 3.500z", BONE) : shape("M13 46.500l1-8l4.500 9z", BONE) + shape("M39 46.500l-1-8l-4.500 9z", BONE)}</g>`,
        };
    },
    drum(mood, v, look, shade) {
        const hair = [
            "M12 34L2 30L11 26L1 17L13 18L8 5L20 13L22-2L30 10L38-5L42 10L54 1L51 15L63 12L54 23L63 28L52 33Z",
            "M14 30C4 30 1 22 5 17C0 11 6 4 13 7C13-1 23-4 28 3C32-5 43-3 44 4C52 0 60 7 56 14C63 18 62 28 52 30Z",
            "M14 24L6 20L16 14L13 2L25 9L30-8L37 9L50 2L48 14L58 20L50 24Z",
        ][v];
        const body = "M32 11C44 11 52 19 53 31C54 44 45 52 32 52C19 52 10 44 11 31C12 19 20 11 32 11Z";
        const E = [[21, 23.5, 5.6], [33, 19.5, 6.8], [45, 24, 5]];
        const grin = { happy: [32, 46], sunny: [31, 49], dreamy: [33, 42], cool: [34, 42], sad: [37, 43], spooky: [32, 47] }[mood];
        const [a, b] = grin, up = mood === "sad", d = up ? `M17 ${b}Q32 ${a - 6} 47 ${b}Q32 ${a + 2} 17 ${b}Z` : `M15 ${a}Q32 ${a + 3} 49 ${a - (mood === "cool" ? 3 : 0)}Q47 ${b} 32 ${b}Q17 ${b} 15 ${a}Z`;
        return {
            hx: 32, top: 13, hat: .95, above: -8, visor: [14, 15, 37, 13],
            back: `<g class="flair ears"><path class="tint" d="${hair}" fill="var(--c)" ${O}/></g>` + limb("M15 42C8 44 8 40 9 36", 3.4) + limb("M49 42C56 44 56 40 55 36", 3.4),
            body: `${shape(body)}${shade(body)}`,
            face: `<g class="eyes">${E.map((e, i) => eye(...e, mood, i - 1, { pupil: [.36, .5, .42][i], dx: [-.1, 0, .15][i] })).join("")}</g>${asleep(E)}
                <g class="mouth">${shape(d, BONE)}${up ? line("M25 40.500v3.500M32 39v3M39 40.500v3.500", 1.1) : line(`M15.500 ${n((a + b) / 2)}Q32 ${n((a + b) / 2 + 2.5)} 48.500 ${n((a + b) / 2 - 1)}M21 ${a + .8}L23 ${b - 2.5}M26.500 ${a + 1.2}L27.500 ${b - .6}M32 ${a + 1.4}V${b}M37.500 ${a + 1.2}L36.500 ${b - .6}M43 ${a + .8}L41 ${b - 2.5}`, 1.1)}</g>
                ${mood === "sad" ? tear(24, 28) : ""}`,
        };
    },
};

// ----- what the band wears: the style. Returns what goes behind the eyes (hats) and what goes over them -----
function outfit(style, sp) {
    const hat = {
        lofi: shape("M-12 0Q-12-13 0-13Q12-13 12 0Z", "#d9583b") + line("M-7-3v-7M-2.500-3v-9M2.500-3v-9M7-3v-7", 1, "#8f2f1d") + shape("M-13.500-3h27v5h-27z", "#f0b64a") + dot(0, -14.5, 3, BONE, O),
        dreamy: shape("M-10 1L4-20L10 1Z", "#3d35a8") + dot(-2, -4, 1.1, "#ffe36e") + dot(4, -9, .9, "#ffe36e") + dot(5, -3, .9, "#ffe36e") + `<g class="sparkle">${shape("M4-25l1.400 3l3.300.4l-2.400 2.300l.6 3.300l-2.900-1.600l-2.900 1.600l.6-3.300l-2.400-2.300l3.300-.4z", "#ffe36e")}</g>`,
        fairy: shape("M-12-1l2-10l5 5l5-8l5 8l5-5l2 10q-12 4-24 0z", "#ffc93d") + dot(-5, -3, 1.4, "#ff3d7f") + dot(0, -3.5, 1.6, "#35c9ff") + dot(5, -3, 1.4, "#ff3d7f"),
    }[style];
    const [x, y, w, h] = sp.visor;
    const visor = style === "synth"
        ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#17102b" fill-opacity=".82" ${O}/>${[.28, .5, .72].map((k, i) => `<path d="M${x + 1.5} ${n(y + h * k)}h${w - 3}" stroke="${["#ffd23d", "#ff6a5a", "#ff3fb0"][i]}" stroke-width="${n(h * .11)}"/>`).join("")}` : "";
    // chiptune: a pixel heart floats over everyone's head, like lives in an old game
    const rows = [".XX.XX.", "XXXXXXX", "XXXXXXX", ".XXXXX.", "..XXX..", "...X..."], u = 1.15;
    const heart = style === "chip"
        ? `<g class="pixel-heart" shape-rendering="crispEdges" transform="translate(${sp.hx - 3.5 * u} ${sp.above - 6 * u - 1.5})">${rows.map((row, yy) => [...row].map((ch, xx) => (ch === "X" ? `<rect x="${n(xx * u)}" y="${n(yy * u)}" width="${n(u + .05)}" height="${n(u + .05)}" fill="${xx === 1 && yy === 1 ? "#ffd3da" : "#ff4d6d"}"/>` : "")).join("")).join("")}</g>` : "";
    return [(hat ? `<g class="hat" transform="translate(${sp.hx} ${sp.top}) scale(${sp.hat}) rotate(-5)">${hat}</g>` : ""), visor + heart];
}

// ----- what they play: the sound -----
const wood = "#a8552c", darkWood = "#6b2f1c", steel = "#cfd3e6";
const ARM = limb("M44 39C54 39 56 31 52 24", 3);
const MIC = ARM + `<g transform="rotate(-38 52 23)">${shape("M50.400 20h3.200l-.7 11h-1.800z", "#3a3350")}${dot(52, 17.5, 3.9, steel, O)}${line("M49 16.200h6M49 19h6M52 14v7", .7)}</g>` + hand(52, 24.5);
const keyRow = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1" fill="${BONE}" ${O}/>${line(Array.from({ length: 9 }, (_, i) => `M${n(x + (i + 1) * w / 10)} ${y}v${h}`).join(""), .7)}${[1, 2, 4, 5, 6, 8, 9].map((i) => `<rect x="${n(x + i * w / 10 - 1.3)}" y="${y}" width="2.6" height="${n(h * .58)}" fill="${INK}"/>`).join("")}`;
const TOPHANDS = limb("M17 42C9 44 10 50 16 50", 3) + limb("M47 42C55 44 54 50 48 50", 3) + hand(17, 50, 2.9) + hand(47, 50, 2.9);
const board = (fill, more = "") => shape("M0 47h64v5h-64z", fill) + more + keyRow(1.5, 52, 61, 8.5) + TOPHANDS;
// a real double bass, leaning on the shoulder of whoever holds it
const bassFiddle = (fill) => `<g transform="rotate(9 52 40)">${line("M52-3V40", 5.2)}${line("M52-3V40", 2.8, darkWood)}${dot(52, -5, 2.6, darkWood, O)}${line("M48-1h8M48 3h8", 1.5)}
    ${shape("M52 30C45 30 43 34 44 38C45 41 43 43 41 46C38 53 43 61 52 61C61 61 66 53 63 46C61 43 59 41 60 38C61 34 59 30 52 30Z", fill)}${line("M47 42q-2 4 0 8M57 42q2 4 0 8", 1.1)}${line("M50.800 4V55M53.200 4V55", .5, "#f5e6c8")}<path d="M48.500 50h7" stroke="${INK}" stroke-width="1.6"/></g>` + limb("M60 30C66 26 64 20 56 19", 4.4) + hand(55, 19.5, 3.6) + limb("M8 52C18 60 34 58 44 51", 4.4) + hand(45, 50.5, 3.6);
const STICKS = `<g class="stick stick-l">${line("M9 36L25 31", 3.6)}${line("M9 36L25 31", 1.8, "#f0c98a")}${hand(9.500, 36, 2.9)}</g><g class="stick stick-r">${line("M55 36L39 31", 3.6)}${line("M55 36L39 31", 1.8, "#f0c98a")}${hand(54.500, 36, 2.9)}</g>`;
const tub = (x, y, w, h, fill, skin = BONE) => shape(`M${x} ${y}h${w}v${h - 2}q${-w / 2} 4 ${-w} 0z`, fill) + `<ellipse cx="${x + w / 2}" cy="${y}" rx="${w / 2}" ry="${n(Math.min(3.4, w * .13))}" fill="${skin}" ${O}/>` + line(`M${x + w * .2} ${y + 4}v${h - 6}M${x + w * .5} ${y + 5}v${h - 6}M${x + w * .8} ${y + 4}v${h - 6}`, 1);
const cymbal = (x, y, r) => line(`M${x} ${y}V61`, 1.6) + `<ellipse cx="${x}" cy="${y}" rx="8" ry="1.9" fill="#ffc93d" ${O} transform="rotate(${r} ${x} ${y})"/>`;

const PROPS = {
    lead: {
        "": MIC,
        "Chip Lead": ARM + `<g shape-rendering="crispEdges"><rect x="50" y="21" width="4" height="10" fill="#3a3350"/><rect x="46" y="11" width="12" height="11" fill="${INK}"/><rect x="47.500" y="12.500" width="9" height="8" fill="#5ce06a"/><path d="M49 14h2v2h-2zM53 14h2v2h-2zM51 16h2v2h-2zM49 18h2v2h-2zM53 18h2v2h-2z" fill="${INK}"/></g>` + hand(52, 27),
        "Saw Lead": shape("M33 46L60 26l2.600 3.400L36 50z", darkWood) + shape("M60 26l5-5l3 3l-5 5.500z", "#ff3d5a") + shape("M39 45L26 37L29 46L14 47L25 52L18 61L33 56L43 52Z", "#ff3d5a") + line("M28 51L62 27", .7, BONE) + limb("M44 39C52 38 54 35 52 33", 3) + hand(51, 33.5) + hand(27, 48),
        "Flute": line("M30 15.500L60 20", 4.4) + line("M30 15.500L60 20", 2.2, steel) + `<path d="M42 17.300h.1M47 18.100h.1M52 18.800h.1" stroke="${INK}" stroke-width="1.400" stroke-linecap="round"/>` + limb("M44 39C54 38 56 30 53 22", 3) + limb("M42 36C47 34 48 27 45 21", 3) + hand(45, 20.5, 2.6) + hand(54, 21.5, 2.6),
        "Pluck": shape("M30 46L60 27l2 3L34 50z", darkWood) + shape("M59 24l6-3l1.500 5l-5 4z", darkWood) + `<g transform="rotate(-32 28 49)">${shape("M14 49C14 43 20 42 24 44C27 45 29 45 31 44C36 43 39 46 39 49C39 53 36 56 31 54C29 53 27 53 24 54C20 56 14 55 14 49Z", "#e08a3c")}${dot(30, 49, 2.3, INK)}</g>` + line("M22 53L61 27.500", .6, BONE) + limb("M44 39C52 38 53 36 51 34", 3) + hand(50, 34.5) + hand(27, 50),
        "Wind": ARM + hand(52, 24) + `<g class="sparkle">${line("M50 11h9q4 0 4-3.500t-3.500-3.500t-3 2.500M52 15.500h14M51 20h9q4 0 4 3t-3 3t-2.500-2", 1.9, "#d6ecff")}</g>`,
        "Laser": ARM + line("M52 27L48 12", 3.4) + line("M52 27L48 12", 1.4, "#fff") + `<g class="sparkle">${shape("M47 1l2.300 5.700l5.700 2.300l-5.700 2.300L47 17l-2.300-5.700l-5.700-2.300l5.700-2.300z", "#7df9ff")}</g>` + hand(52, 25),
    },
    keys: {
        "": board("#2c2547", dot(6, 49.5, 1, "#ff3d5a") + dot(10, 49.5, 1, "#5ce06a") + dot(58, 49.5, 1, "#ffe14d")),
        "Electric Piano": board("#e23a3a", `<path d="M5 49.500h10M49 49.500h10" stroke="${BONE}" stroke-width="1.400"/>`),
        "Organ": shape("M-2 44h68v4h-68z", darkWood) + board(wood, [22, 27, 32, 37, 42].map((x, i) => `<rect x="${x - 1.2}" y="47.500" width="2.400" height="${i % 2 ? 3.6 : 2.4}" fill="${i % 2 ? "#ff3d5a" : BONE}"/>`).join("")),
        "Bell": shape("M0 50L64 52L62 56L2 60Z", darkWood) + ["#ff4d4d", "#ff9a2f", "#ffe14d", "#54d06a", "#35a8ff", "#8a63ff", "#ff6fc4"].map((c, i) => `<rect x="${3 + i * 8.5}" y="${n(47 + i * .6)}" width="7" height="${n(14.5 - i * 1.1)}" rx="1.200" fill="${c}" ${O}/>`).join("") + limb("M17 42C9 42 8 46 14 46", 3) + limb("M47 42C55 41 54 46 48 46", 3) + line("M15 46L25 50M47 46L39 50", 1.5) + dot(26, 50.5, 2.2, "#ff3d5a", O) + dot(38, 50.5, 2.2, "#ff3d5a", O) + hand(14, 46, 2.9) + hand(48, 46, 2.9),
        "Music Box": shape("M13 46h36v15h-36z", wood) + shape("M11 43h40v5h-40z", darkWood) + `<path d="M22 53h.1M27 57h.1M32 52h.1M37 56h.1M42 53h.1" stroke="#ffe14d" stroke-width="2.400" stroke-linecap="round"/>` + line("M49 54h7v-6", 2.8) + line("M49 54h7v-6", 1.2, steel) + dot(56, 47, 2, "#ff3d5a", O) + limb("M17 42C8 44 8 51 13 52", 3) + hand(13.5, 52, 2.9) + limb("M47 40C56 38 60 42 57 46", 3) + hand(57, 46.5, 2.9),
    },
    pad: {
        "": `<g class="sparkle">${shape("M6 6l1.700 4.300L12 12l-4.300 1.700L6 18l-1.700-4.300L0 12l4.300-1.700z", "#ffe36e")}${shape("M59 8l1 2.500l2.500 1l-2.500 1l-1 2.500l-1-2.500l-2.500-1l2.500-1z", "#ffe36e")}</g>`,
        "Warm Pad": shape("M22 47h20v10q-10 5-20 0z", "#ff7a2f") + shape("M24 46C22 40 28 39 28 34C33 37 32 40 34 40C36 39 36 37 36 36C41 40 41 44 40 46Z", "#ffe14d") + hand(21, 51, 3.2) + hand(43, 51, 3.2),
        "Glass Pad": `<g class="sparkle">${shape("M6 17l4-7l4 7l-4 7z", "#c8f4ff")}${shape("M54 11l3-6l3 6l-3 6z", "#c8f4ff")}</g>` + shape("M25 57L23 46L32 39L41 46L39 57Z", "#c8f4ff") + line("M23 46h18M32 39v18M28 46l4 11l4-11", .9) + hand(21.5, 51, 3.2) + hand(42.5, 51, 3.2),
        "Strings": `<g transform="rotate(38 40 46)">${line("M40 22V42", 4.6)}${line("M40 22V42", 2.2, darkWood)}${shape("M40 36C36 36 35 39 36 41C37 43 35 44 34 46C32 51 36 55 40 55C44 55 48 51 46 46C45 44 43 43 44 41C45 39 44 36 40 36Z", "#c8622c")}${line("M39.200 24V51M40.800 24V51", .5, BONE)}</g>` + line("M16 54L50 38", 2.6) + line("M16 54L50 38", 1, BONE) + hand(16, 53.5, 3.4) + hand(50, 33, 3.4),
        "Choir": shape("M15 43l17 3.500v13L15 55z", BONE) + shape("M49 43l-17 3.500v13L49 55z", BONE) + line("M19 47.500l9 1.800M19 51.500l9 1.800M45 47.500l-9 1.800M45 51.500l-9 1.800", 1, "#8a63ff") + hand(14, 50, 3.4) + hand(50, 50, 3.4),
    },
    bass: {
        "": bassFiddle("#b8622f"),
        "Pluck Bass": bassFiddle("#d98a3a"),
        "Sub Bass": shape("M35 36h30v25h-30z", "#2c2547") + dot(50, 51, 7.6, "#171024", O) + dot(50, 51, 4.6, "#5b5080", O) + dot(50, 51, 1.7, INK) + dot(50, 40, 2.3, "#171024", O) + limb("M58 28C69 26 69 38 62 38", 4.4) + hand(61, 37, 3.6) + limb("M8 52C16 58 26 57 33 51", 4.4) + hand(34, 50.5, 3.6),
        "Synth Bass": `<g transform="rotate(-14 34 52)">${shape("M44 46h26l-2 6h-24z", "#3a2ad0")}${shape("M4 45h42v13h-42z", "#5a3cff")}${keyRow(8, 49, 34, 8)}</g>` + limb("M58 30C67 32 66 42 58 42", 4.4) + hand(57, 42.5, 3.6) + limb("M6 46C8 54 14 55 19 53", 4.4) + hand(20, 53, 3.6),
        "Chip Bass": `<g shape-rendering="crispEdges"><rect x="21" y="41" width="28" height="21" fill="${INK}"/><rect x="22.500" y="42.500" width="25" height="18" fill="#d6d3c4"/><rect x="26" y="44.500" width="18" height="8" fill="#5ce06a"/><path d="M28 49h2v2h-2zM31 47h2v4h-2zM34 46h2v5h-2zM37 48h2v3h-2zM40 47h2v4h-2z" fill="#14532b"/><path d="M27 56h6v2h-6zM29 54h2v6h-2z" fill="${INK}"/><path d="M38 56h3v3h-3zM43 54.500h3v3h-3z" fill="#ff3d5a"/></g>` + limb("M8 50C12 57 16 56 20 54", 4.4) + hand(20.5, 53.5, 3.6) + limb("M60 40C62 52 56 55 51 54", 4.4) + hand(50.5, 54, 3.6),
    },
    drum: {
        "": cymbal(60, 41, -12) + tub(13, 50, 38, 12, "#e23a3a") + STICKS,
        retro: [[6, "#5ce06a"], [34, "#ff3fb0"]].map(([x, c]) => shape(`M${x} 51l5-4h14l5 4v9h-24z`, "#221a3a") + shape(`M${x + 2.500} 51.500l3.500-2.800h12l3.500 2.800z`, c)).join("") + STICKS,
        soft: tub(5, 50, 23, 12, wood, "#f6dfb8") + tub(31, 48, 28, 14, "#c8622c", "#f6dfb8") + STICKS,
        big: cymbal(62, 36, -14) + cymbal(2, 40, 12) + tub(7, 49, 50, 13, "#ffc93d") + `<path d="M32 54l1.300 2.600l2.900.4l-2.100 2l.5 2.800l-2.600-1.300l-2.600 1.300l.5-2.800l-2.100-2l2.900-.4z" fill="${INK}"/>` + STICKS,
    },
};
const BACK_PROPS = {
    keys: { "Organ": [[0, 18], [6, 8], [12, -2], [47, -2], [53, 8], [59, 18]].map(([x, y]) => `<rect x="${x}" y="${y}" width="5" height="${50 - y}" rx="1.500" fill="#e0b84a" ${O}/>${shape(`M${x + 1} ${y + 7}h3l-1.500 3z`, INK)}`).join("") },
};

// look: { preset, kit, scale, style, seed }. seed is anything that stays the same for one band member, like its name
let made = 0;
export function creature(role, look = {}) {
    const r = SPECIES[role] ? role : "lead", id = `cr${++made}`;
    const mood = MOOD_OF[look.scale] ?? "happy";
    const v = typeof look.seed === "number" ? Math.abs(look.seed) % 3 : [...String(look.seed ?? "")].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 0) % 3;
    // the shadow side is printed on: dots, with a flat part along the edge
    let k = 0; const shade = (d) => `<clipPath id="${id}-${++k}"><path d="${d}"/></clipPath><g clip-path="url(#${id}-${k})" fill="none"><path d="${d}" stroke="${INK}" stroke-opacity=".2" stroke-width="7" transform="translate(-1.800 -1)"/><path d="${d}" stroke="url(#${id}-p)" stroke-width="14" transform="translate(-4.500 -2.500)"/><path d="${d}" stroke="#fff" stroke-opacity=".42" stroke-width="1.500" transform="translate(2.300 2.300)"/></g>`;
    const sp = SPECIES[r](mood, v, look, shade);
    const variant = r === "drum" ? look.kit : look.preset;
    const prop = PROPS[r][variant] ?? PROPS[r][""], backProp = BACK_PROPS[r]?.[variant] ?? "";
    const [hat, over] = outfit(look.style, sp);
    return `<svg viewBox="0 0 64 64" class="creature r-${r} m-${mood}" aria-hidden="true">
      <defs><pattern id="${id}-p" width="2.200" height="2.200" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><circle cx="1.100" cy="1.100" r=".62" fill="${INK}" fill-opacity=".34"/></pattern></defs>
      <ellipse class="ground" cx="32" cy="61" rx="24" ry="2.6" fill="rgba(0,0,0,.35)"/>
      <g class="idle"><g class="bob"><g class="breath"><g class="squash">
        ${backProp}${sp.back}${sp.body}${hat}
        <g class="face">${sp.face}</g>
        ${over}
      </g></g></g></g><g class="prop">${prop}</g></svg>`;
}
