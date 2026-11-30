const { chromium } = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto('file://' + __dirname + '/clipcap.html'); await p.evaluate(() => document.fonts.ready);
  for (const l of ['ar', 'en']) { await p.evaluate((x) => window.setup(x), l); const d = `${__dirname}/cap-${l}`; fs.mkdirSync(d, { recursive: true });
    for (let i = 0; i < 121; i++) { await p.evaluate((t) => window.render(t), i / 24); await p.screenshot({ path: `${d}/${String(i).padStart(4, '0')}.png`, omitBackground: true }); } }
  await b.close(); })();
