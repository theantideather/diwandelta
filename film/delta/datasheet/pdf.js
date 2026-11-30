const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  for (const l of ['en', 'ar']) { await p.goto('file://' + __dirname + `/ds-${l}.html`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(800);
    await p.pdf({ path: `/home/user/imtiyas-os/showcase/media/diwan-delta-datasheet-${l}.pdf`, format: 'A4', printBackground: true, preferCSSPageSize: true });
    await p.setViewportSize({ width: 794, height: 1123 }); await p.screenshot({ path: `prev-${l}.png`, fullPage: true }); }
  await b.close(); })();
