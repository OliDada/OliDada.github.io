// The boats' ways over the water take over a second to find, so they are worked out beforehand and kept in
// src/js/27b-sea-routes.js. This checks that they still match the map, and with --write makes them again
// (do that after changing a boat's path or the map data, then run build.py).
// Run with tests/run.sh, or: URL=http://localhost:8766/index.html node tests/sea-routes.test.js [--write]
const { chromium } = require('playwright');
const fs = require('fs'),
  path = require('path');
const URL = process.env.URL || 'http://localhost:8766/index.html';
(async () => {
  const b = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  const p = await b.newPage();
  await p.goto(URL);
  await p.waitForFunction(() => document.querySelector('#loading').hidden, { timeout: 180000 });
  const [now, kept] = await p.evaluate(() =>
    __ev(`(() => {
      const o = {};
      for (const k in BLINES) {
        const path = BLINES[k].path, L = { P: path.map(p => LL(p[0], p[1])) };
        const tiles = [...TILES];
        TILES.clear(); // the routes are made from the plain map, before any detailed ground exists
        routeLine(L);
        for (const [a, t] of tiles) TILES.set(a, t);
        o[k] = { from: JSON.stringify(path), P: L.P.map(p => p.map(v => +v.toFixed(1))) };
      }
      return [o, SEA_ROUTES];
    })()`)
  );
  await b.close();
  if (process.argv.includes('--write')) {
    const body = Object.entries(now)
      .map(([k, r]) => `  ${k}: {\n    from: '${r.from}',\n    P: ${JSON.stringify(r.P)}\n  }`)
      .join(',\n');
    fs.writeFileSync(
      path.join(__dirname, '../src/js/27b-sea-routes.js'),
      `/**
 * Sea routes
 *
 * The boats' ways over the water, in world metres, worked out beforehand because finding them takes over a second.
 * Made by: node tests/sea-routes.test.js --write. A boat whose path no longer matches \`from\` is routed when the
 * page starts instead.
 *
 * State and constants: SEA_ROUTES
 */

// prettier-ignore
const SEA_ROUTES = {
${body}
};
`
    );
    console.log('wrote', Object.keys(now).length, 'routes');
    return;
  }
  const bad = Object.keys(now).filter(k => JSON.stringify(now[k]) !== JSON.stringify(kept[k]));
  if (bad.length) {
    console.log('FAIL out of date: ' + bad.join(', ') + ' (run with --write, then build.py)');
    process.exit(1);
  }
  console.log('sea routes ok');
})();
