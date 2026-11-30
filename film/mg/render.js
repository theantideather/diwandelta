const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto('file:///home/user/diwan-film/mg/mg.html');
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(400);
  for (const [scene, secs, alpha] of (process.argv[2] ? [[process.argv[2], 5, process.argv[2] !== 'logo']] : [['open', 5, true], ['cap', 5, true], ['logo', 5, false]])) {
    fs.mkdirSync(`frames-${scene}`, { recursive: true });
    for (let f = 0; f < secs * 24; f++) {
      await p.evaluate(([s, t]) => window.render(s, t), [scene, f / 24]);
      await p.screenshot({ path: `frames-${scene}/${String(f).padStart(4, '0')}.png`, omitBackground: alpha });
    }
  }
  console.log(await p.evaluate(() => [document.fonts.check('900 40px Satoshi'), document.fonts.check("700 40px 'Noto Sans Arabic'")]));
  await b.close();
})();
